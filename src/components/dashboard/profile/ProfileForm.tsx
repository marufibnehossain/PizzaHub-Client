"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Camera, LoaderCircle, Save, Trash2, LockKeyhole, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarImage, AvatarFallback } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { uploadImage } from "../../../lib/upload-image";
import { updateUserProfile } from "../../../lib/api/profile";
import type { UserProfile, ProfileFormValues, UpdateProfileInput } from "../../../types/profile";

interface ProfileFormProps {
    profile: UserProfile;
    onUpdated: () => Promise<void>;
}

export default function ProfileForm({ profile, onUpdated }: ProfileFormProps) {
    const initialValues: ProfileFormValues = { name: profile.name, businessName: profile.businessName || "", image: profile.image };
    const [values, setValues] = useState<ProfileFormValues>(initialValues);
    const [isUploading, setIsUploading] = useState<boolean>(false);
    const [isSaving, setIsSaving] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const isBusy = isUploading || isSaving;
    const hasChanges = values.name.trim() !== profile.name || values.image !== profile.image || (profile.role === "vendor" && values.businessName.trim() !== (profile.businessName || ""));

    const handleImageChange = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file || isBusy) return;
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            toast.error("Please select a JPG, PNG or WebP image.");
            return;
        }
        if (file.size > 3 * 1024 * 1024) {
            toast.error("Profile images must not exceed 3 MB.");
            return;
        }
        setIsUploading(true);
        setErrorMessage("");
        try {
            const imageUrl = await uploadImage(file, "profile");
            if (!imageUrl) throw new Error("No uploaded image was returned.");
            setValues((previous) => ({ ...previous, image: imageUrl }));
            toast.success("Image uploaded. Save changes to update your profile.");
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to upload image.";
            setErrorMessage(message);
            toast.error(message);
        } finally {
            setIsUploading(false);
        }
    };

    const handleReset = (): void => {
        setValues(initialValues);
        setErrorMessage("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();
        if (!hasChanges || isBusy) return;
        const name = values.name.trim();
        const businessName = values.businessName.trim();
        if (name.length < 2 || name.length > 80) {
            setErrorMessage("Name must contain between 2 and 80 characters.");
            return;
        }
        if (businessName.length > 100) {
            setErrorMessage("Business name must not exceed 100 characters.");
            return;
        }
        const input: UpdateProfileInput = { name };
        if (values.image !== profile.image) input.image = values.image;
        if (profile.role === "vendor") input.businessName = businessName;
        setIsSaving(true);
        setErrorMessage("");
        try {
            const result = await updateUserProfile(input);
            toast.success(result.message);
            await onUpdated();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to update profile.";
            setErrorMessage(message);
            toast.error(message);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <section className="min-w-0 rounded-2xl border bg-card p-5 md:p-6">
            <h2 className="font-heading text-xl font-semibold">Personal information</h2>
            <p className="mt-1 text-sm text-muted-foreground">Update your profile and keep your information up to date.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                <div className="space-y-3">
                    <Label>Profile picture</Label>
                    <div className="flex flex-wrap items-center gap-4">
                        <Avatar className="size-20 shrink-0">
                            <AvatarImage src={values.image || undefined} alt={values.name} />
                            <AvatarFallback className="bg-primary/10 text-xl font-semibold text-primary">{values.name.slice(0, 2).toUpperCase() || "U"}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <label className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${isBusy ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-muted"}`}>
                                    {isUploading ? <LoaderCircle className="size-4 animate-spin" /> : <Camera className="size-4" />}
                                    {isUploading ? "Uploading..." : "Change picture"}
                                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} disabled={isBusy} className="sr-only" />
                                </label>
                                {values.image && <Button type="button" variant="ghost" size="sm" disabled={isBusy} onClick={() => setValues((previous) => ({ ...previous, image: null }))} className="cursor-pointer rounded-full text-destructive"><Trash2 className="size-4" /> Remove</Button>}
                            </div>
                            <p className="text-xs text-muted-foreground">JPG, PNG or WebP. Maximum 3 MB.</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="profile-name">Full name</Label>
                    <Input id="profile-name" value={values.name} onChange={(event) => setValues((previous) => ({ ...previous, name: event.target.value }))} disabled={isBusy} minLength={2} maxLength={80} required className="h-11 rounded-xl" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="profile-email">Email address</Label>
                    <div className="relative">
                        <Input id="profile-email" value={profile.email} readOnly className="h-11 rounded-xl bg-muted pr-10 text-muted-foreground" />
                        <LockKeyhole className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground">Your email address cannot be changed here.</p>
                </div>
                {profile.role === "vendor" && (
                    <div className="space-y-2">
                        <Label htmlFor="profile-business">Business name</Label>
                        <Input id="profile-business" value={values.businessName} onChange={(event) => setValues((previous) => ({ ...previous, businessName: event.target.value }))} disabled={isBusy} maxLength={100} placeholder="Enter your business name" className="h-11 rounded-xl" />
                        <p className="text-xs text-muted-foreground">This name will be displayed on your public menu items. Leave it empty to use your personal name.</p>
                    </div>
                )}
                {errorMessage && (
                    <div role="alert" className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                        <p>{errorMessage}</p>
                    </div>
                )}
                <div className="flex flex-wrap justify-end gap-3 border-t pt-5">
                    <Button type="button" variant="outline" onClick={handleReset} disabled={!hasChanges || isBusy} className="cursor-pointer rounded-full">Reset</Button>
                    <Button type="submit" disabled={!hasChanges || isBusy} className="cursor-pointer rounded-full">
                        {isSaving ? <LoaderCircle className="size-4 animate-spin" /> : <Save className="size-4" />}
                        {isSaving ? "Saving..." : "Save changes"}
                    </Button>
                </div>
            </form>
        </section>
    );
}