import { createFileRoute } from "@tanstack/react-router";
import { ChapterBeyondPage } from "@/components/chapter-beyond-page";

export const Route = createFileRoute("/journey/beyond")({
  head: () => ({
    meta: [
      {
        title: "The Great Beyond — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 06 of The Human Quest — humanity begins reaching beyond Earth.",
      },
      {
        property: "og:title",
        content: "Chapter 06: The Great Beyond — The Human Quest",
      },
      {
        property: "og:description",
        content: "When humanity began reaching beyond Earth.",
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

  component: ChapterBeyondPage,
});