import type {Metadata} from "next";
import "./globals.css";
import "@navikt/ds-css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Digisos driftsmeldinger",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
