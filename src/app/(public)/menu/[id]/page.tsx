import { notFound } from "next/navigation";
import PublicProductDetails from "../../../../components/public/menu/PublicProductDetails";
import ProductImageGallery from "../../../../components/shared/ProductImageGallery";
import { getPublicMenuItem, PublicMenuRequestError } from "../../../../lib/api/public-menu";
import type { PublicMenuItem } from "../../../../types/menu";

interface ProductDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
    const { id } = await params;
    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
        notFound();
    }
    let item: PublicMenuItem;
    try {
        item = await getPublicMenuItem(id);
    } catch (error: unknown) {
        if (error instanceof PublicMenuRequestError && error.status === 404) {
            notFound();
        }
        throw error;
    }
    return (
        <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
            <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-12">
                <ProductImageGallery key={item._id} images={item.images} itemName={item.itemName} />
                <PublicProductDetails item={item} />
            </div>
        </main>
    );
}