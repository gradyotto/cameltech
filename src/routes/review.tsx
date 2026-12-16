import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/arcadia_logo_blue.png.asset.json";
import { ReviewForm } from "@/components/review-form";
import { DEMO_KEYS, type DemoKey } from "@/lib/contact-schema";

const TITLE = "Request a Free Workflow Review | CamelTech";
const DESCRIPTION = "Tell Grady which task you’d like to stop doing by hand. A free 30-minute review for Phoenix-area businesses, in person or by video.";

export const Route = createFileRoute("/review")({
  staticData: { sitemap: true },
  // Only a fixed example name is accepted from the link; never personal details.
  validateSearch: (search: Record<string, unknown>): { task?: DemoKey } => {
    const task = DEMO_KEYS.find((key) => key === search["task"]);
    return task ? { task } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cameltech.ai/review" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://cameltech.ai/review" }],
  }),
  component: Review,
});

function Review() {
  const { task } = Route.useSearch();
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto w-full max-w-6xl px-6 py-5">
        <Link to="/" className="inline-flex items-center gap-3 font-display text-xl font-semibold">
          <img src={logo.url} alt="" className="h-8 w-auto" />
          CamelTech
        </Link>
      </header>
      <main className="flex-1 px-6 pb-20 pt-6 sm:pt-12">
        <div className="mx-auto w-full max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Free 30-minute review with Grady</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-5xl">Which task would you like to stop doing by hand?</h1>
          <p className="mt-5 text-lg text-muted-foreground">
            In 30 minutes, we’ll walk through one task, estimate the time it takes and identify the first step worth changing. If a project makes sense, we’ll discuss scope and pricing separately.
          </p>
          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <ReviewForm key={task ?? "none"} example={task ?? null} />
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            In person across the Phoenix Valley, or by video anywhere else.
          </p>
        </div>
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">CamelTech · Proudly based in Phoenix, AZ</footer>
    </div>
  );
}
