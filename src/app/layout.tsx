import type {Metadata} from "next";
import "./globals.css";
import {ReactNode} from "react";
import {Heading, HStack, Page} from "@navikt/ds-react";
import {PageBlock} from "@navikt/ds-react/Page";
import Environment from "@/components/Environment";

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
            <Page as="body">
                <PageBlock as="header" width="xl" className="mx-auto" gutters>
                    <HStack gap="space-2">
                        <div aria-label={""} className={"text-[63px]"}>
                            🔥
                        </div>
                        <div>
                            <Heading size={"xlarge"} level={"1"}>
                                Digisos driftsmeldinger
                            </Heading>
                            <Environment />
                        </div>
                    </HStack>
                </PageBlock>
                <PageBlock as="main" width="xl" id="maincontent" tabIndex={-1} gutters>
                    {children}
                </PageBlock>
            </Page>
        </html>
    );
}
