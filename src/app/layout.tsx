import type {Metadata, Viewport} from "next";
import {Big_Shoulders, Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import Navbar from "@/app/ui/Navbar";
import Footer from "@/app/ui/Footer";
import FABSpeedDial from "@/app/ui/FABSpeedDial";
import EmbersBackground from "@/app/ui/EmbersBackground";
import {BackgroundProvider} from "@/app/lib/backgroundContext";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

// Display face for headings: condensed and heavy, closer to carved signage than a startup UI
const bigShoulders = Big_Shoulders({
    variable: "--font-big-shoulders",
    subsets: ["latin"],
    weight: ["700", "800"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Grimwald SMP",
    description: "The official website of the Grimwald SMP",
};

export const viewport: Viewport = {
    themeColor: "#0F0D0B",
    colorScheme: "dark",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-theme="halloween">
        <body
            className={`${geistSans.variable} ${geistMono.variable} ${bigShoulders.variable} font-sans antialiased overflow-x-hidden min-h-dvh flex flex-col`}
        >
        <a href="#main" className="skip-link">Skip to content</a>
        <EmbersBackground/>
        <BackgroundProvider>
            <Navbar/>
            <main id="main" className="flex-1">
                {children}
            </main>
            <FABSpeedDial/>
        </BackgroundProvider>
        <Footer/>
        </body>
        </html>
    );
}
