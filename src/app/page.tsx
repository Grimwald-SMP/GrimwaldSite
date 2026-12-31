import CountUp from "@/app/ui/CountUp";
import ServerIPBlock from "@/app/ui/ServerIPBlock";
import Image from "next/image";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Grimwald SMP - Quality Minecraft Server",
    description: "Grimwald SMP, a Whitelist-only server that focuses on quality members over the quantity of members.",
};

const features = [
    {
        title: "No Conflict",
        description: "Because of our selective application process, you don't have to worry about your builds being griefed or having your items stolen.",
        image: "/builds/s21/DragonShrine.png"
    },
    {
        title: "Trusting community.",
        description: "Because of our trusting community, we don't use land claim, you can build anywhere you want. Don't worry though, your builds are still safe from griefing because all block actions are logged.",
        image: "/builds/s19/Factory.png"
    },
    {
        title: "Democratic",
        description: "All major decisions for the server are voted on by the community members so that everyone has a good experience on the server.",
        image: "/builds/s21/CilseyCity2.png"
    },
    {
        title: "Vanilla+",
        description: "We have a nice balance of server plugins that will improve your experience but not take away from the enjoyment that comes from pure vanilla gameplay.",
        image: "/builds/s21/RuralBuild.png"
    },
    {
        title: "Equal for everyone",
        description: "We are against pay-to-win server mechanics, everyone has the same opportunity to do great things on this server.",
        image: "/builds/s21/IslandBuild.png"
    },
    {
        title: "Dictator-free",
        description: "Ownership is split on this server and admin actions are moderated, so you won't run into toxic admin-abuse.",
        image: "/builds/s21/ElmoBuild.png"
    },
    {
        title: "Season-based",
        description: "We run the worlds in seasons and the community votes on when we move onto a new season, so you won't feel left behind.",
        image: "/builds/s21/CTF2.png"
    },
    {
        title: "Diverse",
        description: "We welcome all types of players, from beginners to experienced players. We have members from all over the world and with different playstyles.",
        image: "/builds/s19/Castle.png"
    },
] as const;

const highlights = [
    {value: "2020", label: "Running since"},
    {value: "22", label: "Seasons so far"},
    {value: "Java", label: "Edition"},
    {value: "0", label: "Pay-to-win perks"},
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
                <div
                    className="absolute inset-0 -z-10 bg-linear-to-r from-base-100 via-base-100/85 to-base-100/30"
                    aria-hidden="true"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-base-100 via-transparent to-transparent"
                     aria-hidden="true"/>

                <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-16 pt-20 md:pb-24 md:pt-32">
                    <span className="eyebrow self-start">
                        <span className="size-1.5 rounded-full bg-primary" aria-hidden="true"/>
                        Season 22 · Java Edition · Whitelist
                    </span>
                    <div className="max-w-2xl space-y-5">
                        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-neutral-content md:text-7xl">
                            Quality members,<br/>
                            <span className="text-ember">quality server.</span>
                        </h1>
                        <p className="max-w-xl text-lg text-base-content/75 md:text-xl">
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
                              className="btn btn-lg border-line-strong bg-white/5 backdrop-blur hover:border-white/25 hover:bg-white/10">
                            Learn More
                        </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-base-content/50">
                            Server address
                        </span>
                        <ServerIPBlock className="self-start"/>
                    </div>

                    <dl className="mt-6 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-box border border-line bg-line sm:grid-cols-4">
                        {highlights.map((item) => (
                            <div key={item.label} className="bg-base-100/80 px-5 py-4 backdrop-blur">
                                <dt className="text-xs text-base-content/55">{item.label}</dt>
                                <dd className="mt-1 text-2xl font-semibold tracking-tight text-neutral-content">{item.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
                <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
                    <span className="eyebrow">Why Grimwald</span>
                    <h2 className="text-3xl font-bold tracking-tight text-neutral-content md:text-5xl">
                        What makes us different?
                    </h2>
                    <p className="text-base-content/65 md:text-lg">
                        A small, trusted community where your builds are safe and your vote counts.
                    </p>
                </div>
                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <li key={feature.title}
                            className="surface surface-hover group flex flex-col overflow-hidden">
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={feature.image}
                                    alt={`${feature.title}: a build from the Grimwald SMP`}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    loading="lazy"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex flex-1 flex-col gap-2 p-5">
                                <h3 className="text-lg font-semibold text-neutral-content">{feature.title}</h3>
                                <p className="text-sm leading-relaxed text-base-content/65">{feature.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Current season */}
            <section className="border-y border-line bg-base-300/60">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-24 lg:grid-cols-2">
                    <div className="flex flex-col items-start gap-5">
                        <span className="eyebrow">Current Season</span>
                        <h2 className="text-3xl font-bold tracking-tight text-neutral-content md:text-5xl">
                            We&apos;re on <span className="text-ember">Season 22</span>
                        </h2>
                        <p className="max-w-lg text-base-content/70 md:text-lg">
                            Grimwald SMP has been around since 2020, starting off as a group of friends with more
                            people joining throughout the years.
                        </p>
                        <p className="max-w-lg text-base-content/70 md:text-lg">
                            We are expecting this season to go for about a year - like the previous season 21.
                        </p>
                        <Link href="/timeline" className="btn btn-ghost gap-2 px-0 text-primary hover:bg-transparent hover:underline">
                            Explore the timeline <ArrowRight size={16} aria-hidden/>
                        </Link>
                    </div>

                    <div className="surface flex flex-col gap-8 p-6 md:p-8">
                        <div className="flex flex-col gap-3">
                            <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-50">Season Age</h3>
                            <CountUp startEpoch={1772380800}/>
                        </div>
                        <div className="h-px bg-line" aria-hidden="true"/>
                        <div className="flex flex-col gap-3">
                            <h3 className="font-mono text-xs uppercase tracking-widest text-neutral-50">Server Age</h3>
                            <CountUp startEpoch={1600095600}/>
                        </div>
                    </div>
                </div>
            </section>

            {/* Closing call to action */}
            <section className="mx-auto w-full max-w-7xl px-6 py-20 md:py-28">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-primary/25 bg-base-200 px-6 py-14 text-center md:px-16">
                    <div className="ember-glow h-full" aria-hidden="true"/>
                    <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
                        <h2 className="text-3xl font-bold tracking-tight text-neutral-content md:text-4xl">
                            Ready to join the community?
                        </h2>
                        <p className="text-base-content/70">
                            Applications go through our Discord. Read the rules, apply, and a staff member will review
                            it.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <Link href="/apply" className="btn btn-primary btn-lg gap-2 px-6">
                                Apply Now <ArrowRight size={18} aria-hidden/>
                            </Link>
                            <Link href="/rules" className="btn btn-lg btn-ghost">Read the rules</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
