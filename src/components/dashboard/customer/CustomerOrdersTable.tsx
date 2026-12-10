import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import OrderStatusBadge from "../../shared/OrderStatusBadge";
import OrderDetailsDialog from "../../shared/OrderDetailsDialog";
import { formatPrice, formatDate, formatDeliveryDate } from "../../../lib/format";
import type { Order } from "../../../types/order";
import { Ban } from "lucide-react";
import { Button } from "../../ui/button";

interface CustomerOrdersTableProps {
    orders: Order[];
    onCancel: (order: Order) => void;
    actionsDisabled: boolean;
}

export default function CustomerOrdersTable({ orders, onCancel, actionsDisabled }: CustomerOrdersTableProps) {
    return (
        <div className="hidden overflow-x-auto rounded-2xl border bg-card lg:block">
            <Table>
                <TableHeader className="bg-muted">
                    <TableRow>
                        <TableHead className="px-4 py-4">Product</TableHead>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Ordered on</TableHead>
                        <TableHead>Delivery date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="pr-4 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order._id}>
                            <TableCell className="px-4 py-4">
                                <div className="flex min-w-44 items-center gap-3">
                                    <MenuItemThumbnail src={order.product.image || undefined} alt={order.product.itemName} className="size-14" sizes="56px" />
                                    <div className="min-w-0">
                                        <p className="max-w-44 truncate font-medium">{order.product.itemName}</p>
                                        <p className="mt-1 max-w-44 truncate text-xs text-muted-foreground">{order.vendor.displayName}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <span title={order._id} className="font-mono text-xs text-muted-foreground">#{order._id.slice(-8).toUpperCase()}</span>
                            </TableCell>
                            <TableCell className="font-medium">{formatPrice(order.product.price)}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                            <TableCell className="text-sm">{formatDeliveryDate(order.deliveryDate)}</TableCell>
                            <TableCell><OrderStatusBadge status={order.status} /></TableCell>
                            <TableCell className="pr-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <OrderDetailsDialog order={order} />
                                    {order.status === "pending" && (
                                        <Button type="button" variant="outline" size="sm" disabled={actionsDisabled} onClick={() => onCancel(order)} className="cursor-pointer rounded-full border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive">
                                            <Ban className="size-4" />
                                            Cancel
                                        </Button>
                                    )}
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}