import Link from "next/link"

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-6">
      <h1>404 - Page Not Found!</h1>
      <p>
        Looks like this page doesn&apos;t exist. You can head back to the
        homepage or explore the work instead.
      </p>
      <Link
        href="/"
        data-ruido
        data-ruido-emphasis="subtle"
        className="underline"
      >
        Take me back!
      </Link>
    </main>
  )
}
