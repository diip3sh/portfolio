import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { isEnabled } from "@anaarsonist/ruido"
import { afterEach, beforeEach, describe, expect, it } from "vitest"

import { SiteSound } from "@/components/site-sound"

beforeEach(() => window.localStorage.clear())
afterEach(cleanup)

describe("SiteSound", () => {
  it("is on by default and remembers when it is turned off", () => {
    render(<SiteSound />)
    const button = screen.getByRole("button", { name: "Sound effects" })
    expect(button).toHaveAttribute("aria-pressed", "true")
    expect(isEnabled()).toBe(true)

    fireEvent.click(button)
    expect(button).toHaveAttribute("aria-pressed", "false")
    expect(isEnabled()).toBe(false)
    expect(window.localStorage.getItem("sound")).toBe("off")
  })

  it("starts off for a visitor who turned it off before", () => {
    window.localStorage.setItem("sound", "off")
    render(<SiteSound />)
    expect(
      screen.getByRole("button", { name: "Sound effects" })
    ).toHaveAttribute("aria-pressed", "false")
    expect(isEnabled()).toBe(false)
  })
})
