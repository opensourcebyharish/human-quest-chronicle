import { createFileRoute } from "@tanstack/react-router";
import { ChapterIndustrialPage } from "@/components/chapter-industrial-page";

export const Route = createFileRoute("/journey/industrial")({
  head: () => ({
    meta: [
      {
        title: "The Industrial Revolution — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 04 of The Human Quest — machines transform the scale of human work.",
      },
      {
        property: "og:title",
        content: "Chapter 04: The Industrial Revolution — The Human Quest",
      },
      {
        property: "og:description",
        content:
          "When machines began transforming the scale of human work.",
      },
      {
        property: "og:type",
        content: "article",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
  }),

  component: ChapterIndustrialPage,
});