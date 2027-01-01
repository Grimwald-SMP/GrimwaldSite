import CountUp from "@/app/ui/CountUp";
import ServerIPBlock from "@/app/ui/ServerIPBlock";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight, Check} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Grimwald SMP - Quality Minecraft Server",
    description: "Grimwald SMP, a Whitelist-only server that focuses on quality members over the quantity of members.",
};

// The three that matter most to someone deciding whether to apply lead the section;
// the rest follow as a compact list.
const leadFeatures = [
    {
        title: "Trusting community.",
        description: "Because of our trusting community, we don't use land claim, you can build anywhere you want. Don't worry though, your builds are still safe from griefing because all block actions are logged.",
        image: "/builds/s19/Factory.png",
        caption: "A factory, Season 19",
    },
    {
        title: "Democratic",
        description: "All major decisions for the server are voted on by the community members so that everyone has a good experience on the server.",
        image: "/builds/s21/CilseyCity2.png",
        caption: "Cilsey City, Season 21",
    },
    {
        title: "Equal for everyone",
        description: "We are against pay-to-win server mechanics, everyone has the same opportunity to do great things on this server.",
        image: "/builds/s21/IslandBuild.png",
        caption: "An island build, Season 21",
    },
] as const;

const moreFeatures = [
    {
        title: "No Conflict",
        description: "Because of our selective application process, you don't have to worry about your builds being griefed or having your items stolen.",
    },
    {
        title: "Vanilla+",
        description: "We have a nice balance of server plugins that will improve your experience but not take away from the enjoyment that comes from pure vanilla gameplay.",
    },
    {
        title: "Dictator-free",
        description: "Ownership is split on this server and admin actions are moderated, so you won't run into toxic admin-abuse.",
    },
    {
        title: "Season-based",
        description: "We run the worlds in seasons and the community votes on when we move onto a new season, so you won't feel left behind.",
    },
    {
        title: "Diverse",
        description: "We welcome all types of players, from beginners to experienced players. We have members from all over the world and with different playstyles.",
    },
] as const;

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero */}
            <section className="relative isolate overflow-hidden border-b border-line">
                <Image
                    src="/builds/s21/DragonShrine.png"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="-z-10 object-cover"
                />
                {/* Phones: an even wash so text never sits on the bright part of the image */}
                <div className="absolute inset-0 -z-10 bg-base-100/80 md:hidden" aria-hidden="true"/>
                {/* Wider screens: text sits on the dark left, the build shows on the right */}
                <div
                    className="absolute inset-0 -z-10 hidden bg-linear-to-r from-base-100 via-base-100/85 to-base-100/20 md:block"
                    aria-hidden="true"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-base-100 via-transparent to-transparent"
                     aria-hidden="true"/>

                <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-14 pt-20 md:pb-20 md:pt-32">
                    <div className="max-w-2xl space-y-5">
                        <h1 className="font-display text-6xl font-extrabold leading-[0.95] text-neutral-content md:text-8xl">
                            Quality members,<br/>quality server.
                        </h1>
                        <p className="max-w-xl text-lg text-base-content/80 md:text-xl">
                            Grimwald SMP is a whitelist-only server that focuses on quality members over the
                            quantity of members. Apply now to experience our welcoming community of passionate
                            players!
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link href="/apply" className="btn btn-primary btn-lg gap-2 px-6">
                            Apply Now <ArrowRight size={18} aria-hidden/>
                        </Link>
                        <Link href="/about"
                              className="btn btn-lg border-line-strong bg-base-100/60 hover:border-white/25 hover:bg-base-100/80">
                            Learn More
                        </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="text-sm text-base-content/70">
                            Java Edition · Season 22 · Server address
                        </span>
                        <ServerIPBlock className="self-start"/>
                    </div>
                </div>
                <p className="absolute bottom-3 right-4 hidden text-xs text-base-content/70 md:block">
                    Dragon Shrine, built in Season 21
                </p>
            </section>

            {/* Features */}
            <section id="features" className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
                <div className="mb-12 max-w-2xl space-y-4">
                    <h2 className="font-display text-5xl font-extrabold text-neutral-content md:text-6xl">
                        What makes us different?
                    </h2>
                    <p className="text-base-content/70 md:text-lg">
                        A small, trusted community where your builds are safe and your vote counts.
                    </p>
                </div>

                <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {leadFeatures.map((feature) => (
                        <li key={feature.title} className="surface surface-hover group flex flex-col overflow-hidden">
                            <figure className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={feature.image}
                                    alt={feature.caption}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    loading="lazy"
                                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                                />
                                <figcaption
                                    className="absolute bottom-2 left-2 rounded-md bg-base-300/85 px-2 py-1 text-xs text-base-content/85">
                                    {feature.caption}
                                </figcaption>
                            </figure>
                            <div className="flex flex-1 flex-col gap-2 p-6">
                                <h3 className="font-display text-3xl font-bold text-neutral-content">{feature.title}</h3>
                                <p className="leading-relaxed text-base-content/75">{feature.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <ul className="mt-12 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
                    {moreFeatures.map((feature) => (
                        <li key={feature.title} className="flex gap-3">
                            <Check size={18} className="mt-1 shrink-0 text-primary" aria-hidden/>
                            <div>
                                <h3 className="font-semibold text-neutral-content">{feature.title}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-base-content/70">{feature.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Current season */}
            <section className="border-y border-line bg-base-300/60">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-24 lg:grid-cols-2">
                    <div className="flex flex-col items-start gap-5">
                        <h2 className="font-display text-5xl font-extrabold text-neutral-content md:text-6xl">
                            We&apos;re on Season 22
                        </h2>
                        <p className="max-w-lg text-base-content/75 md:text-lg">
                            Grimwald SMP has been around since 2020, starting off as a group of friends with more
                            people joining throughout the years.
                        </p>
                        <p className="max-w-lg text-base-content/75 md:text-lg">
                            We are expecting this season to go for about a year - like the previous season 21.
                        </p>
                        <Link href="/timeline" className="btn btn-ghost gap-2 px-0 text-primary hover:bg-transparent hover:underline">
                            Explore the timeline <ArrowRight size={16} aria-hidden/>
                        </Link>
                    </div>

                    <div className="surface flex flex-col gap-8 p-6 md:p-8">
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg font-semibold text-neutral-content">Season age</h3>
                            <CountUp startEpoch={1772380800} label="Season age"/>
                        </div>
                        <div className="h-px bg-line" aria-hidden="true"/>
                        <div className="flex flex-col gap-3">
                            <h3 className="text-lg font-semibold text-neutral-content">Server age</h3>
                            <CountUp startEpoch={1600095600} label="Server age"/>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing call to action */}
            <section className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
                <div className="surface flex flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-12">
                    <div className="max-w-xl space-y-3">
                        <h2 className="font-display text-4xl font-extrabold text-neutral-content md:text-5xl">
                            Ready to join the community?
                        </h2>
                        <p className="text-base-content/75">
                            Applications go through our Discord. Read the rules, apply, and a staff member will review
                            it.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/apply" className="btn btn-primary btn-lg gap-2 px-6">
                            Apply Now <ArrowRight size={18} aria-hidden/>
                        </Link>
                        <Link href="/rules" className="btn btn-lg btn-ghost">Read the rules</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
