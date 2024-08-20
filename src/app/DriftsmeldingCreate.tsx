"use client";

import {useState} from "react";
import {Alert} from "@navikt/ds-react";
import {DriftsmeldingEditor} from "@/components/DriftsmeldingEditor";
import {createDriftsmelding} from "@/lib/db/repos/messages/createDriftsmelding";

export const DriftsmeldingCreate = () => {
    const [error, setError] = useState<string | null>(null);

    return (
        <div>
            {error && (
                <Alert variant="error" title="Feil">
                    <code>{error}</code>
                </Alert>
            )}
            <DriftsmeldingEditor
                onSave={async (nyDriftsmelding) => {
                    try {
                        await createDriftsmelding(nyDriftsmelding);
                        location.reload();
                    } catch (e: any) {
                        setError(e.message);
                    }
                }}
            />
        </div>
    );
};
