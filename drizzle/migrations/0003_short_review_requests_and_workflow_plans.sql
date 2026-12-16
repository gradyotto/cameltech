ALTER TABLE public.contact_submissions
  ALTER COLUMN business_name DROP NOT NULL,
  ALTER COLUMN meeting_type DROP NOT NULL,
  ADD COLUMN request_id uuid UNIQUE,
  ADD COLUMN example text CHECK (example IS NULL OR example IN ('inquiries','invoices','reports','scheduling')),
  ADD COLUMN source text NOT NULL DEFAULT 'unknown' CHECK (source IN ('linkedin','referral','google_business','google_ads','email','unknown')),
  ADD COLUMN notification_status text CHECK (notification_status IS NULL OR notification_status IN ('pending','sent','failed','suppressed')),
  ADD COLUMN confirmation_status text CHECK (confirmation_status IS NULL OR confirmation_status IN ('pending','sent','failed','suppressed')),
  ADD COLUMN booked boolean NOT NULL DEFAULT false,
  ADD COLUMN attended boolean NOT NULL DEFAULT false,
  ADD COLUMN qualified boolean NOT NULL DEFAULT false,
  ADD COLUMN proposal boolean NOT NULL DEFAULT false,
  ADD COLUMN won boolean NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS contact_submissions_email_created_at_idx ON public.contact_submissions (email, created_at);

CREATE TABLE public.resource_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  request_id uuid UNIQUE,
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  task text NOT NULL CHECK (task IN ('inquiries','invoices','reports','scheduling','other')),
  people integer NOT NULL CHECK (people BETWEEN 1 AND 50),
  hours_per_week numeric(4,1) NOT NULL CHECK (hours_per_week BETWEEN 0 AND 40),
  hourly_cost integer NOT NULL CHECK (hourly_cost BETWEEN 1 AND 200),
  automated_percent integer NOT NULL CHECK (automated_percent BETWEEN 0 AND 100),
  annual_hours numeric NOT NULL CHECK (annual_hours >= 0),
  marketing_opt_in boolean NOT NULL DEFAULT false,
  marketing_consent_at timestamptz,
  marketing_consent_text text,
  delivery_status text NOT NULL DEFAULT 'pending' CHECK (delivery_status IN ('pending','sent','failed','suppressed')),
  source text NOT NULL DEFAULT 'unknown' CHECK (source IN ('linkedin','referral','google_business','google_ads','email','unknown'))
);
CREATE INDEX resource_requests_email_created_at_idx ON public.resource_requests (email, created_at);
GRANT ALL ON public.resource_requests TO service_role;
ALTER TABLE public.resource_requests ENABLE ROW LEVEL SECURITY;

CREATE VIEW public.lead_scorecard_weekly WITH (security_invoker = true) AS
SELECT
  date_trunc('week', created_at)::date AS week_starting,
  count(DISTINCT lower(email)) AS review_requests,
  count(DISTINCT lower(email)) FILTER (WHERE booked) AS booked,
  count(DISTINCT lower(email)) FILTER (WHERE attended) AS attended,
  count(DISTINCT lower(email)) FILTER (WHERE qualified) AS qualified,
  count(DISTINCT lower(email)) FILTER (WHERE proposal) AS proposals,
  count(DISTINCT lower(email)) FILTER (WHERE won) AS won,
  round((count(DISTINCT lower(email)) FILTER (WHERE qualified))::numeric
    / nullif(count(DISTINCT lower(email)) FILTER (WHERE attended), 0), 2) AS qualified_per_attended,
  round((count(DISTINCT lower(email)) FILTER (WHERE won))::numeric
    / nullif(count(DISTINCT lower(email)) FILTER (WHERE qualified), 0), 2) AS won_per_qualified
FROM public.contact_submissions
GROUP BY 1;
REVOKE ALL ON public.lead_scorecard_weekly FROM anon, authenticated;
GRANT SELECT ON public.lead_scorecard_weekly TO service_role;