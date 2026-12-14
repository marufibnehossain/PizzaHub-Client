import type { UserRole } from "./auth";
import type { SubscriptionPlan } from "./subscription";

export interface UserProfile {
    _id: string;
    name: string;
    email: string;
    image: string | null;
    role: UserRole;
    businessName: string | null;
    subscriptionPlan: SubscriptionPlan | null;
    subscriptionExpiresAt: string | null;
    createdAt: string;
}

export interface UserProfileResponse {
    success: boolean;
    message: string;
    data?: UserProfile;
}

export interface UpdateProfileInput {
    name: string;
    image?: string | null;
    businessName?: string;
}

export interface UpdateProfileResponse {
    success: boolean;
    message: string;
}

export interface ProfileFormValues {
    name: string;
    businessName: string;
    image: string | null;
}