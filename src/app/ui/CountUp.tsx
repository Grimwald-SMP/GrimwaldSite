"use client"

import {useEffect, useState} from "react";

export default function CountUp({startEpoch}: { startEpoch: number }) {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        const update = () => {
            const now = Math.floor(Date.now() / 1000);
            setElapsed(now - startEpoch);
        };

        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, [startEpoch]);

    const secondsInMinute = 60;
    const secondsInHour = 3600;
    const secondsInDay = 86400;
    const secondsInMonth = 2629746;
    const secondsInYear = 31556952;

    const years = Math.floor(elapsed / secondsInYear);
    const months = Math.floor((elapsed % secondsInYear) / secondsInMonth);
    const days = Math.floor((elapsed % secondsInMonth) / secondsInDay);
    const hours = Math.floor((elapsed % secondsInDay) / secondsInHour);
    const minutes = Math.floor((elapsed % secondsInHour) / secondsInMinute);
    const seconds = elapsed % secondsInMinute;

    return (
        <div className="grid grid-flow-col auto-cols-max gap-2 text-center md:gap-3">
            {[
                {label: "years", value: years, digits: 1},
                {label: "months", value: months, digits: 2},
                {label: "days", value: days, digits: 2},
                {label: "hours", value: hours, digits: 2},
                {label: "min", value: minutes, digits: 2},
                {label: "sec", value: seconds, digits: 2},
            ].map(({label, value, digits}) => {
                if (value === 0) return null;

                return (
                    <div
                        key={label}
                        className="flex min-w-14 flex-col items-center rounded-field border border-line bg-base-100 px-2 py-2.5 md:min-w-18 md:px-3"
                    >
                          <span className="countdown font-mono text-2xl font-semibold tabular-nums text-neutral-content md:text-4xl">
                              <span
                                style={{"--value": value, "--digits": digits} as React.CSSProperties}
                                aria-live="polite"
                                aria-label={`${value} ${label}`}
                              >
                              {value}
                              </span>
                          </span>
                          <span className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-base-content/50">{label}</span>
                    </div>
            )})}
        </div>
    );
}
