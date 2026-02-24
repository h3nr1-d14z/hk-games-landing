export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          H&K Games
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
          Game Development &middot; App Development &middot; Web &amp; DevOps
        </p>
        <a
          href="#about"
          className="mt-10 inline-block rounded-full bg-accent px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-light"
        >
          Learn More
        </a>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-border bg-card px-6 py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Us
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            H&K Games is a small, nimble studio that builds games, mobile apps,
            and web platforms from the ground up. We care about clean
            architecture, smooth user experiences, and shipping fast. From
            concept to deployment, we handle game design, full-stack development,
            and cloud infrastructure so you don&apos;t have to.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-6 text-lg text-muted">
            Interested in working together? Drop us a line.
          </p>
          <a
            href="mailto:leduchieu101@gmail.com"
            className="mt-8 inline-block rounded-full border border-border px-8 py-3 text-sm font-medium transition-colors hover:bg-card"
          >
            leduchieu101@gmail.com
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted">
        &copy; {new Date().getFullYear()} H&K Games. All rights reserved.
      </footer>
    </div>
  );
}
