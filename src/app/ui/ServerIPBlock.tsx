"use client"

import React, {useState} from "react";
import {Check, Copy} from "lucide-react";

export default function ServerIPBlock({className = ""}: { className?: string }) {
    const [copied, setCopied] = useState(false);
    const serverIP = "mc.grimwald.xyz";

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(serverIP);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // Clipboard can be blocked (e.g. insecure context); the IP stays visible to copy by hand
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            className={`group inline-flex h-9 items-center justify-between gap-2.5 rounded-field border border-line-strong bg-white/[0.03] px-3 font-mono text-sm text-base-content/85 transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-base-content ${className}`}
            aria-label={`Copy server address ${serverIP}`}
            title="Copy server address"
        >
            <code>{serverIP}</code>
            {copied
                ? <Check size={15} className="text-success" aria-hidden/>
                : <Copy size={15} className="opacity-60 transition-opacity group-hover:opacity-100" aria-hidden/>}
            <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
        </button>
    );
}
