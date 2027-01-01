import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/app/ui/PageHeader";

export default function page() {
    const staff = [
        {
            name: 'Roc',
            ign: 'ThisIsRoc',
            role: 'Owner',
            roleColor: "#8f41bf",
            title: 'Server Administrator',
            description: "Manages the technical aspects of the server such as creating Discord bots, plugins, and the website.",
            image: '/staff/roc.png',
        },
        {
            name: 'Bri',
            ign: 'Briyella',
            role: 'Owner',
            roleColor: "#8f41bf",
            title: 'Community Manager',
            description: 'Manages the community by creating events, running polls, and recruiting new members.',
            image: '/staff/bri.png'
        },
        {
            name: 'Benny',
            ign: 'Bennyboy12306',
            role: 'Founder',
            roleColor: "#bf41b9",
            title: 'Grimwald',
            description: 'Founder of the Grimwald SMP and owner for 5 years. Passed ownership to Roc and Bri early 2025. Also assists in various technical aspects of the server.',
            image: '/staff/benny.png'
        },
        {
            name: 'Ewens',
            ign: 'MrslimesmasherYT',
            role: 'Staff',
            roleColor: "#d68528",
            title: 'MC & Discord',
            description: 'Helps with moderation on both the Discord and Minecraft servers. Handling whitelisting and making sure things run smoothly.',
            image: '/staff/ewens.png'
        },
        {
            name: 'Viper',
            ign: 'VirginMegastore',
            role: 'Staff',
            roleColor: "#d68528",
            title: 'MC & Discord',
            description: 'Helps with moderation on both the Discord and Minecraft servers. Handling whitelisting and making sure things run smoothly.',
            image: '/staff/viper.png'
        },
    ]

    return (
        <div className="flex flex-col">
            <PageHeader
                title="About the Grimwald SMP"
                image="/builds/s19/Castle.png"
                description={<>
                    <p>Grimwald SMP is a close-knit Minecraft community dedicated to providing a chill and laid-back
                        atmosphere for players of all backgrounds.</p>
                    <p>We primarily focus on Vanilla gameplay with small quality of life enhancements voted on by the
                        community (we also run modded seasons every four seasons to change things up a bit)</p>
                    <p>We uphold a strict no pay-to-win policy, and operate as a democracy allowing players to vote on
                        all major decisions, ensuring a fair experience for all and fostering an environment where
                        everyone has the chance to have their opinions heard.</p>
                </>}
            >
                <div className="mt-2 flex flex-wrap justify-center gap-3">
                    <Link href="/apply" className="btn btn-primary">Apply Now</Link>
                    <Link href="/timeline" className="btn border-line-strong bg-white/5 hover:bg-white/10">Timeline</Link>
                </div>
            </PageHeader>

            <section id="staff" className="mx-auto w-full max-w-7xl px-6 py-20">
                <div className="mx-auto mb-12 flex max-w-xl flex-col items-center gap-4 text-center">
                    <h2 className="font-display text-5xl font-extrabold text-neutral-content md:text-6xl">Friendly Staff</h2>
                    <p className="text-base-content/65">
                        Staff members of the Grimwald SMP are helpful members of the community who are willing to help
                        out and provide support however they can.
                    </p>
                </div>

                <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {staff.map((staffMember) => (
                        <li key={staffMember.ign} className="surface surface-hover flex flex-col overflow-hidden">
                            <div
                                className="flex justify-center border-b border-line pt-6"
                                style={{background: `radial-gradient(70% 90% at 50% 100%, ${staffMember.roleColor}33, transparent 70%)`}}
                            >
                                <Image src={staffMember.image} alt={`${staffMember.name}'s Minecraft skin`} width={120}
                                       height={200} className="h-auto w-[120px] [image-rendering:pixelated]"/>
                            </div>
                            <div className="flex flex-1 flex-col gap-2 p-5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="text-lg font-semibold text-neutral-content">{staffMember.name}</h3>
                                    <span
                                        className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium text-base-content/85"
                                        style={{borderColor: `${staffMember.roleColor}99`}}
                                    >
                                        <span className="size-2 rounded-full" style={{background: staffMember.roleColor}}
                                              aria-hidden="true"/>
                                        {staffMember.role}
                                    </span>
                                </div>
                                <p className="font-mono text-xs text-base-content/65">{staffMember.ign}</p>
                                <p className="text-sm font-medium text-base-content/80">{staffMember.title}</p>
                                <p className="text-sm leading-relaxed text-base-content/60">{staffMember.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
