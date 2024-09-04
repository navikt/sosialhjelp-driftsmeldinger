import type {Metadata} from "next";
import "@navikt/ds-css";
import "@mdxeditor/editor/style.css";
import "./globals.css";
import {ReactNode} from "react";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Digisos driftsmeldinger",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
