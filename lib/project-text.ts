import type { PortfolioProject } from "@/constants/types"

// Project copy marks code terms with backticks, which plain text should not show.
export const toPlainText = (text: string) => text.replaceAll("`", "")

export type ProblemPair = {
  problem: string
  solution?: string
}

// The two lists are written in the same order, so they read as pairs.
export const getProblemPairs = ({
  challenges = [],
  solutions = [],
}: PortfolioProject): ProblemPair[] =>
  challenges.map((challenge, index) => ({
    problem: toPlainText(challenge),
    solution: solutions[index] && toPlainText(solutions[index]),
  }))
