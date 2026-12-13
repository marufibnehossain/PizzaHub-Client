import { AlertTriangle, LoaderCircle, UserRoundCog, ShieldOff, ShieldCheck } from "lucide-react";
import { Button } from "../../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import type { SelectedAdminUserAction, ManageableUserRole } from "../../../types/user-management";

interface AdminUserActionDialogProps {
    selection: SelectedAdminUserAction;
    isSubmitting: boolean;
    errorMessage: string;
    onClose: () => void;
    onConfirm: () => void;
}

export default function AdminUserActionDialog({ selection, isSubmitting, errorMessage, onClose, onConfirm }: AdminUserActionDialogProps) {
    const { user, action } = selection;
    const nextRole: ManageableUserRole = user.role === "customer" ? "vendor" : "customer";
    const config = {
        "change-role": { title: "Change user role", description: `Change ${user.name}'s role from ${user.role} to ${nextRole}? Accounts with existing business records may not be eligible for role changes.`, button: "Change role", icon: UserRoundCog },
        block: { title: "Block user account", description: `Block ${user.name}'s account? They will lose access to protected functionality. Existing menu items, orders and payment records will be preserved.`, button: "Block user", icon: ShieldOff },
        unblock: { title: "Unblock user account", description: `Restore ${user.name}'s access to PizzaHub according to their current role and membership?`, button: "Unblock user", icon: ShieldCheck },
    }[action];
    const Icon = config.icon;
    return (
        <Dialog open onOpenChange={(open) => {
            if (!open && !isSubmitting) onClose();
        }}>
            <DialogContent showCloseButton={!isSubmitting} className="sm:max-w-md">
                <DialogHeader>
                    <div className={`mb-2 flex size-12 items-center justify-center rounded-xl ${action === "block" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>
                        <Icon className="size-6" />
                    </div>
                    <DialogTitle>{config.title}</DialogTitle>
                    <DialogDescription>{config.description}</DialogDescription>
                </DialogHeader>
                <div className="rounded-xl bg-muted p-4">
                    <p className="font-medium">{user.name}</p>
                    <p className="mt-1 wrap-break-word text-sm text-muted-foreground">{user.email}</p>
                </div>
                {errorMessage && (
                    <div role="alert" className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                        <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                        <p>{errorMessage}</p>
                    </div>
                )}
                <DialogFooter>
                    <Button type="button" variant="outline" disabled={isSubmitting} onClick={onClose} className="cursor-pointer rounded-full">Cancel</Button>
                    <Button type="button" variant={action === "block" ? "destructive" : "default"} disabled={isSubmitting} onClick={onConfirm} className="cursor-pointer rounded-full">
                        {isSubmitting && <LoaderCircle className="size-4 animate-spin" />}
                        {isSubmitting ? "Processing..." : config.button}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}