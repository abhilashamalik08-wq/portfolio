import { createFileRoute } from "@tanstack/react-router";

import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abhilasha Malik — Marketing Portfolio" },
      {
        name: "description",
        content:
          "Explore Abhilasha Malik's marketing portfolio: brand strategy, digital campaigns, social content, audience insights, and selected case studies.",
      },
      { property: "og:title", content: "Abhilasha Malik — Marketing Portfolio" },
      {
        property: "og:description",
        content:
          "A creative and strategically minded marketing professional, bringing audience understanding and meaningful brand communication together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}