"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ShoppingBag, LoaderCircle, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../ui/dialog";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";

import { createOrder } from "../../../lib/api/order";
import { formatPrice, formatDeliveryDate, getTodayInBangladesh } from "../../../lib/format";
import { validateOrderForm } from "../../../lib/validate-order";
import type { PublicMenuItem } from "../../../types/menu";
import type { Order, OrderFormValues, OrderFormCustomer, CreateOrderInput } from "../../../types/order";
import Link from "next/link";
import OrderStatusBadge from "../../shared/OrderStatusBadge";

interface CustomerOrderDialogProps {
    item: PublicMenuItem;
    customer: OrderFormCustomer;
}

const INITIAL_FORM_VALUES: OrderFormValues = {
    deliveryDate: "",
    deliveryAddress: "",
    message: "",
};

export default function CustomerOrderDialog({ item, customer }: CustomerOrderDialogProps) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [formValues, setFormValues] = useState<OrderFormValues>(INITIAL_FORM_VALUES);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [formError, setFormError] = useState<string>("");
    const [requestError, setRequestError] = useState<string>("");
    const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

    const handleOpenChange = (open: boolean): void => {
        if (isSubmitting) return;

        setIsOpen(open);

        if (!open) {
            setFormValues(INITIAL_FORM_VALUES);
            setFormError("");
            setRequestError("");
            setCreatedOrder(null);
        }
    };

    const handleInputChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
        const { name, value } = event.target;
        setFormValues((previousValues) => ({ ...previousValues, [name]: value }));
        setFormError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();

        if (isSubmitting || createdOrder || requestError) return;

        const validationError = validateOrderForm(formValues);

        if (validationError) {
            setFormError(validationError);
            return;
        }

        const order: CreateOrderInput = {
            menuItemId: item._id,
            deliveryDate: formValues.deliveryDate,
            deliveryAddress: formValues.deliveryAddress.trim(),
            message: formValues.message.trim(),
            expectedPrice: item.price,
        };

        setIsSubmitting(true);
        setFormError("");
        setRequestError("");

        try {
            const result = await createOrder(order);
            setCreatedOrder(result);
            toast.success("Order placed successfully.");
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to place order.";
            setRequestError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger render={<Button type="button" className="h-12 w-full cursor-pointer rounded-full text-base font-semibold" />}>
                <ShoppingBag className="size-5" />
                Order now
            </DialogTrigger>

            <DialogContent showCloseButton={false} className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl sm:max-w-xl">
                {createdOrder ? (
                    <>
                        <DialogHeader className="items-center text-center">
                            <div className="mb-3 flex size-20 items-center justify-center rounded-full bg-success/10">
                                <CheckCircle2 className="size-10 text-success" />
                            </div>
                            <DialogTitle className="font-heading text-2xl">Order placed successfully!</DialogTitle>
                            <DialogDescription>Your order has been submitted and is awaiting the vendor&apos;s confirmation.</DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 rounded-2xl bg-secondary p-5">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-sm text-muted-foreground">Order status</span>
                                <OrderStatusBadge status={createdOrder.status} />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Product</p>
                                <p className="mt-1 font-medium">{createdOrder.product.itemName}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Delivery date</p>
                                <p className="mt-1 text-sm font-medium">{formatDeliveryDate(createdOrder.deliveryDate)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Delivery address</p>
                                <p className="mt-1 wrap-break-word text-sm">{createdOrder.deliveryAddress}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Order ID</p>
                                <p className="mt-1 break-all font-mono text-xs">{createdOrder._id}</p>
                            </div>
                            <div className="flex items-center justify-between border-t pt-4">
                                <span className="text-sm font-medium">Order total</span>
                                <span className="font-heading text-2xl font-semibold">{formatPrice(createdOrder.product.price)}</span>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)} className="h-11 w-full cursor-pointer rounded-full">
                                Continue browsing
                            </Button>
                            <Link href="/dashboard/customer/orders" onClick={() => handleOpenChange(false)} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                                <ShoppingBag className="size-4" />
                                View My Orders
                            </Link>
                        </div>
                    </>
                ) : (
                    <>
                        <DialogHeader>
                            <p className="font-accent text-xl font-bold text-primary">Freshly made for you</p>
                            <DialogTitle className="font-heading text-2xl">Place your order</DialogTitle>
                            <DialogDescription>Review your selected item and provide your delivery information.</DialogDescription>
                        </DialogHeader>

                        <div className="flex items-center gap-4 rounded-2xl bg-secondary p-4">
                            <MenuItemThumbnail src={item.images[0]} alt={item.itemName} className="size-20 sm:size-24" sizes="96px" />
                            <div className="min-w-0 flex-1 space-y-1">
                                <p className="text-xs text-muted-foreground">{item.category}</p>
                                <h3 className="wrap-break-word font-heading text-lg font-semibold">{item.itemName}</h3>
                                <p className="wrap-break-word text-xs text-muted-foreground">{item.vendor.displayName}</p>
                                <p className="font-heading text-xl font-semibold">{formatPrice(item.price)}</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="min-w-0 space-y-2">
                                    <Label htmlFor="order-customer-name">Customer name</Label>
                                    <Input id="order-customer-name" value={customer.name} readOnly className="h-11 rounded-xl bg-muted" />
                                </div>
                                <div className="min-w-0 space-y-2">
                                    <Label htmlFor="order-customer-email">Customer email</Label>
                                    <Input id="order-customer-email" type="email" value={customer.email} readOnly className="h-11 rounded-xl bg-muted" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="order-delivery-date">Delivery date *</Label>
                                <Input id="order-delivery-date" name="deliveryDate" type="date" min={getTodayInBangladesh()} value={formValues.deliveryDate} onChange={handleInputChange} disabled={isSubmitting} required className="h-11 rounded-xl" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="order-delivery-address">Delivery address *</Label>
                                <Textarea id="order-delivery-address" name="deliveryAddress" value={formValues.deliveryAddress} onChange={handleInputChange} placeholder="House, road, area and city" minLength={5} maxLength={500} rows={3} disabled={isSubmitting} required className="resize-y rounded-xl" />
                                <p className="text-right text-xs text-muted-foreground">{formValues.deliveryAddress.length}/500</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="order-message">Additional message (optional)</Label>
                                <Textarea id="order-message" name="message" value={formValues.message} onChange={handleInputChange} placeholder="Any special instructions for the vendor?" maxLength={500} rows={3} disabled={isSubmitting} className="resize-y rounded-xl" />
                                <p className="text-right text-xs text-muted-foreground">{formValues.message.length}/500</p>
                            </div>

                            {formError && (
                                <div role="alert" className="flex items-start gap-2 rounded-xl bg-destructive/10 p-3 text-sm text-destructive">
                                    <AlertCircle className="mt-0.5 size-4 shrink-0" />
                                    <p>{formError}</p>
                                </div>
                            )}

                            {requestError && (
                                <div role="alert" className="space-y-3 rounded-xl bg-destructive/10 p-4">
                                    <div className="flex items-start gap-2 text-sm text-destructive">
                                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                                        <p>{requestError}</p>
                                    </div>
                                    <p className="text-xs leading-relaxed text-muted-foreground">
                                        Refresh the product before trying again. If the connection was interrupted during submission, verify that an order was not already created before placing another one.
                                    </p>
                                    <Button type="button" variant="outline" onClick={() => window.location.reload()} className="w-full cursor-pointer rounded-full">
                                        <RefreshCw className="size-4" />
                                        Refresh product
                                    </Button>
                                </div>
                            )}

                            <div className="flex items-center justify-between gap-3 border-t pt-5">
                                <div>
                                    <p className="text-sm font-medium">Order total</p>
                                    <p className="mt-1 text-xs text-muted-foreground">One item</p>
                                </div>
                                <p className="font-heading text-2xl font-semibold">{formatPrice(item.price)}</p>
                            </div>

                            <DialogFooter className="gap-2">
                                <Button type="button" variant="outline" onClick={() => handleOpenChange(false)} disabled={isSubmitting} className="h-11 cursor-pointer rounded-full px-6">
                                    Cancel
                                </Button>
                                <Button type="submit" disabled={isSubmitting || Boolean(requestError)} className="h-11 cursor-pointer rounded-full px-6">
                                    {isSubmitting ? <LoaderCircle className="size-4 animate-spin" /> : <ShoppingBag className="size-4" />}
                                    {isSubmitting ? "Placing order..." : "Confirm order"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}