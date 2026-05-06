import { config, fields, collection, singleton } from "@keystatic/core";
import { CATEGORIES } from "./app/types";

const TONE_OPTIONS = [
  { label: "Warm",  value: "warm" },
  { label: "Muted", value: "muted" },
  { label: "Cool",  value: "cool" },
  { label: "Deep",  value: "deep" },
];

const CATEGORY_OPTIONS = CATEGORIES.map((c) => ({
  label: c.label,
  value: c.id,
}));

export default config({
  storage: { kind: "local" },
  ui: {
    brand: { name: "Shaan — Notebook" },
  },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "content/posts/*",
      format: { contentField: "body" },
      columns: ["title", "date"],
      schema: {
        title: fields.slug({
          name: { label: "Title", validation: { length: { min: 1 } } },
          slug: { label: "URL slug", description: "kebab-case" },
        }),
        date: fields.date({
          label: "Date",
          validation: { isRequired: true },
        }),
        readTime: fields.integer({
          label: "Read time (minutes)",
          defaultValue: 5,
          validation: { isRequired: true, min: 1, max: 60 },
        }),
        excerpt: fields.text({
          label: "Excerpt",
          multiline: true,
          description: "1–2 sentences shown on listings.",
        }),
        cats: fields.multiselect({
          label: "Categories",
          options: CATEGORY_OPTIONS,
        }),
        coverTone: fields.select({
          label: "Cover tone",
          options: TONE_OPTIONS,
          defaultValue: "warm",
        }),
        coverSubject: fields.text({
          label: "Cover subject",
          description: "Short phrase shown as a placeholder caption.",
        }),
        body: fields.markdoc({ label: "Body" }),
      },
    }),
    projects: collection({
      label: "Projects",
      slugField: "title",
      path: "content/projects/*",
      format: { data: "yaml" },
      columns: ["title", "year"],
      schema: {
        title: fields.slug({
          name: { label: "Title" },
          slug: { label: "URL slug" },
        }),
        year: fields.text({ label: "Year", description: "e.g. 2026" }),
        role: fields.text({ label: "Role" }),
        client: fields.text({ label: "Client" }),
        duration: fields.text({ label: "Duration" }),
        team: fields.text({ label: "Team" }),
        summary: fields.text({ label: "Summary", multiline: true }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        coverTone: fields.select({
          label: "Cover tone",
          options: TONE_OPTIONS,
          defaultValue: "deep",
        }),
        coverSubject: fields.text({ label: "Cover subject" }),
        shots: fields.array(
          fields.object({
            tone: fields.select({
              label: "Tone",
              options: TONE_OPTIONS,
              defaultValue: "warm",
            }),
            subject: fields.text({ label: "Subject" }),
          }),
          {
            label: "Shots",
            itemLabel: (props) => props.fields.subject.value || "(untitled shot)",
          }
        ),
        sections: fields.array(
          fields.object({
            h: fields.text({ label: "Heading" }),
            p: fields.text({ label: "Body", multiline: true }),
          }),
          {
            label: "Sections",
            itemLabel: (props) => props.fields.h.value || "(untitled section)",
          }
        ),
      },
    }),
  },
  singletons: {
    about: singleton({
      label: "About page",
      path: "content/about",
      format: { data: "yaml" },
      schema: {
        intro: fields.text({ label: "Intro", multiline: true }),
        paragraphs: fields.array(
          fields.text({ label: "Paragraph", multiline: true }),
          {
            label: "Paragraphs",
            itemLabel: (props) => (props.value || "").slice(0, 60),
          }
        ),
        facts: fields.array(
          fields.object({
            k: fields.text({ label: "Label" }),
            v: fields.text({ label: "Value" }),
          }),
          {
            label: "Facts",
            itemLabel: (props) =>
              `${props.fields.k.value}: ${props.fields.v.value}`,
          }
        ),
      },
    }),
  },
});
