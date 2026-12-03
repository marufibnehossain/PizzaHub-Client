"use client";

import { CheckCircle2, CircleX, LoaderCircle } from "lucide-react";
import { Button } from "../../ui/button";
import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
} from "../../ui/alert-dialog";
import type { MenuReviewAction } from "../../../types/menu";

interface AdminReviewDialogProps {
    itemName: string;
    action: MenuReviewAction | null;
    isProcessing: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function AdminReviewDialog({ itemName, action, isProcessing, onClose, onConfirm }: AdminReviewDialogProps) {
    const isApprove = action === "approve";

    const Icon = isApprove
        ? CheckCircle2
        : CircleX;

    const title = isApprove
        ? "Approve menu item?"
        : "Reject menu item?";

    const description = isApprove
        ? `${itemName} will receive marketplace approval and become eligible for public listing.`
        : `${itemName} will be rejected. The vendor must edit and resubmit it for another review.`;

    return (
        <AlertDialog
            open={action !== null}
            onOpenChange={(open) => {
                if (!open && !isProcessing) {
                    onClose();
                }
            }}
        >
            <AlertDialogContent className="rounded-2xl">
                <AlertDialogHeader>
                    <div
                        className={`mb-2 flex size-12 items-center justify-center rounded-xl ${
                            isApprove
                                ? "bg-success/10 text-success"
                                : "bg-destructive/10 text-destructive"
                        }`}
                    >
                        <Icon className="size-6" />
                    </div>

                    <AlertDialogTitle className="font-heading text-xl">
                        {title}
                    </AlertDialogTitle>

                    <AlertDialogDescription className="leading-relaxed">
                        {description}
                    </AlertDialogDescription>

                </AlertDialogHeader>

                <AlertDialogFooter>

                    <Button
                        type="button"
                        variant="outline"
                        disabled={isProcessing}
                        onClick={onClose}
                        className="cursor-pointer"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant={
                            isApprove
                                ? "outline"
                                : "destructive"
                        }
                        disabled={isProcessing}
                        onClick={onConfirm}
                        className={
                            isApprove
                                ? "cursor-pointer border-success/30 bg-success/10 text-success hover:bg-success/20 hover:text-success"
                                : "cursor-pointer"
                        }
                    >
                        {isProcessing && (
                            <LoaderCircle className="size-4 animate-spin" />
                        )}

                        {isProcessing
                            ? "Processing..."
                            : isApprove
                                ? "Approve item"
                                : "Reject item"}
                    </Button>

                </AlertDialogFooter>

            </AlertDialogContent>
        </AlertDialog>
    );
}