import { describe, expect, it } from "vitest"

import { homeExperience } from "@/constants/home/experience"
import { parseJobDates } from "@/lib/job-dates"

describe("parseJobDates", () => {
  it("counts the last month in full", () => {
    const { start, end } = parseJobDates("Jul 2024 — Dec 2024")

    expect(start).toBe(2024.5)
    expect(end).toBeCloseTo(2025)
  })

  it("leaves a current job open", () => {
    expect(parseJobDates("Jan 2026 — Present")).toEqual({
      start: 2026,
      end: undefined,
    })
  })

  it("rejects dates it cannot place", () => {
    expect(() => parseJobDates("2024")).toThrow()
    expect(() => parseJobDates("July 2024 — Present")).toThrow()
  })

  it("reads every job on the site", () => {
    for (const job of homeExperience) {
      const { start, end = Infinity } = parseJobDates(job.dates)

      expect(end).toBeGreaterThan(start)
    }
  })
})
