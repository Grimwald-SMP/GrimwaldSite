"use client"

import {useEffect, useState} from "react";

const SECONDS = {
    minute: 60,
    hour: 3600,
    day: 86400,
    month: 2629746,
    year: 31556952,
};

function breakdown(elapsed: number) {
    return {
        years: Math.floor(elapsed / SECONDS.year),
        months: Math.floor((elapsed % SECONDS.year) / SECONDS.month),
        days: Math.floor((elapsed % SECONDS.month) / SECONDS.day),
        hours: Math.floor((elapsed % SECONDS.day) / SECONDS.hour),
        minutes: Math.floor((elapsed % SECONDS.hour) / SECONDS.minute),
        seconds: elapsed % SECONDS.minute,
    };
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function CountUp({startEpoch, label}: { startEpoch: number; label: string }) {
    // null until mounted, so server and client render the same markup
    const [elapsed, setElapsed] = useState<number | null>(null);

    useEffect(() => {
        const update = () => setElapsed(Math.max(0, Math.floor(Date.now() / 1000) - startEpoch));
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, [startEpoch]);

    // A fixed start date renders on the server, so the panel is never empty
    const startDate = new Date(startEpoch * 1000).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });

    const parts = elapsed === null ? null : breakdown(elapsed);
    const tiles = parts
        ? [
            {unit: "years", value: parts.years},
            {unit: "months", value: parts.months},
            {unit: "days", value: parts.days},
            {unit: "hours", value: parts.hours},
            {unit: "min", value: parts.minutes},
            {unit: "sec", value: parts.seconds},
        ].filter((t, i) => i > 0 || t.value > 0)
        : [];

    // Screen readers get one calm sentence that only changes once a day, not every second
    const spoken = parts
        ? `${label}: ${[
            parts.years ? plural(parts.years, "year") : null,
            plural(parts.months, "month"),
            plural(parts.days, "day"),
        ].filter(Boolean).join(", ")}, since ${startDate}.`
        : `${label}: since ${startDate}.`;

    return (
        <div className="flex flex-col gap-3">
            <p className="sr-only">{spoken}</p>
            <div aria-hidden="true" className="flex min-h-[4.5rem] flex-wrap gap-2 md:min-h-[5.25rem] md:gap-3">
                {parts === null
                    ? <div className="flex items-center text-base-content/60">Counting…</div>
                    : tiles.map(({unit, value}) => (
                        <div
                            key={unit}
                            className="flex min-w-14 flex-col items-center rounded-field border border-line bg-base-100 px-2 py-2.5 md:min-w-18 md:px-3"
                        >
                            <span className="text-2xl font-semibold tabular-nums text-neutral-content md:text-4xl">
                                {String(value).padStart(unit === "years" ? 1 : 2, "0")}
                            </span>
                            <span className="mt-1 text-xs text-base-content/65">{unit}</span>
                        </div>
                    ))}
            </div>
            <p aria-hidden="true" className="text-sm text-base-content/65">Since {startDate}</p>
        </div>
    );
}
