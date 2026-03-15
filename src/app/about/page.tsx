import FadeIn from "@/components/FadeIn";

export default function AboutPage() {
  return (
    <>
      <FadeIn>
        <section className="py-16">
          <h1 className="text-5xl font-semibold">About Me</h1>
          <div className="mt-8 space-y-6">
            <p className="text-base leading-relaxed">
              Boston native with Nigerian roots. I studied philosophy, which shaped how I
              think about clarity, first principles, and decision-making. Outside of work,
              you will usually find me lifting, listening to music, or deep in a
              conversation about ideas.
            </p>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="py-16">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="border border-black p-6">
              <h3 className="text-xl font-semibold">GTM Skills</h3>
              <ul className="mt-4 space-y-3 text-base leading-relaxed">
                <li>Positioning and messaging</li>
                <li>Outbound system design</li>
                <li>Pipeline review and optimization</li>
                <li>Founder-led sales support</li>
              </ul>
            </div>
            <div className="border border-black p-6">
              <h3 className="text-xl font-semibold">Technical Skills</h3>
              <ul className="mt-4 space-y-3 text-base leading-relaxed">
                <li>Automation architecture</li>
                <li>Prompt and workflow design</li>
                <li>TypeScript and Python prototyping</li>
                <li>Data and tooling integration</li>
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="py-16">
          <h2 className="text-2xl font-semibold">What I Care About</h2>
          <ul className="mt-8 list-disc space-y-4 pl-6 text-base leading-relaxed">
            <li>Clear systems over noisy tactics</li>
            <li>Execution speed with thoughtful tradeoffs</li>
            <li>Useful tools that respect human judgment</li>
            <li>Long-term trust with teams and customers</li>
          </ul>
        </section>
      </FadeIn>
    </>
  );
}
