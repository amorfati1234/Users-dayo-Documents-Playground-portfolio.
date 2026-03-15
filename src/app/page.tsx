import FadeIn from "@/components/FadeIn";
import Section from "@/components/Section";
import WorkCard from "@/components/WorkCard";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="py-36">
        <FadeIn>
          <div className="mb-10 w-full max-w-xs border border-black p-2">
            <Image
              src="/dayo-lukan.jpg"
              alt="Portrait of Dayo Lukan"
              width={500}
              height={625}
              className="h-auto w-full"
              priority
            />
          </div>
          <h1 className="text-5xl font-bold tracking-tight leading-tight">Dayo Lukan</h1>

          <h2 className="mt-4 text-2xl font-semibold">Product &amp; GTM Operator</h2>

          <p className="mt-8 max-w-2xl text-lg text-gray-600">
            I study how frontier AI companies build leverage through product clarity,
            narrative strength, and structured distribution systems. Then I test those
            ideas in the real world.
          </p>

          <p className="mt-6 font-mono text-sm text-red-600">
            BUILDING NARRATIVE LEVERAGE AT THE EDGE OF AI
          </p>

          <div className="mt-10 flex gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-black px-6 py-3 text-white transition hover:bg-red-600"
            >
              Explore My Work
            </Link>
            <Link
              href="/philosophy"
              className="rounded-lg border border-black px-6 py-3 transition hover:border-red-600"
            >
              Read My Thinking
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* WHAT I WORK ON */}
      <Section title="What I Work On">
        <div className="grid gap-10 text-lg md:grid-cols-3">
          <div>
            <h3 className="mb-3 font-semibold">Product Clarity</h3>
            <p className="text-gray-600">
              Defining what the product is truly for and who it is uniquely built for.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-semibold">Narrative Leverage</h3>
            <p className="text-gray-600">
              Designing positioning that compounds distribution instead of fighting it.
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-semibold">AI-Augmented Distribution</h3>
            <p className="text-gray-600">
              Building outbound and research systems enhanced by AI tooling.
            </p>
          </div>
        </div>
      </Section>

      {/* SELECTED WORK */}
      <Section title="Selected Work">
        <div className="grid gap-8 md:grid-cols-2">
          <WorkCard
            title="Startup Research Briefs"
            description="Structured memos analyzing positioning, competitors, and GTM implications for early-stage AI companies."
          />
          <WorkCard
            title="AI-Assisted Outbound System"
            description="Research-enhanced outbound workflows integrating AI personalization layers and structured targeting."
          />
          <WorkCard
            title="Founder Interview Framework"
            description="A repeatable system for extracting high-signal insights from early users and shaping product direction."
          />
          <WorkCard
            title="GTM Teardown Models"
            description="Reverse-engineering how early-stage companies acquire, convert, and compound distribution."
          />
        </div>
      </Section>

      {/* THESIS */}
      <section className="my-28 rounded-2xl bg-gray-50 px-10 py-28">
        <h2 className="mb-10 text-3xl font-bold tracking-tight">My Current Thesis</h2>

        <ul className="space-y-5 text-lg">
          <li>Most early-stage startups have positioning problems disguised as product problems.</li>
          <li>Narrative clarity compounds faster than feature velocity.</li>
          <li>AI lowers the cost of intelligence but increases the premium on judgment.</li>
          <li>Distribution is not marketing - it is system design.</li>
          <li>Vertical AI wins when embedded inside real workflows.</li>
        </ul>
      </section>

      {/* DIRECTION */}
      <Section title="Direction">
        <p className="max-w-2xl text-lg text-gray-700">
          I want to work alongside founders building frontier AI companies especially
          those thinking deeply about positioning, narrative design, and distribution
          before scale.
        </p>

        <div className="mt-10">
          <Link
            href="/about"
            className="rounded-xl bg-black px-8 py-4 text-white transition hover:bg-red-600"
          >
            Build Something Together
          </Link>
        </div>
      </Section>
    </main>
  );
}
