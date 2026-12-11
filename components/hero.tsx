import { Underline, Highlight } from "@/components/looseleaf/paper"

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[70vh] items-center px-6 pb-10 pt-28 md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <h1 id="hero-title" className="ll-title">
          Nilanjan
          <span className="block">
            <Underline seed="title-deb">Deb</Underline>
          </span>
        </h1>

        <p className="mt-10 text-xl font-bold md:text-2xl">
          <Highlight>Data Engineer &amp; Software Developer</Highlight>
        </p>

        <p className="ll-lede mt-6">
          Software Engineer at Harness working on cloud cost management. Previously built data pipelines and
          AI-driven analytics at Glance.
        </p>
      </div>
    </section>
  )
}
