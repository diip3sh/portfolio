export type SiteView = "vivid" | "boring"

const BORING_ROOT = "/boring"

export const getView = (pathname: string): SiteView =>
  pathname === BORING_ROOT || pathname.startsWith(`${BORING_ROOT}/`)
    ? "boring"
    : "vivid"

export const getHomeHref = (view: SiteView) =>
  view === "boring" ? BORING_ROOT : "/"

export const getProjectHref = (view: SiteView, slug: string) =>
  `${view === "boring" ? BORING_ROOT : ""}/projects/${slug}`

// The same page in the other view.
export const getViewHref = (pathname: string, view: SiteView) => {
  if (getView(pathname) === view) {
    return pathname
  }

  if (view === "boring") {
    return pathname === "/" ? BORING_ROOT : `${BORING_ROOT}${pathname}`
  }

  return pathname.slice(BORING_ROOT.length) || "/"
}
