import { createFileRoute } from "@tanstack/react-router";
import { ChapterBeginningPage } from "@/components/chapter-beginning-page";

export const Route = createFileRoute("/journey/beginning")({
  head: () => ({ meta: [
    { title: "The Beginning — The Human Quest" },
    { name: "description", content: "Explore humanity's earliest journey through survival, tools, fire, cooperation, communication, migration, and culture." },
    { property: "og:title", content: "Chapter 01: The Beginning — The Human Quest" },
    { property: "og:description", content: "Before civilization, there was curiosity." },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ChapterBeginningPage,
});