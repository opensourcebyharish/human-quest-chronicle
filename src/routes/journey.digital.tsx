import { createFileRoute } from "@tanstack/react-router";
import { ChapterDigitalPage } from "@/components/chapter-digital-page";

export const Route = createFileRoute("/journey/digital")({
  head: () => ({
    meta: [
      {
        title: "The Digital Revolution — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 05 of The Human Quest — information becomes something machines can process.",
      },
      {
        property: "og:title",
        content: "Chapter 05: The Digital Revolution — The Human Quest",
      },
      {
        property: "og:description",
        content:
          "When information became something machines could process.",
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

  component: ChapterDigitalPage,
});