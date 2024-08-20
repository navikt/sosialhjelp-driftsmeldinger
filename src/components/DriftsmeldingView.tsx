"use client";

import {format} from "date-fns";
import {nb} from "date-fns/locale";
import MarkdownPreview from "@uiw/react-markdown-preview";
import {Driftsmelding} from "@/lib/types/types";
import {Alert} from "@navikt/ds-react";
import cx from "classnames";
import {SletteKnapp} from "@/components/SletteKnapp";
import {deleteDriftsmeldingById} from "@/lib/db/repos/messages/deleteDriftsmeldingById";

export const DriftsmeldingView = ({melding, className}: {melding: Driftsmelding; className?: string}) => {
    return (
        <div className={cx(className, "p-4 bg-[--a-surface-subtle] space-y-2 border-2 border-gray-300 rounded-md")}>
            <p>Opprettet: {format(melding.createdAt, "dd. MMMM yyyy", {locale: nb})}</p>
            <p>{melding.visibleInSoknad && "Meldingen vises i søknad"}</p>
            <p>{melding.visibleInInnsyn && "Meldingen vises i innsyn"}</p>
            <p>{melding.visibleInModia && "Meldingen vises i Modia"}</p>
            <h3>Forhåndsvisning:</h3>
            <div>
                <Alert variant={melding.severity!}>
                    <MarkdownPreview className={"!bg-transparent"} source={melding.text} />
                </Alert>
            </div>
            <div className={"space-y-2 flex items-center gap-4"}>
                <SletteKnapp
                    onClick={async () => {
                        await deleteDriftsmeldingById(melding.id);
                        location.reload();
                    }}
                />
            </div>
        </div>
    );
};
