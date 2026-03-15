export default function NewsletterEmbed() {
  return (
    <section className="border border-black p-8">
      <h2 className="text-2xl font-semibold">Newsletter</h2>
      <p className="mt-4 text-base leading-relaxed">
        Newsletter provider embed goes here.
      </p>
      <button
        type="button"
        className="mt-6 border border-accent px-5 py-2 text-accent transition-colors duration-200 hover:bg-accent hover:text-white"
      >
        Subscribe
      </button>
      {/* Substack/Beehiiv embed script placeholder */}
      {/* <script async src="https://example.com/embed.js"></script> */}
    </section>
  );
}
