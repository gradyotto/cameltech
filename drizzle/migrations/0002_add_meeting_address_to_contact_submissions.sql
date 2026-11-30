ALTER TABLE public.contact_submissions
  ADD COLUMN address text;

ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_address_length
  CHECK (address IS NULL OR char_length(btrim(address)) BETWEEN 1 AND 500);