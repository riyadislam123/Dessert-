// server.js - Demo Upwork Job Dashboard (no API)
// Run: npm install && node server.js
import express from 'express';
import path from 'path';
const __dirname = path.resolve();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

// Demo orders data (fake)
const demoOrders = [
  { id: 'JOB-1001', title: 'Website Landing Page', client: 'Amin Corp', amount: '৳12,000', status: 'active', start_date: '2025-09-01', end_date: '' },
  { id: 'JOB-1002', title: 'Shopify Setup', client: 'Ria Traders', amount: '৳8,500', status: 'completed', start_date: '2025-06-15', end_date: '2025-07-05' },
  { id: 'JOB-1003', title: 'SEO Optimization', client: 'TechPoint', amount: '৳5,000', status: 'pending', start_date: '2025-10-10', end_date: '' },
  { id: 'JOB-1004', title: 'Mobile App UI', client: 'Bright Apps', amount: '৳20,000', status: 'active', start_date: '2025-10-01', end_date: '' }
];

// API endpoint to get demo orders
app.get('/api/orders', (req, res) => {
  res.json({ items: demoOrders });
});

// Fallback to serve index
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

app.listen(PORT, () => {
  console.log(`Demo server running at http://localhost:${PORT}`);
});
