<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Logo: blue recolor of uploaded mountain PNG served as a Lovable asset (src/assets/*.asset.json); favicon is public/favicon.png. Why: keep binaries out of repo.
- Contact submissions use a public POST server function with shared Zod validation and server-only inserts into an RLS-locked table; this accepts leads without exposing them to visitors.
- Contact form emails are sent after the insert from src/lib/contact-email.server.ts; send failures are logged, never fail the submission, so leads are always kept.
- Sitemap is router-derived (src/lib/sitemap.ts); every route must set staticData.sitemap so new pages make an explicit indexing decision.
- Successful contact submissions navigate to a dedicated confirmation route that is noindex and excluded from the sitemap; this gives conversion tracking a distinct URL without indexing a receipt page.
- PostHog loads dynamically after hydration via src/lib/posthog.ts; use memory-only persistence, no profiles/autocapture/replays, honor privacy signals, and strip URL queries to keep inquiries private.
- Inquiry conversion events fire in the existing submit handler after a successful save, not on the thank-you page; direct visits and refreshes must not count as leads.
- Third-party product logos use original-color SVG assets with reserved dimensions and accessible product names; keep CamelTech’s own favicon unchanged to avoid confusing site identity.
- Review requests and the earlier long form share one public server function (src/lib/contact.functions.ts) writing to contact_submissions; intake details are nullable so old payloads and old rows stay valid.
- Each review or plan request carries a browser-generated requestId stored under a unique constraint; retries and double taps reuse it so one person is saved and counted once.
- Email delivery results are recorded on the saved row (notification_status, confirmation_status, delivery_status) after sending; this allows a re-send without creating a second lead.
- Plan (worksheet) requests live in resource_requests with their own server function (src/lib/plan.functions.ts, plan.server.ts); they never send inquiry alerts or fire the inquiry conversion.
- Calculator math, limits and plan copy live in src/lib/workflow-plan.ts and are recalculated on the server from bounded inputs; browser totals are never trusted.
- Analytics events are a typed list in src/lib/posthog.ts with allowlisted fixed-label properties only; add new events there, never ad hoc, to keep personal data out.
- Lead source comes only from known ?src= codes in src/lib/lead-source.ts, held in memory for the visit; anything else is stored as "unknown".
- Homepage example selection is shared React state in src/routes/index.tsx; links call it directly instead of simulating tab clicks.
- /review accepts only a fixed example key in its search; never put personal details in links.
