import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') 
    return res.status(405).json({ error: 'Method not allowed' });

  const { name, email, date, service } = req.body;

  if (!name || !email || !date || !service) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const { data, error } = await supabase
    .from('bookings')
    .insert([{ name, email, date, service }]);

  if (error) return res.status(500).json({ error: error.message });

  res.status(200).json({ message: 'Booking saved!', booking: data });
}
