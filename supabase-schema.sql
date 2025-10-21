-- Create events table
CREATE TABLE IF NOT EXISTS events (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_name TEXT NOT NULL,
    event_type TEXT NOT NULL,
    venue TEXT NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    custom_message TEXT,
    theme TEXT NOT NULL DEFAULT 'traditional',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Create qr_codes table
CREATE TABLE IF NOT EXISTS qr_codes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    unique_id TEXT UNIQUE NOT NULL,
    check_in_url TEXT NOT NULL,
    is_used BOOLEAN DEFAULT FALSE,
    guest_number INTEGER NOT NULL,
    scanned_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_qr_codes_event_id ON qr_codes(event_id);
CREATE INDEX IF NOT EXISTS idx_qr_codes_unique_id ON qr_codes(unique_id);
CREATE INDEX IF NOT EXISTS idx_qr_codes_is_used ON qr_codes(is_used);
-- Enable Row Level Security (RLS)
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE qr_codes ENABLE ROW LEVEL SECURITY;
-- Create policies (adjust based on your auth requirements)
CREATE POLICY "Allow all operations on events" ON events FOR ALL USING (true);
CREATE POLICY "Allow all operations on qr_codes" ON qr_codes FOR ALL USING (true);