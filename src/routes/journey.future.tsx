import { createFileRoute } from "@tanstack/react-router";
import { ChapterFuturePage } from "@/components/chapter-future-page";

export const Route = createFileRoute("/journey/future")({
  head: () => ({
    meta: [
      {
        title: "The Future — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 07 of The Human Quest — exploring the possibilities that may shape humanity's future.",
      },
      {
        property: "og:title",
        content: "Chapter 07: The Future — The Human Quest",
      },
      {
        property: "og:description",
        content: "The next chapter has not been written yet.",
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

  component: ChapterFuturePage,
});