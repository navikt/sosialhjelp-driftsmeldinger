// Follows Norwegian punctuation rules - "og" is used instead of a comma before the last item.
import {Driftsmelding} from "@/lib/api/types";

export const formatVisibilities = ({visibleInInnsyn, visibleInModia, visibleInSoknad}: Driftsmelding): string => {
    const visibilities = [visibleInSoknad && "søknad", visibleInInnsyn && "innsyn", visibleInModia && "modia"].filter(
        Boolean
    ) as string[];

    if (visibilities.length === 0) throw new Error("Meldingen må være synlig i minst én kanal");

    return visibilities.length > 1
        ? `${visibilities.slice(0, -1).join(", ")} og ${visibilities.slice(-1)}`
        : visibilities[0];
};
