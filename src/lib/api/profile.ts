import { authClient } from "../auth-client";
import type { UserProfile, UserProfileResponse, UpdateProfileInput, UpdateProfileResponse } from "../../types/profile";

export const getUserProfile = async (): Promise<UserProfile> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to view your profile.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me/profile`, {
        method: "GET",
        headers: { Authorization: `Bearer ${data.token}` },
        cache: "no-store",
    });
    const result: UserProfileResponse = await response.json();
    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to retrieve profile.");
    }
    return result.data;
};

export const updateUserProfile = async (input: UpdateProfileInput): Promise<UpdateProfileResponse> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to update your profile.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me/profile`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${data.token}`, "Content-Type": "application/json" },
        body: JSON.stringify(input),
    });
    const result: UpdateProfileResponse = await response.json();
    if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update profile.");
    }
    return result;
};