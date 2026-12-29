const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

const parseMonth = (text: string) => {
  const [name, year] = text.split(" ")
  const month = MONTHS.indexOf(name)

  if (month === -1 || !/^\d{4}$/.test(year ?? "")) {
    throw new Error(`Unknown month: ${text}`)
  }

  return Number(year) + month / 12
}

export type JobSpan = {
  start: number
  // Missing for a job that has not ended.
  end?: number
}

// "Jul 2024 — Nov 2024" as years, so 2024.5 to the end of November.
export const parseJobDates = (dates: string): JobSpan => {
  const [start, end] = dates.split(" — ")

  if (!end) {
    throw new Error(`Unknown dates: ${dates}`)
  }

  return {
    start: parseMonth(start),
    end: end === "Present" ? undefined : parseMonth(end) + 1 / 12,
  }
}
