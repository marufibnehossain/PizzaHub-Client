"use client";

import { useState } from "react";

import {
    CheckCircle2,
    CircleX,
    Store,
    ShieldCheck,
    AlertCircle,
    RefreshCw,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "../../ui/button";

import AdminProductGallery from "./AdminProductGallery";
import AdminProductDetails from "./AdminProductDetails";
import AdminVendorInfo from "./AdminVendorInfo";
import AdminReviewDialog from "./AdminReviewDialog";

import { reviewMenuItem } from "../../../lib/api/admin";

import type {
    AdminMenuItem,
    MenuReviewAction,
} from "../../../types/menu";

interface AdminMenuReviewProps {
    initialItem: AdminMenuItem;
    onRefresh: () => void;
}

export default function AdminMenuReview({ initialItem, onRefresh }: AdminMenuReviewProps) {
    const [item, setItem] = useState<AdminMenuItem>(initialItem);
    const [selectedAction, setSelectedAction] = useState<MenuReviewAction | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [reviewError, setReviewError] = useState<string>("");
    const isPending = item.status === "pending";

    const isVendorEligible =
        item.vendor !== null &&
        item.vendor.role === "vendor" &&
        !item.vendor.isBlocked;

    const canApprove =
        isPending &&
        isVendorEligible &&
        !isProcessing &&
        !reviewError;

    const canReject =
        isPending &&
        !isProcessing &&
        !reviewError;

    const handleSelectAction = (action: MenuReviewAction): void => {
        if (
            action === "approve" &&
            !canApprove
        ) {
            return;
        }

        if (
            action === "reject" &&
            !canReject
        ) {
            return;
        }

        setSelectedAction(action);
    };

    const closeDialog = (): void => {
        if (isProcessing) {
            return;
        }

        setSelectedAction(null);
    };

    const handleConfirmReview = async (): Promise<void> => {
        if (!selectedAction || isProcessing) {
            return;
        }

        if (
            selectedAction === "approve" &&
            !canApprove
        ) {
            return;
        }

        if (
            selectedAction === "reject" &&
            !canReject
        ) {
            return;
        }

        setIsProcessing(true);

        try {
            const updatedItem = await reviewMenuItem(
                item._id,
                {
                    action: selectedAction,
                    expectedUpdatedAt: item.updatedAt,
                }
            );

            setItem(updatedItem);
            setSelectedAction(null);

            toast.success(
                selectedAction === "approve"
                    ? "Menu item approved successfully."
                    : "Menu item rejected successfully."
            );

        } catch (error: unknown) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Failed to review menu item.";

            setReviewError(message);
            setSelectedAction(null);

            toast.error(message);

        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="space-y-6">
            <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-secondary p-5">
                <div className="flex items-start gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <ShieldCheck className="size-5 text-primary" />
                    </div>

                    <div>
                        <h2 className="font-heading font-semibold">
                            Marketplace review
                        </h2>

                        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                            Inspect the product information
                            and images before making a
                            review decision.
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    variant="outline"
                    disabled={isProcessing}
                    onClick={onRefresh}
                    className="cursor-pointer"
                >
                    <RefreshCw className="size-4" />
                    Refresh product
                </Button>
            </section>

            {reviewError && (
                <section
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/5 p-5"
                >
                    <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />

                    <div className="min-w-0 flex-1">
                        <h2 className="font-heading font-semibold text-destructive">
                            Review could not be completed
                        </h2>

                        <p className="mt-1 wrap-break-word text-sm text-destructive">
                            {reviewError}
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Refresh the product and inspect
                            its latest information before
                            attempting another review.
                        </p>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={onRefresh}
                            disabled={isProcessing}
                            className="mt-4 cursor-pointer"
                        >
                            <RefreshCw className="size-4" />
                            Reload latest product
                        </Button>
                    </div>
                </section>
            )}

            <div className="grid min-w-0 items-start gap-6 xl:grid-cols-5">
                <div className="min-w-0 space-y-6 xl:col-span-3">
                    <AdminProductGallery
                        key={item.updatedAt}
                        images={item.images}
                        itemName={item.itemName}
                    />

                    <AdminProductDetails
                        item={item}
                    />
                </div>

                <div className="min-w-0 space-y-6 xl:col-span-2">
                    <section className="space-y-5 rounded-2xl border bg-card p-5 md:p-6">
                        <div className="flex items-center gap-3">
                            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10">
                                <Store className="size-5 text-primary" />
                            </div>

                            <h2 className="font-heading text-xl font-semibold">
                                Vendor information
                            </h2>
                        </div>

                        <AdminVendorInfo
                            vendor={item.vendor}
                        />
                        <div className="break-all border-t pt-4">
                            <p className="text-xs text-muted-foreground">
                                Vendor ID
                            </p>
                            <p className="mt-1 font-mono text-xs">
                                {item.vendorId}
                            </p>
                        </div>

                        {isVendorEligible ? (
                            <div className="flex items-center gap-2 rounded-xl bg-success/10 p-3 text-sm text-success">
                                <CheckCircle2 className="size-4 shrink-0" />
                                Account eligible for approval
                            </div>
                        ) : (

                            <div className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                                This vendor is unavailable,
                                blocked or no longer has
                                the vendor role.
                            </div>
                        )}
                    </section>

                    <section className="space-y-5 rounded-2xl border bg-card p-5 md:p-6">
                        <div>
                            <h2 className="font-heading text-xl font-semibold">
                                Review decision
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                Manage the approval status
                                of this marketplace submission.
                            </p>
                        </div>

                        {isPending ? (
                            <>
                                {!isVendorEligible && (
                                    <div className="rounded-xl bg-warning/10 p-3 text-sm leading-relaxed text-warning">
                                        Approval is unavailable
                                        because the vendor account
                                        is not eligible. You can
                                        still reject this submission.
                                    </div>
                                )}

                                <div className="space-y-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        disabled={!canApprove}
                                        onClick={() =>
                                            handleSelectAction(
                                                "approve"
                                            )
                                        }
                                        className="h-11 w-full cursor-pointer rounded-xl border-success/30 bg-success/10 text-success hover:bg-success/20 hover:text-success"
                                    >
                                        <CheckCircle2 className="size-4" />
                                        Approve item
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline"
                                        disabled={!canReject}
                                        onClick={() =>
                                            handleSelectAction(
                                                "reject"
                                            )
                                        }
                                        className="h-11 w-full cursor-pointer rounded-xl border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive"
                                    >
                                        <CircleX className="size-4" />
                                        Reject item
                                    </Button>
                                </div>

                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    Approval retains the occupied
                                    subscription slot. Rejection
                                    releases the slot and requires
                                    the vendor to edit and resubmit
                                    the product.
                                </p>

                            </>

                        ) : (

                            <div className="rounded-xl bg-muted p-4">

                                <p className="text-sm font-medium capitalize">
                                    Current status: {item.status}
                                </p>

                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    Only pending menu items
                                    can be approved or rejected.
                                    This product is currently
                                    available for inspection only.
                                </p>

                            </div>
                        )}
                    </section>
                </div>
            </div>

            <AdminReviewDialog
                itemName={item.itemName}
                action={selectedAction}
                isProcessing={isProcessing}
                onClose={closeDialog}
                onConfirm={handleConfirmReview}
            />

        </div>
    );
}