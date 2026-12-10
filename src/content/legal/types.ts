export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "table"; head?: string[]; rows?: string[][] };

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { id: string; title: string; blocks: LegalBlock[] }[];
};
