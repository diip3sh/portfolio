import { describe, expect, it } from "vitest"

import { getView, getViewHref } from "@/lib/views"

describe("getView", () => {
  it("only treats /boring and its pages as boring", () => {
    expect(getView("/")).toBe("vivid")
    expect(getView("/projects/feel")).toBe("vivid")
    expect(getView("/boring")).toBe("boring")
    expect(getView("/boring/projects/feel")).toBe("boring")
    expect(getView("/boring-post")).toBe("vivid")
  })
})

describe("getViewHref", () => {
  it.each([
    ["/", "/boring"],
    ["/projects/feel", "/boring/projects/feel"],
  ])("maps %s to %s and back", (vivid, boring) => {
    expect(getViewHref(vivid, "boring")).toBe(boring)
    expect(getViewHref(boring, "vivid")).toBe(vivid)
    expect(getViewHref(vivid, "vivid")).toBe(vivid)
    expect(getViewHref(boring, "boring")).toBe(boring)
  })
})
