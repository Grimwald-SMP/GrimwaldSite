import React from 'react';
import {BookMarked, FileUser, Plus, X, Map, House} from "lucide-react";
import Link from "next/link";

export default function FABSpeedDial() {
    return (
        <div className="fab m-4 lg:hidden">
            <div tabIndex={0} role="button" aria-label="Quick links" className="btn btn-lg btn-circle btn-primary shadow-lg shadow-primary/25"><Plus/></div>

            <div className="fab-close">
                Close <span className="btn btn-circle btn-dash btn-lg btn-base-100"><X /></span>
            </div>

            <Link href="/"><span className="bg-base-200/90 border border-line rounded-lg px-2 py-1 text-sm backdrop-blur">Home</span> <button className="btn btn-lg btn-circle btn-neutral"><House /></button></Link>
            <Link href="/map"><span className="bg-base-200/90 border border-line rounded-lg px-2 py-1 text-sm backdrop-blur">Map</span> <button className="btn btn-lg btn-circle btn-secondary"><Map /></button></Link>
            <Link href="/apply"><span className="bg-base-200/90 border border-line rounded-lg px-2 py-1 text-sm backdrop-blur">Apply</span> <button className="btn btn-lg btn-circle btn-primary"><FileUser /></button></Link>
            <Link href="/rules"><span className="bg-base-200/90 border border-line rounded-lg px-2 py-1 text-sm backdrop-blur">Rules</span> <button className="btn btn-lg btn-circle btn-success"><BookMarked /></button></Link>
        </div>
    )
}