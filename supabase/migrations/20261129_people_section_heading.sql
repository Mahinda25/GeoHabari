-- Event-specific heading for the public speakers, musicians or featured artists section.
ALTER TABLE IF EXISTS events
  ADD COLUMN IF NOT EXISTS people_section_heading TEXT,
  ADD COLUMN IF NOT EXISTS people_section_description TEXT;
