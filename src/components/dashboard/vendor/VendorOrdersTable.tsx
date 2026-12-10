import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import OrderStatusBadge from "../../shared/OrderStatusBadge";
import VendorOrderActions from "./VendorOrderActions";
import { formatPrice, formatDate, formatDeliveryDate } from "../../../lib/format";
import type { Order, OrderReviewAction } from "../../../types/order";

interface VendorOrdersTableProps {
    orders: Order[];
    actionsDisabled: boolean;
    onReview: (order: Order, action: OrderReviewAction) => void;
}

export default function VendorOrdersTable({ orders, actionsDisabled, onReview }: VendorOrdersTableProps) {
    return (
        <div className="hidden overflow-x-auto rounded-2xl border bg-card lg:block">
            <Table>
                <TableHeader className="bg-muted">
                    <TableRow>
                        <TableHead className="px-4 py-4">Product</TableHead>
                        <TableHead>Customer</TableHead>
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
                                <div className="flex min-w-40 items-center gap-3">
                                    <MenuItemThumbnail src={order.product.image || undefined} alt={order.product.itemName} className="size-14" sizes="56px" />
                                    <div className="min-w-0">
                                        <p className="max-w-40 truncate font-medium">{order.product.itemName}</p>
                                        <p className="mt-1 max-w-40 truncate text-xs text-muted-foreground">{order.product.category}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <p className="max-w-44 truncate font-medium">{order.customer.name}</p>
                                <p className="mt-1 max-w-44 truncate text-xs text-muted-foreground">{order.customer.email}</p>
                            </TableCell>
                            <TableCell>
                                <span title={order._id} className="font-mono text-xs text-muted-foreground">#{order._id.slice(-8).toUpperCase()}</span>
                            </TableCell>
                            <TableCell className="font-medium">{formatPrice(order.product.price)}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</TableCell>
                            <TableCell className="text-sm">{formatDeliveryDate(order.deliveryDate)}</TableCell>
                            <TableCell><OrderStatusBadge status={order.status} /></TableCell>
                            <TableCell className="min-w-44 pr-4 text-right">
                                <VendorOrderActions order={order} disabled={actionsDisabled} onReview={onReview} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}