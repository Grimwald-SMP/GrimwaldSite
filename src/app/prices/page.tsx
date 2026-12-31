import PriceTable from "@/app/ui/PriceTable";
import PageHeader from "@/app/ui/PageHeader";
import {
    getItems,
    getCategories,
    type PriceItem,
    type Category,
} from "@/app/lib/priceApi";

export const revalidate = 60;

export const metadata = {
    title: "Price Index - Grimwald SMP",
    description: "Community price index for the Grimwald SMP economy.",
};

export default async function PricesPage() {
    let items: PriceItem[] = [];
    let categories: Category[] = [];

    try {
        [items, categories] = await Promise.all([getItems(), getCategories()]);
    } catch {
        // API unreachable - show empty state with message
    }

    return (
        <div className="flex flex-col">
            <PageHeader
                eyebrow="Economy"
                title="Price Index"
                description={<>
                    <p>Community-maintained reference prices for the Grimwald SMP economy.</p>
                    <p className="text-sm text-base-content/55">
                        Currently the server is implementing a price floor, where items can&apos;t be sold 80% below
                        the listed price - this is to prevent prices from going too low.
                    </p>
                </>}
            />
        <div className="min-h-[50vh] px-4 py-10">
            <div className="max-w-6xl mx-auto space-y-6">
                {items.length === 0 ? (
                    <div className="surface p-8 text-center text-base-content/50">
                        <p className="text-lg">
                            Price index is currently unavailable.
                        </p>
                        <p className="text-sm mt-2">
                            Check back soon or ask an admin.
                        </p>
                    </div>
                ) : (
                    <PriceTable items={items} categories={categories} />
                )}
            </div>
        </div>
        </div>
    );
}
