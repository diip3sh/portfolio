// The drawing is sent with the page, so its outlines are written the short way:
// each point as the step from the one before it, in whole tenths. Steps are
// counted from the rounded points, so the errors do not add up.
const compactPath = (d: string) => {
  let position = [0, 0]
  let start = [0, 0]
  let result = ""
  let isLine = false

  for (const [, command, x, y] of d.matchAll(
    /([MLZ])\s*(?:(-?[\d.]+)[\s,]+(-?[\d.]+))?/g
  )) {
    if (command === "Z") {
      result += "z"
      position = start
      isLine = false
      continue
    }

    const point = [Math.round(Number(x) * 10), Math.round(Number(y) * 10)]
    const [dx, dy] = point.map((value, i) => value - position[i])

    if (command === "M") {
      result += `${result ? "m" : "M"}${dx} ${dy}`
      start = point
      isLine = false
    } else if (dx || dy) {
      result += `${isLine ? (dx < 0 ? "" : " ") : "l"}${dx}${dy < 0 ? "" : " "}${dy}`
      isLine = true
    }

    position = point
  }

  return result.replace(/-?\d+/g, (value) =>
    String(Number(value) / 10).replace(/^(-?)0\./, "$1.")
  )
}

// Paths with curves in them are left as they are.
export const compact = (markup: string) =>
  markup.replace(/ d="([MLZ\d\s,.-]+)"/g, (_, d) => ` d="${compactPath(d)}"`)
