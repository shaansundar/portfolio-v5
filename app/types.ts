export type Tone = "warm" | "muted" | "cool" | "deep";

export type Cover = { tone: Tone; subject: string };

export type Category = { id: string; label: string };

export type PostMeta = {
  title: string;
  slug: string;
  date: string; // YYYY-MM-DD
  readTime: number;
  cats: string[];
  excerpt: string;
  cover: Cover;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  client: string;
  duration: string;
  team: string;
  summary: string;
  tags: string[];
  cover: Cover;
  shots: Cover[];
  sections: { h: string; p: string }[];
};

export type AboutData = {
  intro: string;
  paragraphs: string[];
  facts: { k: string; v: string }[];
};

export const CATEGORIES: Category[] = [
  { id: "engineering",  label: "Engineering" },
  { id: "experiments",  label: "Experiments" },
  { id: "tinkering",    label: "Tinkering" },
  { id: "client-work",  label: "Client Work" },
  { id: "side",         label: "Side Projects" },
  { id: "psychedelics", label: "Psychedelics" },
  { id: "people",       label: "People" },
  { id: "philosophy",   label: "Philosophy" },
  { id: "two-cents",    label: "2 Cents" },
];

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"] as const;

export function fnDate(iso: string): string {
  const d = new Date(iso);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function fnYear(iso: string): number {
  return new Date(iso).getFullYear();
}
