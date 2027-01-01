"use client"

import React, {useRef, useState} from "react";
import {Check, Copy} from "lucide-react";

type CopyState = "idle" | "copied" | "failed";

export default function ServerIPBlock({className = ""}: { className?: string }) {
    const [state, setState] = useState<CopyState>("idle");
    const codeRef = useRef<HTMLElement>(null);
    const serverIP = "mc.grimwald.xyz";

    const reset = () => setTimeout(() => setState("idle"), 2500);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(serverIP);
            setState("copied");
        } catch {
            // Clipboard blocked (insecure context or browser setting): select the address so it can be copied by hand
            const node = codeRef.current;
            if (node) {
                const range = document.createRange();
                range.selectNodeContents(node);
                const selection = window.getSelection();
                selection?.removeAllRanges();
                selection?.addRange(range);
            }
            setState("failed");
        }
        reset();
    };

    const message = state === "copied"
        ? "Copied"
        : state === "failed"
            ? "Couldn't copy. The address is selected, so press Ctrl+C or Cmd+C."
            : "";

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <button
                type="button"
                onClick={handleCopy}
                className="group inline-flex h-9 items-center justify-between gap-2.5 self-start rounded-field border border-line-strong bg-white/[0.03] px-3 text-sm text-base-content/85 transition-colors hover:border-primary/50 hover:bg-primary/5 hover:text-base-content"
                aria-label={`Copy server address ${serverIP}`}
                title="Copy server address"
            >
                <code ref={codeRef} className="font-mono select-all">{serverIP}</code>
                {state === "copied"
                    ? <Check size={15} className="text-success" aria-hidden/>
                    : <Copy size={15} className="opacity-60 transition-opacity group-hover:opacity-100" aria-hidden/>}
            </button>
            <span role="status" className={state === "failed" ? "text-xs text-warning" : "sr-only"}>{message}</span>
        </div>
    );
}
