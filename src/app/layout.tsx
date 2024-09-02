import type {Metadata} from "next";
import "@navikt/ds-css";
import "@mdxeditor/editor/style.css";
import "./globals.css";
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
