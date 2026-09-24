import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Human Quest — Humanity's Story" },
      { name: "description", content: "An immersive journey from early human survival to civilization, science, technology, space, and humanity's possible future." },
      { property: "og:title", content: "The Human Quest — Humanity's Story" },
      { property: "og:description", content: "Where did we come from, how did we get here, and where are we going?" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
