"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
    Save,
    LoaderCircle,
    ClipboardCheck,
    AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../ui/select";
import ImageUploader from "../../shared/ImageUploader";
import MenuStatusBadge from "../../shared/MenuStatusBadge";
import VendorSubscriptionCard from "./VendorSubscriptionCard";
import { MENU_CATEGORIES } from "../../../types/menu";
import type {
    MenuItem,
    MenuFormValues,
    UpdateMenuItemInput,
} from "../../../types/menu";
import type {
    SubscriptionInfo,
} from "../../../types/subscription";
import { MAX_MENU_IMAGES } from "../../../constants/image";
import { updateMenuItem } from "../../../lib/api/menu";

interface EditMenuItemFormProps {
    menuItem: MenuItem;
    subscription: SubscriptionInfo;
}

export default function EditMenuItemForm({ menuItem, subscription }: EditMenuItemFormProps) {
    const router = useRouter();

    const [formValues, setFormValues] =
        useState<MenuFormValues>({
            itemName: menuItem.itemName,
            category: menuItem.category,
            description: menuItem.description,
            price: String(menuItem.price),
            location: menuItem.location,
        });

    const [images, setImages] = useState<string[]>([...menuItem.images]);
    const [isUploading, setIsUploading] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const [formError, setFormError] = useState<string>("");
    const needsNewSlot = menuItem.status !== "pending" && menuItem.status !== "approved";
    const limitReached = needsNewSlot && subscription.remainingSlots === 0;
    const formDisabled = isSubmitting || limitReached;

    const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { name, value } = event.target;

        setFormValues((previousValues) => ({
            ...previousValues,
            [name]: value,
        }));

        setFormError("");
    };

    const handleCategoryChange = (value: string | null): void => {
        const selectedCategory =
            MENU_CATEGORIES.find(
                (category) => category === value
            );

        setFormValues((previousValues) => ({
            ...previousValues,
            category: selectedCategory || "",
        }));

        setFormError("");
    };

    const showFormError = (message: string): void => {
        setFormError(message);
        toast.error(message);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();

        if (formDisabled || isUploading) {
            return;
        }

        setFormError("");

        const {
            itemName,
            category,
            description,
            price,
            location,
        } = formValues;

        if (!itemName.trim() || !category || !description.trim() || !location.trim()) {
            showFormError("Please complete all required fields.");
            return;
        }

        const numericPrice = Number(price);

        if (!price.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
            showFormError("Please enter a valid positive price.");
            return;
        }

        if (images.length === 0) {
            showFormError("Please upload at least one product image.");
            return;
        }

        if (images.length > MAX_MENU_IMAGES) {
            showFormError("A maximum of three images is allowed.");
            return;
        }

        const updatedData: UpdateMenuItemInput = {
            itemName: itemName.trim(),
            category,
            description: description.trim(),
            price: numericPrice,
            location: location.trim(),
            images,
        };

        setIsSubmitting(true);

        try {
            await updateMenuItem(
                menuItem._id,
                updatedData
            );

            toast.success("Menu item updated!", {
                description:"Your product has been submitted for Admin approval.",
            });

            router.replace("/dashboard/vendor/menu");

        } catch (error: unknown) {
            showFormError(
                error instanceof Error
                    ? error.message
                    : "Failed to update menu item."
            );

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">

            <VendorSubscriptionCard
                subscription={subscription}
            />
            <section className="flex items-start gap-3 rounded-2xl border bg-secondary p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <ClipboardCheck className="size-5 text-primary" />
                </div>
                <div>
                    <h2 className="font-heading font-semibold">
                        Approval required
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        Saving changes will move this menu
                        item back to pending status for
                        Admin review.
                    </p>
                    {!needsNewSlot &&
                        subscription.remainingSlots === 0 && (
                            <p className="mt-2 text-sm font-medium">
                                This item already occupies a menu
                                slot, so you can still edit it.
                            </p>
                        )}
                </div>
            </section>

            {limitReached && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl bg-destructive/10 p-4 text-sm text-destructive"
                >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" />

                    <p>
                        Resubmitting this item requires an
                        available menu slot. Free up a slot
                        before editing and resubmitting.
                    </p>
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                <div className="grid items-start gap-6 xl:grid-cols-5">
                    <section className="space-y-6 rounded-2xl border bg-card p-5 md:p-6 xl:col-span-3">

                        <div className="flex flex-wrap items-start justify-between gap-3">

                            <div>
                                <h2 className="font-heading text-xl font-semibold">
                                    Basic information
                                </h2>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    Update your product details.
                                </p>
                            </div>

                            <MenuStatusBadge
                                status={menuItem.status}
                            />

                        </div>

                        <div className="space-y-2">

                            <Label htmlFor="itemName">
                                Item name *
                            </Label>

                            <Input
                                id="itemName"
                                name="itemName"
                                value={formValues.itemName}
                                onChange={handleInputChange}
                                disabled={formDisabled}
                                required
                                className="h-11"
                            />

                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">

                            <div className="min-w-0 space-y-2">

                                <Label htmlFor="category">
                                    Category *
                                </Label>

                                <Select
                                    value={formValues.category}
                                    onValueChange={
                                        handleCategoryChange
                                    }
                                    disabled={formDisabled}
                                    required
                                >
                                    <SelectTrigger
                                        id="category"
                                        className="w-full data-[size=default]:h-11"
                                    >
                                        <SelectValue
                                            placeholder="Select category"
                                        />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {MENU_CATEGORIES.map(
                                            (category) => (
                                                <SelectItem
                                                    key={category}
                                                    value={category}
                                                >
                                                    {category}
                                                </SelectItem>
                                            )
                                        )}
                                    </SelectContent>

                                </Select>

                            </div>

                            <div className="space-y-2">

                                <Label htmlFor="price">
                                    Price (৳) *
                                </Label>

                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={formValues.price}
                                    onChange={handleInputChange}
                                    disabled={formDisabled}
                                    required
                                    className="h-11"
                                />

                            </div>
                        </div>

                        <div className="space-y-2">

                            <Label htmlFor="location">
                                Location *
                            </Label>

                            <Input
                                id="location"
                                name="location"
                                value={formValues.location}
                                onChange={handleInputChange}
                                disabled={formDisabled}
                                required
                                className="h-11"
                            />

                        </div>

                        <div className="space-y-2">

                            <Label htmlFor="description">
                                Description *
                            </Label>

                            <Textarea
                                id="description"
                                name="description"
                                value={formValues.description}
                                onChange={handleInputChange}
                                disabled={formDisabled}
                                required
                                className="min-h-40 resize-y"
                            />

                        </div>

                    </section>

                    <section className="rounded-2xl border bg-card p-5 md:p-6 xl:col-span-2">

                        <ImageUploader
                            images={images}
                            onChange={setImages}
                            onUploadingChange={setIsUploading}
                            disabled={formDisabled}
                        />

                    </section>

                </div>

                {formError && (
                    <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl bg-destructive/10 p-4 text-sm text-destructive"
                    >
                        <AlertCircle className="mt-0.5 size-4 shrink-0" />

                        <p>{formError}</p>
                    </div>
                )}

                <div className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-end">

                    <Button
                        type="button"
                        variant="outline"
                        disabled={isSubmitting || isUploading}
                        onClick={() =>
                            router.push(
                                "/dashboard/vendor/menu"
                            )
                        }
                        className="h-11 cursor-pointer rounded-full px-6"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        disabled={
                            formDisabled || isUploading
                        }
                        className="h-11 cursor-pointer rounded-full px-6"
                    >
                        {isSubmitting ? (
                            <LoaderCircle className="size-4 animate-spin" />
                        ) : (
                            <Save className="size-4" />
                        )}

                        {isSubmitting
                            ? "Saving changes..."
                            : isUploading
                                ? "Uploading images..."
                                : "Save changes"}
                    </Button>
                </div>
            </form>
        </div>
    );
}