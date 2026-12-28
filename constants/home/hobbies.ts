import type { Hobby } from "@/constants/types"

export const homeHobbiesIntro = {
  heading: "Conversation starter",
  body: "I like trying new things, and diving deeply into each. Now I can't live without anime, designing, binge watching film and tv series, sports, and most importantly, my family.",
} as const

export const homeHobbies: Hobby[] = [
  {
    title: "Anime",
    media: [
      { src: "/hobbies/dbz.png", alt: "Dragon Ball Z" },
      { src: "/hobbies/one-piece.png", alt: "One Piece" },
    ],
  },
  {
    title: "Film and TV series",
    media: [
      { src: "/hobbies/tb.png", alt: "The Bear" },
      { src: "/hobbies/netflix.svg", alt: "Netflix" },
      { src: "/hobbies/bb.png", alt: "Breaking Bad" },
    ],
  },
  {
    title: "Sports",
    media: [
      { src: "/hobbies/f1.png", alt: "Formula 1" },
      { src: "/hobbies/ucl.png", alt: "UEFA Champions League" },
    ],
  },
]
