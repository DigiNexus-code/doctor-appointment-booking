-- Create services table for medical services offered
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration INTEGER NOT NULL DEFAULT 30, -- duration in minutes
  price DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert services that match your frontend
INSERT INTO public.services (name, description, duration, price) VALUES
('Pediatric Care', 'Comprehensive healthcare for infants, children, and adolescents', 30, 1500.00),
('Family Medicine', 'Complete family healthcare services for all ages', 30, 1200.00),
('General Consultation', 'Thorough medical examinations and health assessments', 25, 1000.00),
('Fever & Infection Treatment', 'Expert diagnosis and treatment of fever and infections', 20, 1200.00),
('Preventive Care', 'Vaccinations, health screenings, and preventive medicine', 20, 800.00),
('Chronic Disease Management', 'Ongoing care and management of chronic conditions', 35, 1800.00);
-- Enable RLS (Row Level Security)
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access to services
CREATE POLICY "services_select_public" ON public.services
  FOR SELECT USING (true);
