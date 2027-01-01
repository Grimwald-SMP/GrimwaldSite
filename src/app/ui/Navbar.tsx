"use client"

import React, {useEffect, useRef, useState} from 'react';
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ChevronDown, Menu, X} from "lucide-react";
import ServerIPBlock from "@/app/ui/ServerIPBlock";

// Kept short on purpose: the logo goes home, and the less-visited pages sit under "More"
const mainLinks = [
    {text: 'About', href: '/about'},
    {text: 'Rules', href: '/rules'},
    {text: 'Timeline', href: '/timeline'},
];

const moreLinks = [
    {text: 'World Map', href: '/map'},
    {text: 'Price Index', href: '/prices'},
    {text: 'Worlds', href: '/worlds'},
];

const mobileLinks = [{text: 'Home', href: '/'}, ...mainLinks, ...moreLinks];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const moreButton = useRef<HTMLButtonElement>(null);
    const moreMenu = useRef<HTMLDivElement>(null);

    // Close both menus whenever the route changes
    useEffect(() => {
        setMenuOpen(false);
        setMoreOpen(false);
    }, [pathname]);

    // Escape closes an open menu and puts focus back on the button that opened it
    useEffect(() => {
        if (!menuOpen && !moreOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            if (moreOpen) {
                setMoreOpen(false);
                moreButton.current?.focus();
            }
            if (menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
            }
        };
        const onClick = (e: MouseEvent) => {
            const target = e.target as Node;
            if (moreOpen && !moreMenu.current?.contains(target) && !moreButton.current?.contains(target)) {
                setMoreOpen(false);
            }
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('mousedown', onClick);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('mousedown', onClick);
        };
    }, [menuOpen, moreOpen]);

    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname?.startsWith(href);
    const moreActive = moreLinks.some((l) => isActive(l.href));

    return (
        <header
            className="sticky top-0 z-40 border-b border-line bg-base-100/90 backdrop-blur-xl supports-[backdrop-filter]:bg-base-100/75">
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
                    {mainLinks.map((link) => (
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
                    <li className="relative">
                        <button
                            ref={moreButton}
                            type="button"
                            className="nav-link gap-1"
                            aria-expanded={moreOpen}
                            aria-controls="more-menu"
                            aria-current={moreActive ? 'page' : undefined}
                            onClick={() => setMoreOpen((v) => !v)}
                        >
                            More <ChevronDown size={15} aria-hidden
                                              className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`}/>
                        </button>
                        {moreOpen && (
                            <div
                                ref={moreMenu}
                                id="more-menu"
                                className="absolute left-0 top-full mt-2 w-48 rounded-box border border-line-strong bg-base-200 p-1.5 shadow-xl shadow-black/50"
                            >
                                <ul className="flex flex-col">
                                    {moreLinks.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="nav-link w-full"
                                                aria-current={isActive(link.href) ? 'page' : undefined}
                                            >
                                                {link.text}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </li>
                </ul>

                <div className="ml-auto hidden items-center gap-2 lg:flex">
                    <ServerIPBlock/>
                    <Link href="/apply" className="btn btn-primary btn-sm h-9 px-4">Apply Now</Link>
                </div>

                <button
                    ref={menuButton}
                    type="button"
                    className="btn btn-ghost btn-square ml-auto lg:hidden"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen((v) => !v)}
                >
                    {menuOpen ? <X size={22}/> : <Menu size={22}/>}
                </button>
            </nav>

            {menuOpen && (
                <div id="mobile-menu" className="border-t border-line bg-base-100/95 backdrop-blur-xl lg:hidden">
                    <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
                        {mobileLinks.map((link) => (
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
                        <Link href="/apply" className="btn btn-primary">Apply Now</Link>
                    </div>
                </div>
            )}
        </header>
    )
}
