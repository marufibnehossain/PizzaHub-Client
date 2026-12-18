import { NextRequest, NextResponse } from "next/server";
import { auth } from "../../../lib/auth";
import { validateImage } from "../../../lib/validate-image";
import type { ImgBBResponse, ImageUploadResponse } from "../../../types/image";
import { connectMongoDB } from "../../../lib/mongodb";

export async function POST(request: NextRequest) {
    try {
        await connectMongoDB();
        const session = await auth.api.getSession({
            headers: request.headers,
            query: { 
                disableCookieCache: true, 
            },
        });

        if (!session) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Unauthorized."
                }, 
                { status: 401 }
            );
        }

        if (session.user.isBlocked === true) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Your account is blocked." 
                }, 
                { status: 403 }
            );
        }

        const purpose = request.nextUrl.searchParams.get("purpose") ?? "menu";

        if (purpose !== "menu" && purpose !== "profile") {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Invalid upload purpose." 
                }, 
                { status: 400 }
            );
        }

        if (purpose === "menu" && session.user.role !== "vendor") {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Only Vendors can upload menu images." 
                }, 
                { status: 403 }
            );
        }
        
        if (purpose === "profile" && session.user.role !== "customer" && session.user.role !== "vendor" && session.user.role !== "admin") {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "You cannot upload profile images." 
                }, 
                { status: 403 }
            );
        }
        
        const apiKey = process.env.IMGBB_API_KEY;
        
        if (!apiKey) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Image upload is not configured." 
                }, 
                { status: 500 }
            );
        }
        
        const formData = await request.formData();
        
        const images = formData.getAll("image");
        
        const image = images[0];
        
        if (images.length !== 1 || !(image instanceof File)) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Please provide one valid image." 
                }, 
                { status: 400 }
            );
        }
        const validationError = validateImage(image);
        if (validationError) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: validationError 
                }, 
                { status: 400 }
            );
        }
        const uploadData = new FormData();
        uploadData.append("image", image);
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
            method: "POST",
            body: uploadData,
        });
        const result: ImgBBResponse = await response.json();
        if (!response.ok || !result.success || !result.data?.url) {
            return NextResponse.json<ImageUploadResponse>(
                { 
                    success: false, 
                    message: "Failed to upload image. Please try again." 
                }, 
                { status: 502 }
            );
        }
        return NextResponse.json<ImageUploadResponse>(
            { 
                success: true, 
                message: "Image uploaded successfully.", 
                data: { url: result.data.url } 
            }, 
            { status: 200 }
        );
    } catch {
        console.error("Image upload failed.");
        return NextResponse.json<ImageUploadResponse>(
            { success: false, message: "Something went wrong while uploading the image." }, 
            { status: 500 }
        );
    }
}