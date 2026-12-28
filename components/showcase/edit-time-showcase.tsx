"use client"

import { useState } from "react"

const timeOptions = ["09:00", "10:30", "13:00", "16:45"] as const

export const EditTimeShowcase = () => {
  const [selectedTime, setSelectedTime] = useState<
    (typeof timeOptions)[number]
  >(timeOptions[1])

  const handleSelectTime = (time: (typeof timeOptions)[number]) => {
    setSelectedTime(time)
  }

  return (
    <div className="flex aspect-[4/5] w-full flex-col justify-between bg-muted p-5 text-foreground">
      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">Interactive</p>
        <h3 className="text-2xl font-medium">Edit time</h3>
        <p className="max-w-[320px] text-base text-muted-foreground">
          Select a time slot and watch the active state update directly in the
          card.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        {timeOptions.map((time) => {
          const isSelected = selectedTime === time

          return (
            <button
              key={time}
              type="button"
              onClick={() => handleSelectTime(time)}
              aria-pressed={isSelected}
              data-ruido="select"
              className={`flex items-center justify-between rounded-sm border px-4 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                isSelected
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-foreground"
              }`}
            >
              <span className="text-base">{time}</span>
              <span className="text-sm">
                {isSelected ? "Selected" : "Pick"}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
