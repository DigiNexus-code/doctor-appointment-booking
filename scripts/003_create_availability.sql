-- Create availability table for managing doctor's schedule
CREATE TABLE IF NOT EXISTS public.availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0 = Sunday, 6 = Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Update availability to match actual clinic hours (6PM-10PM)
INSERT INTO public.availability (day_of_week, start_time, end_time) VALUES
(1, '18:00:00', '22:00:00'), -- Monday
(2, '18:00:00', '22:00:00'), -- Tuesday
(3, '18:00:00', '22:00:00'), -- Wednesday
(4, '18:00:00', '22:00:00'), -- Thursday
(5, '18:00:00', '22:00:00'), -- Friday
(6, '18:00:00', '22:00:00'); -- Saturday