"use client"

import { play, setEnabled, unlock } from "@anaarsonist/ruido"
import { useBind } from "@anaarsonist/ruido/react"
import { useEffect, useSyncExternalStore } from "react"

const STORAGE_KEY = "sound"
const listeners = new Set<() => void>()

// Used when storage is blocked, so the toggle still works for this visit.
let sessionPreference = true

const getPreference = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === null ? sessionPreference : stored === "on"
  } catch {
    return sessionPreference
  }
}

const savePreference = (isEnabled: boolean) => {
  sessionPreference = isEnabled
  try {
    window.localStorage.setItem(STORAGE_KEY, isEnabled ? "on" : "off")
  } catch {
    // Storage is blocked; sessionPreference covers it.
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  window.addEventListener("storage", listener)

  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", listener)
  }
}

// Plays cues for every element marked with `data-ruido`, and lets visitors
// turn them off. Mounted once in the root layout.
export const SiteSound = () => {
  useBind()
  const isEnabled = useSyncExternalStore(subscribe, getPreference, () => true)

  useEffect(() => {
    setEnabled(isEnabled)
  }, [isEnabled])

  const handleToggle = () => {
    const nextIsEnabled = !isEnabled
    savePreference(nextIsEnabled)
    setEnabled(nextIsEnabled)

    if (nextIsEnabled) {
      void unlock()
      play("toggle")
    }
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <button
        type="button"
        aria-pressed={isEnabled}
        onClick={handleToggle}
        className="cursor-pointer underline"
      >
        Sound effects
      </button>{" "}
      <span aria-hidden="true">{isEnabled ? "on" : "off"}</span>
    </div>
  )
}
