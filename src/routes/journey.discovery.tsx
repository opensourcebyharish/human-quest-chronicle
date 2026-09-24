import { createFileRoute } from "@tanstack/react-router";
import { ChapterDiscoveryPage } from "@/components/chapter-discovery-page";

export const Route = createFileRoute("/journey/discovery")({
  head: () => ({
    meta: [
      {
        title: "The Age of Discovery — The Human Quest",
      },
      {
        name: "description",
        content:
          "Chapter 03 of The Human Quest — humanity begins looking beyond the horizon.",
      },
      {
        property: "og:title",
        content: "Chapter 03: The Age of Discovery — The Human Quest",
      },
      {
        property: "og:description",
        content: "When curiosity became a method.",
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

  component: ChapterDiscoveryPage,
});