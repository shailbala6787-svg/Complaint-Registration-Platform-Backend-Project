require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Supabase Client
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/complaints', async (req, res) => {
    const { name, city, mobile, complaint } = req.body;

    // Basic validation
    if (!name || !complaint) {
        return res.status(400).json({ message: 'Name and complaint are required.' });
    }

    try {
        // Insert data into Supabase
        const { data, error } = await supabase
            .from('complaints')
            .insert([
                { name, city, mobile, complaint }
            ])
            .select();

        if (error) {
            throw error;
        }
        
        console.log(`New complaint registered in Supabase: ${data[0].id}`);
        
        res.status(201).json({
            message: 'Complaint registered successfully',
            id: data[0].id,
            timestamp: data[0].created_at
        });

    } catch (error) {
        console.error('Error saving to Supabase:', error.message);
        res.status(500).json({ message: 'Database error. Could not save complaint.' });
    }
});

// New Route to Fetch Complaints (to verify they exist)
app.get('/api/complaints', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('complaints')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.status(200).json(data);
    } catch (error) {
        console.error('Error fetching from Supabase:', error.message);
        res.status(500).json({ message: 'Could not fetch complaints.' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
