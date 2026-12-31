import React from 'react';
import Image from "next/image";
import Link from "next/link";
import ServerIPBlock from "@/app/ui/ServerIPBlock";

const navLinks = {
    general: [
        {text: 'Home', href: '/'},
        {text: 'About', href: '/about'},
        {text: 'Rules', href: '/rules'},
        {text: 'Apply', href: '/apply'},
        {text: 'Map', href: '/map'},
        {text: 'Worlds', href: '/worlds'},
    ],
    community: [
        {text: 'News', href: '/news'},
        {text: 'Contact', href: '/contact'},
        {text: 'Donate', href: '/donate'},
        {text: 'Gallery', href: '/gallery'},
        {text: 'Timeline', href: '/timeline'},
    ],
}

export default function Footer() {
    return (
        <footer className="border-t border-line bg-base-300">
            <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
                <div className="flex flex-col items-start gap-4">
                    <Link href="/" className="flex items-center gap-3" aria-label="Grimwald SMP home">
                        <Image src="/Grimwald.png" alt="" height={44} width={44}/>
                        <span className="text-lg font-semibold text-neutral-content">Grimwald SMP</span>
                    </Link>
                    <p className="max-w-xs text-sm text-base-content/60">
                        A whitelist-only Minecraft community focused on quality members over quantity, since 2020.
                    </p>
                    <ServerIPBlock/>
                </div>

                {Object.entries(navLinks).map(([section, links]) => (
                    <nav key={section} aria-label={section}>
                        <h2 className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-base-content/45">
                            {section}
                        </h2>
                        <ul className="flex flex-col gap-2.5">
                            {links.map(link => (
                                <li key={link.href}>
                                    <Link href={link.href}
                                          className="text-sm text-base-content/75 transition-colors hover:text-primary">
                                        {link.text}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>
            <div className="border-t border-line">
                <p className="mx-auto max-w-7xl px-6 py-6 text-sm text-base-content/45">
                    © {new Date().getFullYear()} Grimwald SMP. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
