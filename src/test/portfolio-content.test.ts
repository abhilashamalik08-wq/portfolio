import { describe, expect, it } from "vitest";

import { caseStudies } from "@/lib/portfolio-data";

describe("portfolio case studies", () => {
  it("preserves the three supplied project titles", () => {
    expect(caseStudies.map((project) => project.title)).toEqual([
      "Making mental wellness content more relatable and visible.",
      "Turning useful nutrition content into new conversations.",
      "Helping great work get noticed — and giving customers a reason to enquire.",
    ]);
  });

  it("does not add unsupported numerical campaign results", () => {
    const caseStudyCopy = caseStudies
      .map((project) =>
        [
          project.title,
          project.cardDescription,
          project.introduction,
          project.challenge,
          ...project.responsibilities,
          ...project.approach,
          project.businessPurpose,
          project.demonstrates,
        ].join(" "),
      )
      .join(" ");

    expect(caseStudyCopy).not.toMatch(/\b\d+(?:\.\d+)?\s?%|\b\d+\s+(?:leads?|enquiries|revenue|sales)\b/i);
  });
});