import FadeIn from "@/components/FadeIn";
import Section from "@/components/Section";
import Image from "next/image";

const coursework = {
  "Ethics & Political Philosophy": [
    "PHIL 5423 - The Ethics of Peace and War",
    "PHIL 4443 - What is Democracy",
    "PHIL 5650 - Law and Interpretation",
  ],
  "Phenomenology & Philosophy of Mind": [
    "PHIL 5933 - Phenomenology of Value (Husserl)",
    "PHIL 5512 - Philosophy of Existence",
    "PHIL 4429 - Freud and Philosophy",
  ],
  "History of Philosophy": [
    "PHIL 4405 - Greek Philosophy",
    "PHIL 5846 - Plato's Republic",
    "PHIL 4211 - Hegel, Kierkegaard, Nietzsche",
    "PHIL 4420 - German Romanticism",
  ],
  Research: [
    "PHIL 4901 - Readings and Research",
    "PHIL 4901 - Senior Thesis",
  ],
};

export default function PhilosophyPage() {
  return (
    <main>
      <section className="py-24">
        <FadeIn>
          <div className="mb-8 w-full max-w-xs border border-black p-2">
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
          <h2 className="mt-4 text-2xl font-semibold">Philosophy</h2>
          <p className="mt-6 max-w-3xl text-lg text-gray-600">
            Boston native with Nigerian roots. I studied philosophy, which shaped how I
            think about clarity, first principles, and decision-making. Outside of work,
            you will usually find me lifting, listening to music, or deep in a
            conversation about ideas.
          </p>
          <p className="mt-6 max-w-3xl text-lg text-gray-600">
            My academic work focused on ethics, political philosophy, phenomenology, and
            the philosophical foundations of law and governance. I am particularly
            interested in how these traditions inform the governance of advanced AI
            systems.
          </p>
        </FadeIn>
      </section>

      <Section title="Essays">
        <FadeIn>
          <p className="max-w-3xl text-lg text-gray-600">
            I write about philosophy, public policy, and the governance of emerging
            technologies, with a particular interest in how institutions should adapt as
            AI systems become increasingly capable and autonomous.
          </p>
        </FadeIn>

        <FadeIn>
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">AI Systems &amp; Governance</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <a
                  href="https://docs.google.com/document/d/e/2PACX-1vTWrsJh9Sn2vbBE_COuVKtYVF14oF3c-XKbP4dPeB996l7yKvZXF4VBXpAsMmDLZGTBF1VAaZReyEVu/pub"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-red-600"
                >
                  Designing Trust and Safety in AI Agents
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/document/d/e/2PACX-1vQBCTX_68bHiFgDYTuE-78uy5SaJ54_mgo3a7asfT3t-C8SSoNc__s9195SoECk5k37Zc-PHhJ9x5fx/pub"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-red-600"
                >
                  Moral Patienthood and the Governance of Artificial Agents
                </a>
              </li>
            </ul>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Institutions &amp; Public Policy</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <a
                  href="https://docs.google.com/document/d/e/2PACX-1vSCevXh1_SWeTvxzKzzqFufbx4a03K6aSKdnn4DVJi-s450ljLweCcqn3KkB9IaVEfCIEKbQQO4jr8J/pub"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-red-600"
                >
                  Double Consciousness and Public Policy
                </a>
              </li>
            </ul>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold">Philosophy &amp; Literature</h3>
            <ul className="space-y-3 text-gray-700">
              <li>
                <a
                  href="https://docs.google.com/document/d/e/2PACX-1vSs1JVX2rxcJeOr0-tRyo7j1BwMXJRxZw897p39Gj0kDXxUeP-EkSvg3NzolM7RdkBwCX_QoCNgATWN/pub"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-red-600"
                >
                  Faust and the Ethics of Knowledge
                </a>
              </li>
            </ul>
          </div>
        </FadeIn>
      </Section>

      <Section title="Selected Coursework">
        <div className="grid gap-8 md:grid-cols-2">
          {Object.entries(coursework).map(([heading, courses]) => (
            <FadeIn key={heading}>
              <div className="border border-gray-100 p-6">
                <h3 className="mb-4 text-lg font-semibold">{heading}</h3>
                <ul className="space-y-3 text-gray-700">
                  {courses.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section title="Intellectual Influences">
        <FadeIn>
          <p className="max-w-3xl text-lg text-gray-700">
            Some conversations and works that have shaped how I think about philosophy,
            technology, and institutions.
          </p>
        </FadeIn>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <FadeIn>
            <div className="border border-gray-100 p-6">
              <h3 className="mb-4 text-lg font-semibold">Podcasts</h3>
              <ul className="space-y-3 text-gray-700">
                <li>
                  Dwarkesh Podcast - Long-form conversations with scientists,
                  researchers, and founders about AI, science, and the future of
                  civilization.
                </li>
                <li>
                  Invest Like the Best - Interviews with investors, founders, and
                  thinkers about how great businesses, technologies, and institutions are
                  built.
                </li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="border border-gray-100 p-6">
              <h3 className="mb-4 text-lg font-semibold">Books</h3>
              <ul className="space-y-3 text-gray-700">
                <li>
                  Atlas Shrugged - A philosophical novel exploring ambition, innovation,
                  and the moral role of productive work.
                </li>
                <li>
                  The Story of Civilization - A sweeping history of how culture,
                  philosophy, and institutions shape civilizations.
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>
    </main>
  );
}
