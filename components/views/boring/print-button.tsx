"use client"

export const PrintButton = () => (
  <button
    type="button"
    data-ruido
    onClick={() => window.print()}
    className="cursor-pointer underline underline-offset-4"
  >
    Print as CV
  </button>
)
