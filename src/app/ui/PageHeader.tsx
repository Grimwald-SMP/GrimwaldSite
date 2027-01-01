import React from "react";
import Image from "next/image";

interface PageHeaderProps {
    title: React.ReactNode;
    description?: React.ReactNode;
    image?: string;
    children?: React.ReactNode;
}

/** Shared hero band used at the top of every inner page. */
export default function PageHeader({title, description, image, children}: PageHeaderProps) {
    return (
        <section className="relative w-full overflow-hidden border-b border-line">
            {image && (
                <Image
                    src={image}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-30"
                />
            )}
            <div
                className="absolute inset-0 bg-linear-to-b from-base-100/50 via-base-100/80 to-base-100"
                aria-hidden="true"
            />

            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-6 py-16 text-center md:py-24">
                <h1 className="font-display text-5xl font-extrabold leading-none text-neutral-content md:text-7xl">{title}</h1>
                {description && (
                    <div className="max-w-2xl space-y-3 text-base text-base-content/75 md:text-lg">
                        {description}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}
