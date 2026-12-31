"use client"

import React, {useEffect, useState} from 'react';
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Menu, X} from "lucide-react";
import ServerIPBlock from "@/app/ui/ServerIPBlock";

const navLinks = [
    {text: 'Home', href: '/'},
    {text: 'About', href: '/about'},
    {text: 'Rules', href: '/rules'},
    {text: 'Price Index', href: '/prices'},
    {text: 'Timeline', href: '/timeline'},
    {text: 'Worlds', href: '/worlds'},
];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    // Close the mobile menu whenever the route changes
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname?.startsWith(href);

    return (
        <header
            className="sticky top-0 z-40 border-b border-line bg-base-100/80 backdrop-blur-xl supports-[backdrop-filter]:bg-base-100/65">
            <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-6">
                <Link href="/" className="flex shrink-0 items-center" aria-label="Grimwald SMP home">
                    <Image
                        src="/GrimwaldSMPFull.png"
                        alt="Grimwald SMP"
                        width={200}
                        height={36}
                        className="h-8 w-auto md:h-9"
                        priority
                    />
                </Link>

                <ul className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="nav-link"
                                aria-current={isActive(link.href) ? 'page' : undefined}
                            >
                                {link.text}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="ml-auto hidden items-center gap-2 lg:flex">
                    <ServerIPBlock/>
                    <Link href="/map" className="btn btn-ghost btn-sm h-9">World Map</Link>
                    <Link href="/apply" className="btn btn-primary btn-sm h-9 px-4">Apply Now</Link>
                </div>

                <button
                    type="button"
                    className="btn btn-ghost btn-square ml-auto lg:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X size={22}/> : <Menu size={22}/>}
                </button>
            </nav>

            {open && (
                <div id="mobile-menu" className="border-t border-line bg-base-100/95 backdrop-blur-xl lg:hidden">
                    <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="nav-link w-full text-base"
                                    aria-current={isActive(link.href) ? 'page' : undefined}
                                >
                                    {link.text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-6">
                        <ServerIPBlock/>
                        <div className="grid grid-cols-2 gap-2">
                            <Link href="/map" className="btn btn-soft btn-secondary">World Map</Link>
                            <Link href="/apply" className="btn btn-primary">Apply Now</Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    )
}
