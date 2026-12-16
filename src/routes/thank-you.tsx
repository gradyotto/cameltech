import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import logo from "@/assets/arcadia_logo_blue.png.asset.json";
import { Button } from "@/components/ui/button";

const TITLE = "Your request is in | CamelTech";
const DESCRIPTION = "Thanks, your review request is in. Grady will email you to find a time.";

export const Route = createFileRoute("/thank-you")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: ThankYou,
});

function ThankYou() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="mx-auto w-full max-w-6xl px-6 py-5">
        <Link to="/" className="inline-flex items-center gap-3 font-display text-xl font-semibold">
          <img src={logo.url} alt="" className="h-8 w-auto" />
          CamelTech
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl text-center">
          <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
          <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">Thanks, your request is in.</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Grady will email you to find a time for your free 30-minute review.</p>
          <p className="mt-4 text-muted-foreground">This is a request, so nothing is on the calendar yet. Bring one example of the task if you can.</p>
          <Button asChild size="lg" className="mt-8">
            <Link to="/"><ArrowLeft aria-hidden="true" />Back to CamelTech</Link>
          </Button>
          <img src={logo.url} alt="CamelTech mountain logo" className="mx-auto mt-14 w-full max-w-lg" />
        </div>
      </main>
      <footer className="border-t border-border px-6 py-8 text-center text-sm text-muted-foreground">CamelTech · Proudly based in Phoenix, AZ</footer>
    </div>
  );
}