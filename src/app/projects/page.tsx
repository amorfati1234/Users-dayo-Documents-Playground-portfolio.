import Link from "next/link";
import FadeIn from "@/components/FadeIn";

const projects = [
  {
    title: "AI Outreach Assistant (coming soon)",
    description:
      "Lightweight workflow that generates personalized outbound emails using public signals and GTM hypotheses.",
    points: [
      "Pulls relevant public context to tailor messaging",
      "Maps signals to clear GTM hypotheses",
      "Outputs concise drafts for fast iteration",
    ],
    stack: "AI Tools, Automation, GTM",
    href: "https://github.com/dayolukan/ai-outreach-assistant",
  },
  {
    title: "Startup Deep Research Briefs (coming soon)",
    description:
      "Structured research memos on market positioning, founders, competitors, and GTM.",
    points: [
      "Organizes findings into decision-ready briefs",
      "Compares founders, competitors, and narratives",
      "Highlights practical GTM implications",
    ],
    stack: "Market Research, GTM, Writing Systems",
    href: "https://github.com/dayolukan/startup-research-memos",
  },
  {
    title: "Operator OS (coming soon)",
    description:
      "Personal execution system with weekly review, pipeline tracker, founder CRM, and learning roadmap.",
    points: [
      "Connects strategy to weekly execution loops",
      "Tracks relationships, priorities, and follow-through",
      "Combines operating rigor with ongoing learning",
    ],
    stack: "Notion, Spreadsheets, Workflow Design",
    href: "https://github.com/dayolukan/operator-os",
  },
];

export default function ProjectsPage() {
  return (
    <section className="py-16">
      <FadeIn>
        <h1 className="text-5xl font-semibold">Projects</h1>
      </FadeIn>
      <div className="mt-10 space-y-8">
        {projects.map((project) => (
          <FadeIn key={project.title}>
            <article className="border border-black bg-white p-8">
              <h2 className="text-2xl font-semibold">{project.title}</h2>
              <p className="mt-4 text-base leading-relaxed">{project.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-4 text-base leading-relaxed">
                <span className="font-semibold">Tech:</span> {project.stack}
              </p>
              <Link
                href={project.href}
                className="mt-4 inline-block transition-colors duration-200 hover:text-accent"
              >
                GitHub
              </Link>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
