import styles from "@/components/views/vivid/sheet.module.css"
import { homeExperience } from "@/constants/home/experience"
import { parseJobDates } from "@/lib/job-dates"
import { cn } from "@/lib/utils"

const jobs = homeExperience.map((job) => ({
  ...job,
  ...parseJobDates(job.dates),
}))
const FIRST_YEAR = Math.floor(Math.min(...jobs.map(({ start }) => start)))
const LAST_YEAR = Math.ceil(
  Math.max(...jobs.map(({ start, end = start + 0.01 }) => Math.max(start, end)))
)
const YEARS = Array.from(
  { length: LAST_YEAR - FIRST_YEAR },
  (_, index) => FIRST_YEAR + index
)

const toPercent = (year: number) =>
  ((year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * 100

// Jobs drawn to scale: a bar is as long as the job was.
export const Timeline = () => (
  <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
    <div
      aria-hidden="true"
      className="hidden h-10 border-b border-foreground/40 font-mono text-xs text-muted-foreground lg:col-start-2 lg:flex"
    >
      {YEARS.map((year) => (
        <span key={year} className="flex-1 border-s border-foreground/40 ps-2">
          {year}
        </span>
      ))}
    </div>
    <ul className="lg:col-span-2">
      {jobs.map(({ start, end = LAST_YEAR, ...job }) => {
        const left = toPercent(start)
        const right = toPercent(end)
        const isLate = (left + right) / 2 > 50

        return (
          <li
            key={job.company}
            className="grid gap-4 border-b py-6 lg:min-h-[140px] lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-0"
          >
            <div className="pe-6">
              <h3 className="text-2xl leading-tight font-medium tracking-tight">
                {job.company}
              </h3>
              <p className="mt-1 text-muted-foreground">{job.position}</p>
            </div>
            <div className="flex flex-col gap-3">
              <div
                data-measure
                aria-hidden="true"
                style={{
                  marginLeft: `${left}%`,
                  width: `${right - left}%`,
                }}
                className={cn(
                  styles.hatch,
                  "h-7 border border-foreground/60",
                  job.dates.endsWith("Present") && "border-e-0 mask-r-from-40%"
                )}
              />
              <p
                style={
                  isLate
                    ? { ["--indent" as string]: `${100 - right}%` }
                    : { ["--indent" as string]: `${left}%` }
                }
                className={cn(
                  "text-pretty",
                  isLate ? "lg:me-(--indent) lg:text-end" : "lg:ms-(--indent)"
                )}
              >
                <span className="text-muted-foreground">{job.dates}</span>
                <br />
                {job.result}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  </div>
)
