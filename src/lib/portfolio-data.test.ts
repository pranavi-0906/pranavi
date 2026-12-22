import { describe, expect, it } from "vitest";
import { education, linkedinUrl, projects } from "./portfolio-data";

describe("owner-provided resume facts", () => {
  it("features Company Contract Extraction and retains the four prior projects", () => {
    expect(projects.map((p) => p.title)).toEqual([
      "Company Contract Extraction",
      "Divya Vaahan",
      "Brain Tumor Detection",
      "Forecasting Crime Categories",
      "Business Data Management",
    ]);
  });
  it("links the July 2026 project to the live ContractClause app", () => {
    expect(projects[0]).toMatchObject({
      date: "July 2026",
      link: "https://contractclause.vercel.app/",
    });
  });
  it("keeps intermediate and school CGPA", () => {
    expect(education.map((e) => e.score)).toEqual(["9.54", "10.0"]);
  });
  it("links the LinkedIn profile", () => {
    expect(linkedinUrl).toBe("https://www.linkedin.com/in/mallareddypranavi");
  });
});
