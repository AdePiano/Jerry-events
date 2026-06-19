// =============================================
// SMS MODULE — Africa's Talking
// Sends SMS to Jerry when a booking arrives
// =============================================
require('dotenv').config();

// Only initialize if real credentials are set
const isConfigured = process.env.AT_API_KEY && process.env.AT_API_KEY !== 'your_api_key_here';

let smsClient = null;

if (isConfigured) {
  const AfricasTalking = require('africastalking');
  const AT = AfricasTalking({
    apiKey:   process.env.AT_API_KEY,
    username: process.env.AT_USERNAME,
  });
  smsClient = AT.SMS;
  console.log('✅ SMS service ready (Africa\'s Talking)');
} else {
  console.log('⚠️  SMS service: running in demo mode (set AT_API_KEY in .env to enable real SMS)');
}

/**
 * Send SMS alert to Jerry about a new booking
 * @param {Object} booking - The booking data
 */
async function sendBookingAlert(booking) {
  const message =
    `🎊 ጄሪ ኢቨንት - አዲስ ቦታ ማስያዝ!\n` +
    `👤 ስም: ${booking.firstName} ${booking.lastName}\n` +
    `📞 ስልክ: ${booking.phone}\n` +
    `🎉 ፕሮግራም: ${booking.eventType}\n` +
    `📅 ቀን: ${booking.eventDate}\n` +
    `📍 ቦታ: ${booking.location}\n` +
    `👥 እንግዶች: ${booking.guestCount || 'N/A'}\n` +
    `--\nJerry Event Organizers`;

  if (!isConfigured) {
    // In demo mode — just print to console
    console.log('\n📱 [DEMO SMS] Would send to Jerry:');
    console.log(message);
    console.log('--- (Set AT_API_KEY in .env for real SMS) ---\n');
    return { success: true, demo: true };
  }

  try {
    const result = await smsClient.send({
      to:      [process.env.JERRY_PHONE],
      message: message,
      from:    process.env.AT_SENDER_ID,
    });
    console.log('📱 SMS sent to Jerry:', result);
    return { success: true, result };
  } catch (error) {
    console.error('❌ SMS error:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Send SMS alert to Jerry about a new contact message
 */
async function sendContactAlert(contact) {
  const message =
    `📬 ጄሪ ኢቨንት - አዲስ መልዕክት!\n` +
    `👤 ${contact.name}\n` +
    `📞 ${contact.phone}\n` +
    `📝 ${contact.subject || 'N/A'}\n` +
    `💬 ${contact.message.substring(0, 80)}...`;

  if (!isConfigured) {
    console.log('\n📱 [DEMO SMS] Contact alert:');
    console.log(message);
    return { success: true, demo: true };
  }

  try {
    const result = await smsClient.send({
      to:      [process.env.JERRY_PHONE],
      message: message,
      from:    process.env.AT_SENDER_ID,
    });
    return { success: true, result };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

module.exports = { sendBookingAlert, sendContactAlert };
