import {
    getAvailableWorlds,
    World,
    getWorldThumbnailURL,
    getWorldDownloadURL,
} from "@/app/lib/worlds";
import WorldCard from "@/app/ui/WorldCard";
import PageHeader from "@/app/ui/PageHeader";

export const revalidate = 3600;

export default async function Page() {
    const worlds: World[] = await getAvailableWorlds();

    return (
        <div className="flex flex-col">
        <PageHeader
            eyebrow="Archive"
            title="Grimwald Worlds"
            image="/builds/s19/FlyingIsland.png"
            description={<p>
                Download past season world files to explore, archive, or
                revisit your favourite builds.
            </p>}
        />
        <section className="w-full flex flex-col items-center px-6 py-16">
            {/* World count badge */}
            {worlds.length > 0 && (
                <p className="text-sm font-mono text-base-content/40 mb-6 tracking-widest uppercase">
                    {worlds.length} world{worlds.length !== 1 ? "s" : ""}{" "}
                    available
                </p>
            )}

            {/* Grid */}
            {worlds.length > 0 ? (
                <div className="w-full max-w-5xl grid grid-cols-1 gap-6 md:grid-cols-2">
                    {worlds.map(async (world) => {
                        const img = await getWorldThumbnailURL(world.id);
                        // Adjust this to however your download URL is generated
                        const downloadUrl = await getWorldDownloadURL(world.id);
                        return (
                            <WorldCard
                                key={world.id}
                                world={world}
                                imageUrl={img || ""}
                                downloadUrl={downloadUrl}
                            />
                        );
                    })}
                </div>
            ) : (
                /* Empty state */
                <div className="flex flex-col items-center gap-4 py-20 text-base-content/40">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-12 opacity-30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <p className="text-sm font-mono">
                        No worlds available yet.
                    </p>
                </div>
            )}
        </section>
        </div>
    );
}
