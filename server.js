// ============================================================
// JERRY EVENT ORGANIZERS — Backend Server
// Node.js + Express
// Features: Save bookings, Admin API, SMS simulation
// ============================================================

const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { JsonDB, Config } = require('node-json-db');

const app  = express();
const PORT = 3000;

// --- Database (JSON file, acts like a simple database) ---
const db = new JsonDB(new Config('bookings_db', true, true, '/'));

// --- Middleware ---
app.use(cors());
app.use(express.json());

// Serve the frontend files (index.html, css, js)
app.use(express.static(path.join(__dirname, '..')));

// ============================================================
// HELPER: Initialize DB if empty
// ============================================================
async function initDB() {
  try { await db.getData('/bookings'); }
  catch { await db.push('/bookings', []); }
  try { await db.getData('/contacts'); }
  catch { await db.push('/contacts', []); }
}

// ============================================================
// SMS SIMULATION
// In production: replace with Africa's Talking or Twilio SDK
// ============================================================
async function sendSMSAlert(booking) {
  const message = `📲 ጄሪ ኢቨንት: አዲስ ቦታ ማስያዝ!\n👤 ${booking.firstName} ${booking.lastName}\n📞 ${booking.phone}\n🎉 ${booking.eventType}\n📅 ${booking.eventDate}\n📍 ${booking.location}\n👥 እንግዶች: ${booking.guests}`;
  
  // Log to console (simulates SMS sending)
  console.log('\n' + '='.repeat(50));
  console.log('📱 SMS NOTIFICATION (ሲሙሌሽን):');
  console.log(message);
  console.log('📤 ወደ ጄሪ ስልክ: +251 91 234 5678');
  console.log('='.repeat(50) + '\n');

  // In production, uncomment and configure:
  // const AfricasTalking = require('africastalking');
  // const at = AfricasTalking({ apiKey: 'YOUR_KEY', username: 'YOUR_USERNAME' });
  // await at.SMS.send({ to: ['+251912345678'], message, from: 'JerryEv' });
  
  return { success: true, simulated: true, message };
}

// ============================================================
// API ROUTES
// ============================================================

// POST /api/bookings — Save a new booking
app.post('/api/bookings', async (req, res) => {
  try {
    const { firstName, lastName, phone, email, eventType, eventDate, location, guests, notes } = req.body;
    
    // Validation
    if (!firstName || !phone || !eventType || !eventDate) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }

    const booking = {
      id:          Date.now().toString(),
      firstName,
      lastName:    lastName || '',
      phone,
      email:       email || '',
      eventType,
      eventDate,
      location:    location || '',
      guests:      guests || 0,
      notes:       notes || '',
      status:      'pending',   // pending | confirmed | cancelled
      createdAt:   new Date().toISOString()
    };

    await db.push('/bookings[]', booking, true);

    // Send SMS alert to Jerry
    const smsResult = await sendSMSAlert(booking);

    res.status(201).json({
      success: true,
      message: 'Booking saved successfully',
      bookingId: booking.id,
      smsAlert: smsResult
    });

  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/contacts — Save a contact message
app.post('/api/contacts', async (req, res) => {
  try {
    const { name, phone, subject, message } = req.body;
    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Required fields missing' });
    }
    const contact = { id: Date.now().toString(), name, phone, subject: subject||'', message, createdAt: new Date().toISOString() };
    await db.push('/contacts[]', contact, true);
    res.status(201).json({ success: true, message: 'Message saved' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/bookings — Admin: get all bookings
app.get('/api/admin/bookings', async (req, res) => {
  try {
    const bookings = await db.getData('/bookings');
    // Sort newest first
    bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ success: true, bookings, total: bookings.length });
  } catch {
    res.json({ success: true, bookings: [], total: 0 });
  }
});

// PATCH /api/admin/bookings/:id/status — Update booking status
app.patch('/api/admin/bookings/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const bookings = await db.getData('/bookings');
    const idx = bookings.findIndex(b => b.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Not found' });
    bookings[idx].status = status;
    await db.push('/bookings', bookings);
    res.json({ success: true, booking: bookings[idx] });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/admin/bookings/:id
app.delete('/api/admin/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const bookings = await db.getData('/bookings');
    const filtered = bookings.filter(b => b.id !== id);
    await db.push('/bookings', filtered);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
});

// GET /api/admin/stats — Dashboard statistics
app.get('/api/admin/stats', async (req, res) => {
  try {
    let bookings = [];
    try { bookings = await db.getData('/bookings'); } catch {}
    const total    = bookings.length;
    const pending   = bookings.filter(b => b.status === 'pending').length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const cancelled = bookings.filter(b => b.status === 'cancelled').length;
    // Count by event type
    const byType = bookings.reduce((acc, b) => {
      acc[b.eventType] = (acc[b.eventType] || 0) + 1;
      return acc;
    }, {});
    res.json({ success: true, stats: { total, pending, confirmed, cancelled, byType } });
  } catch {
    res.json({ success: true, stats: { total:0, pending:0, confirmed:0, cancelled:0, byType:{} } });
  }
});

// ============================================================
// START SERVER
// ============================================================
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🎉 ጄሪ ኢቨንት ሰርቨር ተጀምሯል!`);
    console.log(`🌐 Website:  http://localhost:${PORT}`);
    console.log(`📊 Admin:    http://localhost:${PORT}/admin.html`);
    console.log(`📡 API:      http://localhost:${PORT}/api/admin/bookings`);
    console.log(`\nPress Ctrl+C to stop.\n`);
  });
});
