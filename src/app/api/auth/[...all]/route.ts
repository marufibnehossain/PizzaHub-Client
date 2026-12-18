import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "../../../../lib/auth";
import { connectMongoDB } from "../../../../lib/mongodb";
const handlers = toNextJsHandler(auth);

export const GET = async (request: Request) => {
    await connectMongoDB();
    return handlers.GET(request);
};

export const POST = async (request: Request) => {
    await connectMongoDB();
    return handlers.POST(request);
};