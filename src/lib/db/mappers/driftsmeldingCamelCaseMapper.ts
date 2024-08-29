import {RowMapper} from "@/lib/db/dbTypes";
import {Driftsmelding} from "@/lib/api/types";
import {DriftsmeldingSelect} from "knex/types/tables.js";

export const driftsmeldingCamelCaseMapper: RowMapper<DriftsmeldingSelect, Driftsmelding> = ({
    created_at,
    expires_at,
    publish_at,
    visible_in_innsyn,
    visible_in_modia,
    visible_in_soknad,
    ...rest
}) => ({
    expiresAt: expires_at,
    publishAt: publish_at,
    createdAt: created_at,
    visibleInInnsyn: visible_in_innsyn,
    visibleInSoknad: visible_in_soknad,
    visibleInModia: visible_in_modia,
    ...rest,
});
