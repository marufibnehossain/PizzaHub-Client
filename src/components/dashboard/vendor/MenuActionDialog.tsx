"use client";

import {
    Trash2,
    Eye,
    EyeOff,
    LoaderCircle,
} from "lucide-react";

import { Button } from "../../ui/button";

import {
    AlertDialog,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogFooter,
} from "../../ui/alert-dialog";

import type {
    MenuItem,
    MenuManagementAction,
} from "../../../types/menu";

interface MenuActionDialogProps {
    item: MenuItem | null;
    action: MenuManagementAction | null;
    isProcessing: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function MenuActionDialog({
    item,
    action,
    isProcessing,
    onClose,
    onConfirm,
}: MenuActionDialogProps) {
    if (!item || !action) {
        return null;
    }

    const isDelete = action === "delete";
    const isDeactivate = action === "deactivate";

    const Icon = isDelete
        ? Trash2
        : isDeactivate
            ? EyeOff
            : Eye;

    const title = isDelete
        ? "Delete menu item?"
        : isDeactivate
            ? "Deactivate menu item?"
            : "Submit item for approval?";

    const description = isDelete
        ? `Are you sure you want to delete ${item.itemName}? This action cannot be undone.`
        : isDeactivate
            ? `${item.itemName} will become inactive and its occupied subscription slot will be released.`
            : `${item.itemName} will be submitted for Admin approval again. This requires an available menu slot.`;

    const buttonLabel = isDelete
        ? "Delete item"
        : isDeactivate
            ? "Deactivate"
            : "Submit for approval";

    return (
        <AlertDialog
            open={true}
            onOpenChange={(open) => {
                if (!open && !isProcessing) {
                    onClose();
                }
            }}
        >
            <AlertDialogContent className="rounded-2xl">

                <AlertDialogHeader>

                    <div className={`mb-2 flex size-12 items-center justify-center rounded-xl ${
                        isDelete
                            ? "bg-destructive/10 text-destructive"
                            : "bg-primary/10 text-primary"
                    }`}>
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
                        onClick={onClose}
                        disabled={isProcessing}
                        className="cursor-pointer"
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        variant={
                            isDelete
                                ? "destructive"
                                : "default"
                        }
                        onClick={onConfirm}
                        disabled={isProcessing}
                        className="cursor-pointer"
                    >
                        {isProcessing && (
                            <LoaderCircle className="size-4 animate-spin" />
                        )}

                        {isProcessing
                            ? "Processing..."
                            : buttonLabel}
                    </Button>

                </AlertDialogFooter>

            </AlertDialogContent>
        </AlertDialog>
    );
}