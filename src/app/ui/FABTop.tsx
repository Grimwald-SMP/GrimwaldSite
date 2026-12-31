"use client"

import {ArrowUp} from "lucide-react";

export default function FABTop() {
    const scrollToTop = () => {
        window.scrollTo({top: 0, behavior: 'smooth'});
    };

    return (
        <div className="fixed bottom-4 right-20 z-50 m-4 lg:right-4">
            <button
                type="button"
                className="btn btn-lg btn-circle border-line-strong bg-base-200/90 backdrop-blur hover:border-primary/60"
                onClick={scrollToTop}
                aria-label="Back to top"
            >
                <ArrowUp/>
            </button>
        </div>
    )
}
