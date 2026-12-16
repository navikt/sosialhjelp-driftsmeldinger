import {cleanup, render, screen} from "@testing-library/react";
import {afterEach, describe, expect, it, vi} from "vitest";
import {DriftsmeldingListe} from "./DriftsmeldingListe";
import type {Driftsmelding} from "@/lib/api/types";

vi.mock("@/lib/db/repos/messages/deleteDriftsmeldingById", () => ({deleteDriftsmeldingById: vi.fn()}));

const melding: Driftsmelding = {
    id: 1,
    text: "Testmelding",
    severity: "warning",
    createdAt: new Date("2024-01-01T12:00:00Z"),
    expiresAt: null,
    publishAt: null,
    visibleInSoknad: true,
    visibleInInnsyn: false,
    visibleInModia: false,
};

afterEach(cleanup);

describe("DriftsmeldingListe", () => {
    it("shows the delete button to admins", () => {
        render(<DriftsmeldingListe meldinger={[melding]} isAdmin />);
        expect(screen.getByRole("button", {name: "Slett"})).toBeTruthy();
    });

    it("does not show the delete button to other users", () => {
        render(<DriftsmeldingListe meldinger={[melding]} isAdmin={false} />);
        expect(screen.getByText("Testmelding")).toBeTruthy();
        expect(screen.queryByRole("button", {name: "Slett"})).toBeNull();
    });
});
