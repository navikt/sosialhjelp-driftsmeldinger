export type Driftsmelding = {
  id: number;
  severity: Severity;
  text: string;
  created_at: Date;
  visible_in_soknad: boolean;
  visible_in_innsyn: boolean;
  visible_in_modia: boolean;
};
export const Severity = ["info", "success", "error", "warning"] as const;
export type Severity = (typeof Severity)[number];
