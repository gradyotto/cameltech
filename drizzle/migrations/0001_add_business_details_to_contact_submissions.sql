ALTER TABLE public.contact_submissions
  ADD COLUMN business_type text,
  ADD COLUMN employee_count integer;

ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_business_type_length
    CHECK (business_type IS NULL OR char_length(business_type) BETWEEN 1 AND 100),
  ADD CONSTRAINT contact_submissions_employee_count_range
    CHECK (employee_count IS NULL OR employee_count BETWEEN 1 AND 100000);