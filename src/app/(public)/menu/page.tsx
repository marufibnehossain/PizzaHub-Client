import MenuItemThumbnail from "../../../components/shared/MenuItemThumbnail";
import { getPublicMenuItems } from "../../../lib/api/public-menu";
import { formatPrice } from "../../../lib/format";
import type { PublicMenuItem } from "../../../types/menu";

export default async function PublicMenuPage() {
    let menuItems: PublicMenuItem[] = [];

    let errorMessage = "";

    try {
        menuItems = await getPublicMenuItems();

    } catch (error: unknown) {
        console.error("Public menu retrieval failed:", error);
        errorMessage = "Unable to load the menu right now. Please refresh the page and try again.";
    }

    return (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
            <div className="mb-8">
                <p className="font-accent text-2xl font-bold text-primary">
                    Find your next favorite
                </p>

                <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">
                    Explore our menu
                </h1>

                <p className="mt-3 text-sm text-muted-foreground">
                    Discover approved products
                    from our local vendors.
                </p>
            </div>

            {errorMessage ? (
                <div
                    role="alert"
                    className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center text-sm text-destructive"
                >
                    {errorMessage}
                </div>
            ) : menuItems.length === 0 ? (
                <div className="rounded-2xl border bg-card p-10 text-center">
                    <h2 className="font-heading text-xl font-semibold">
                        No menu items available
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Check back when new products
                        become available.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {menuItems.map((item) => (
                        <article
                            key={item._id}
                            className="min-w-0 rounded-2xl border bg-card p-3"
                        >
                            <MenuItemThumbnail
                                src={item.images[0]}
                                alt={item.itemName}
                                className="aspect-square w-full"
                                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                            />
                            <div className="space-y-2 p-3">
                                <p className="text-xs text-muted-foreground">
                                    {item.category}
                                </p>

                                <h2 className="wrap-break-word font-heading text-lg font-semibold">
                                    {item.itemName}
                                </h2>

                                <p className="wrap-break-word text-sm text-muted-foreground">
                                    {item.vendor.displayName}
                                </p>

                                <p className="font-heading text-xl font-semibold">
                                    {formatPrice(item.price)}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}