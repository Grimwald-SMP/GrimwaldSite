import Link from "next/link";
import {ArrowRight, Check} from "lucide-react";
import PageHeader from "@/app/ui/PageHeader";

const beforeYouApply = [
    "We are Java Edition only",
    "Respectful and mature behavior is required",
    "No hacked clients or unfair mods",
];

const steps = [
    "Join the Grimwald Discord using the link below.",
    "Fill out the application questions during the onboarding.",
    "Wait for a staff member to review your application.",
];

export default function page() {
    return (
        <div className="flex flex-col">
            <PageHeader
                eyebrow="Join us"
                title="Applying to the Grimwald SMP"
                image="/builds/s21/IslandBuild.png"
                description={<p>
                    The Grimwald SMP is a close-knit, whitelist-only Minecraft community. To ensure a positive and
                    friendly environment, all players must apply before joining.
                </p>}
            />

            <section className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-16 md:py-20 lg:grid-cols-2">
                <div className="surface flex flex-col gap-5 p-6 md:p-8">
                    <div>
                        <h2 className="text-2xl font-semibold text-neutral-content">Before You Apply</h2>
                        <p className="mt-1 text-sm text-base-content/60">Be aware of a few things:</p>
                    </div>
                    <ul className="flex flex-col gap-3">
                        {beforeYouApply.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-base-content/80">
                                <span
                                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/15 text-success">
                                    <Check size={13} strokeWidth={3} aria-hidden/>
                                </span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <Link href="/rules" className="btn btn-soft btn-secondary mt-auto self-start">Read Rules</Link>
                </div>

                <div className="surface flex flex-col gap-5 border-primary/25 p-6 md:p-8">
                    <h2 className="text-2xl font-semibold text-neutral-content">How to Apply</h2>
                    <ol className="flex flex-col gap-4">
                        {steps.map((step, index) => (
                            <li key={step} className="flex items-start gap-4 text-base-content/80">
                                <span
                                    className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-mono text-sm font-semibold text-primary">
                                    {index + 1}
                                </span>
                                <span className="pt-0.5">{step}</span>
                            </li>
                        ))}
                    </ol>
                    <Link
                        href="https://discord.gg/fzVqVXHq45"
                        className="btn btn-primary mt-auto gap-2 self-start"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Join Discord <ArrowRight size={16} aria-hidden/>
                    </Link>
                </div>
            </section>
        </div>
    )
}
