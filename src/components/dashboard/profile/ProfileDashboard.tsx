"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import ProfileSummary from "./ProfileSummary";
import ProfileForm from "./ProfileForm";
import { getUserProfile } from "../../../lib/api/profile";
import type { UserProfile } from "../../../types/profile";

export default function ProfileDashboard() {
    const router = useRouter();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [formVersion, setFormVersion] = useState<number>(0);

    useEffect(() => {
        let ignore = false;
        const loadProfile = async (): Promise<void> => {
            try {
                const result = await getUserProfile();
                if (!ignore) setProfile(result);
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Unable to retrieve profile.");
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        void loadProfile();
        return () => {
            ignore = true;
        };
    }, [refreshCount]);

    const handleRefresh = (): void => {
        setErrorMessage("");
        setIsLoading(true);
        setRefreshCount((previousCount) => previousCount + 1);
    };

    const handleUpdated = async (): Promise<void> => {
        router.refresh();
        try {
            const updatedProfile = await getUserProfile();
            setProfile(updatedProfile);
            setFormVersion((previousVersion) => previousVersion + 1);
        } catch (error: unknown) {
            setErrorMessage(error instanceof Error ? error.message : "Profile saved, but the latest information could not be loaded.");
        }
    };

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading profile" className="grid gap-5 xl:grid-cols-3">
                <Skeleton className="h-96 rounded-2xl" />
                <Skeleton className="h-[480px] rounded-2xl xl:col-span-2" />
            </div>
        );
    }

    if (errorMessage || !profile) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <AlertCircle className="size-10 text-destructive" />
                <h2 className="mt-4 font-heading text-xl font-semibold">Unable to load profile</h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{errorMessage || "Profile information is unavailable."}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full"><RefreshCw className="size-4" /> Try again</Button>
            </div>
        );
    }

    return (
        <div className="grid gap-5 xl:grid-cols-3">
            <ProfileSummary profile={profile} />
            <div className="min-w-0 xl:col-span-2">
                <ProfileForm key={`${profile._id}-${formVersion}`} profile={profile} onUpdated={handleUpdated} />
            </div>
        </div>
    );
}