"use client";

import { format } from "date-fns";
import { nb } from "date-fns/locale";
import MarkdownPreview from "@uiw/react-markdown-preview";
import { Driftsmelding } from "@/lib/types";
import { Alert } from "@navikt/ds-react";
import cx from "classnames";
import { SletteKnapp } from "@/app/SletteKnapp";

export const DriftsmeldingView = ({
  melding,
  className,
}: {
  melding: Driftsmelding;
  className?: string;
}) => {
  return (
    <div className={cx(className, "p-4 bg-[--a-surface-subtle] space-y-2")}>
      <p>
        Opprettet: {format(melding.created_at, "dd. MMMM yyyy", { locale: nb })}
      </p>
      <p>{melding.visible_in_soknad && "Meldingen vises i søknad"}</p>
      <p>{melding.visible_in_innsyn && "Meldingen vises i innsyn"}</p>
      <p>{melding.visible_in_modia && "Meldingen vises i Modia"}</p>
      <h3>Forhåndsvisning:</h3>
      <div>
        <Alert variant={melding.severity!}>
          <MarkdownPreview
            className={"!bg-transparent"}
            source={melding.text}
          />
        </Alert>
      </div>
      <div className={"space-y-2 flex items-center gap-4"}>
        <SletteKnapp meldingId={melding.id} />
      </div>
    </div>
  );
};
