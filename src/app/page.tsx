import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="border-border/40 bg-background/95 sticky top-0 z-50 border-b backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <span className="text-xl font-bold tracking-tight">ResumeAI</span>
          <nav className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-muted-foreground hover:text-foreground px-3 py-1.5 text-sm font-medium transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            >
              Get Started Free
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 py-24 text-center">
          <span className="bg-secondary text-secondary-foreground mb-6 inline-flex items-center rounded-full px-3 py-1 text-sm font-medium">
            AI-Powered · Free to start
          </span>
          <h1 className="text-foreground mb-6 text-5xl leading-tight font-bold tracking-tight">
            Build a resume that
            <br />
            <span className="text-primary">gets you hired</span>
          </h1>
          <p className="text-muted-foreground mx-auto mb-10 max-w-2xl text-xl">
            Create professional resumes in minutes with AI assistance. Choose from beautiful
            templates, tailor to any job, and export as PDF.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/register"
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center rounded-lg px-6 py-3 text-base font-medium transition-colors"
            >
              Create Your Resume
            </Link>
            <Link
              href="/login"
              className="border-border bg-background hover:bg-muted inline-flex items-center justify-center rounded-lg border px-6 py-3 text-base font-medium transition-colors"
            >
              Sign In
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-20">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "AI-Powered Writing",
                description:
                  "Generate professional summaries and bullet points tailored to your job title and experience.",
              },
              {
                title: "Beautiful Templates",
                description:
                  "Classic, Modern, and Minimal templates designed by professionals. Live preview as you type.",
              },
              {
                title: "PDF Export",
                description:
                  "Download a pixel-perfect PDF of your resume for just $1. No subscriptions required.",
              },
            ].map((feature) => (
              <div key={feature.title} className="bg-card rounded-2xl border p-6">
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="text-muted-foreground border-t py-8 text-center text-sm">
        © {new Date().getFullYear()} ResumeAI. Built with Next.js.
      </footer>
    </div>
  );
}
