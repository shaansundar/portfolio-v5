import "server-only";

import { createReader } from "@keystatic/core/reader";
import type { Node as MarkdocNode } from "@markdoc/markdoc";
import keystaticConfig from "../keystatic.config";
import type { AboutData, PostMeta, Project, Tone } from "./types";

const reader = createReader(process.cwd(), keystaticConfig);

export async function getAllPosts(): Promise<PostMeta[]> {
  const entries = await reader.collections.posts.all();
  const list: PostMeta[] = entries.map(({ slug, entry }) => ({
    title: entry.title,
    slug,
    date: entry.date,
    readTime: entry.readTime ?? 5,
    cats: [...entry.cats],
    excerpt: entry.excerpt,
    cover: { tone: entry.coverTone as Tone, subject: entry.coverSubject },
  }));
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPostSlugs(): Promise<string[]> {
  return reader.collections.posts.list();
}

export async function getPost(
  slug: string
): Promise<(PostMeta & { body: MarkdocNode }) | null> {
  const entry = await reader.collections.posts.read(slug);
  if (!entry) return null;
  const { node } = await entry.body();
  return {
    title: entry.title,
    slug,
    date: entry.date,
    readTime: entry.readTime ?? 5,
    cats: [...entry.cats],
    excerpt: entry.excerpt,
    cover: { tone: entry.coverTone as Tone, subject: entry.coverSubject },
    body: node,
  };
}

export async function getAllProjects(): Promise<Project[]> {
  const entries = await reader.collections.projects.all();
  const list: Project[] = entries.map(({ slug, entry }) => ({
    slug,
    title: entry.title,
    year: entry.year,
    role: entry.role,
    client: entry.client,
    duration: entry.duration,
    team: entry.team,
    summary: entry.summary,
    tags: [...entry.tags],
    cover: { tone: entry.coverTone as Tone, subject: entry.coverSubject },
    shots: entry.shots.map((s) => ({
      tone: s.tone as Tone,
      subject: s.subject,
    })),
    sections: entry.sections.map((s) => ({ h: s.h, p: s.p })),
  }));
  return list.sort((a, b) => Number(b.year) - Number(a.year));
}

export async function getProjectSlugs(): Promise<string[]> {
  return reader.collections.projects.list();
}

export async function getProject(slug: string): Promise<Project | null> {
  const entry = await reader.collections.projects.read(slug);
  if (!entry) return null;
  return {
    slug,
    title: entry.title,
    year: entry.year,
    role: entry.role,
    client: entry.client,
    duration: entry.duration,
    team: entry.team,
    summary: entry.summary,
    tags: [...entry.tags],
    cover: { tone: entry.coverTone as Tone, subject: entry.coverSubject },
    shots: entry.shots.map((s) => ({
      tone: s.tone as Tone,
      subject: s.subject,
    })),
    sections: entry.sections.map((s) => ({ h: s.h, p: s.p })),
  };
}

export async function getAbout(): Promise<AboutData> {
  const entry = await reader.singletons.about.read();
  if (!entry) {
    return { intro: "", paragraphs: [], facts: [] };
  }
  return {
    intro: entry.intro,
    paragraphs: [...entry.paragraphs],
    facts: entry.facts.map((f) => ({ k: f.k, v: f.v })),
  };
}
