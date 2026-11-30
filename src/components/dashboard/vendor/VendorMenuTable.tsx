import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import MenuStatusBadge from "../../shared/MenuStatusBadge";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import type { MenuItem, MenuManagementAction } from "../../../types/menu";
import { formatPrice, formatDate } from "../../../lib/format";
import MenuItemActions from "./MenuItemActions";

interface VendorMenuTableProps {
    menuItems: MenuItem[];
    onAction: (
        item: MenuItem,
        action: MenuManagementAction
    ) => void;
}

export default function VendorMenuTable({ menuItems, onAction }: VendorMenuTableProps) {
    return (
        <div className="hidden overflow-x-auto md:block">
            <Table>
                <TableHeader className="bg-muted">
                    <TableRow>
                        <TableHead className="px-5 py-4">Product</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="pr-5">Created</TableHead>
                        <TableHead className="pr-5 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {menuItems.map((item) => (
                        <TableRow
                            key={item._id}
                            className="transition-colors hover:bg-muted/60"
                        >
                            <TableCell className="px-5 py-4">
                                <div className="flex min-w-48 items-center gap-3">
                                    <MenuItemThumbnail
                                        src={item.images[0]}
                                        alt={item.itemName}
                                        className="size-16"
                                    />
                                    <div className="min-w-0">
                                        <p className="max-w-56 truncate font-medium">{item.itemName}</p>
                                        <p className="mt-1 max-w-56 truncate text-xs text-muted-foreground">{item.category}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="font-semibold">
                                {formatPrice(item.price)}
                            </TableCell>
                            <TableCell>
                                <span className="block max-w-36 truncate text-sm text-muted-foreground">{item.location}</span>
                            </TableCell>
                            <TableCell>
                                <MenuStatusBadge status={item.status} />
                            </TableCell>
                            <TableCell className="pr-5 text-sm text-muted-foreground">
                                {formatDate(item.createdAt)}
                            </TableCell>
                            <TableCell className="pr-5 text-right">
                                <MenuItemActions item={item} onAction={onAction} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}