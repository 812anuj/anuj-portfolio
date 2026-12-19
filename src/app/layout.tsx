import type { Metadata } from "next";
import type { ReactNode } from "react";

import SiteHeader from "@/components/layout/site-header";

import "./globals.css";

export const metadata: Metadata = {
    title: "Anuj Mendhe | Developer Portfolio",
    description:
        "Portfolio of Anuj Mendhe - AI Engineer and Full Stack Developer.",
};

type RootLayoutProps = {
    children: ReactNode;
};

export default function RootLayout({
    children,
}: RootLayoutProps) {
    return (
        <html lang="en">
            <body className="bg-[#09090b] text-white antialiased">
                <SiteHeader />
                {children}
            </body>
        </html>
    );
}