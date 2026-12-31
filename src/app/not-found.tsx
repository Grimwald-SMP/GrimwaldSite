import React from 'react';
import Image from "next/image";
import Link from "next/link";

export default function Page() {
    return (
        <div className="relative flex flex-col items-center justify-center w-full overflow-hidden px-6 py-24">
            <div className="ember-glow" aria-hidden="true"/>
            <div className="relative hidden md:block"><Image src="/404.png" width={500} height={217} alt="404" priority></Image></div>
            <div className="relative block md:hidden"><Image src="/404.png" width={250} height={108} alt="404" priority></Image></div>

            <div className="relative text-center">
                <h1 className="pt-12 text-2xl md:text-4xl font-bold tracking-tight text-neutral-content">Sorry, this page is unavailable.</h1>
                <p className="pt-4 mx-auto max-w-sm md:max-w-md text-base-content/65">The page you are looking for might have been removed, had its name changed,
                    or is
                    temporarily unavailable.</p>
                <Link href="/" className="btn btn-primary btn-lg mt-8">Go home</Link>
            </div>
        </div>
    )
}