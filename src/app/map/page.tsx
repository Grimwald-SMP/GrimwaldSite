import PageHeader from "@/app/ui/PageHeader";
import {ExternalLink} from "lucide-react";

export default function page() {
    return (
        <div className="flex flex-col">
            <PageHeader
                eyebrow="Live map"
                title="Grimwald World Map"
                description={<p>
                    Explore the world of Grimwald with our interactive map. Click on the markers to view more
                    information about each region.
                </p>}
            >
                <a href="https://map.grimwald.xyz/" target="_blank" rel="noopener noreferrer"
                   className="btn btn-primary mt-2 gap-2">Open in a new tab <ExternalLink size={16} aria-hidden/></a>
            </PageHeader>

            <section className="flex w-full justify-center px-4 py-12 md:py-16">
                <div
                    className="aspect-[9/16] w-full max-w-7xl overflow-hidden rounded-box border border-line-strong shadow-2xl shadow-black/50 sm:aspect-video">
                    <iframe
                        src="https://map.grimwald.xyz"
                        title="Grimwald World Map"
                        className="h-full w-full border-0"
                        allowFullScreen
                    />
                </div>
            </section>
        </div>
    )
}
