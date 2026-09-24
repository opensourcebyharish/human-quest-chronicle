import { createFileRoute } from "@tanstack/react-router";
import { ChapterCivilizationPage } from "@/components/chapter-civilization-page";

export const Route = createFileRoute("/journey/civilization")({
  head: () => ({
    meta: [
      {
        title: "Civilization — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 02 of The Human Quest — humanity learns to cultivate, build, record, measure, and connect.",
      },
      {
        property: "og:title",
        content: "Chapter 02: Civilization — The Human Quest",
      },
      {
        property: "og:description",
        content: "Then we learned to build.",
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

  component: ChapterCivilizationPage,
});