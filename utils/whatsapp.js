// utils/whatsapp.js
const twilio = require('twilio');

const method = (process.env.WHATSAPP_METHOD || 'NONE').toUpperCase();

let client = null;
let twilioEnabled = false;

if (method === 'TWILIO') {
  const sid = process.env.WHATSAPP_ACCOUNT_SID;
  const token = process.env.WHATSAPP_AUTH_TOKEN;

  if (!sid || !token) {
    console.warn('TWILIO configured as WHATSAPP_METHOD but credentials are missing. WhatsApp (Twilio) messages will be skipped.');
  } else {
    try {
      client = twilio(sid, token);
      twilioEnabled = true;
    } catch (err) {
      console.warn('Failed to initialize Twilio client:', err.message);
    }
  }
} else if (method === 'CLOUD_API') {
  // Placeholder: implement WhatsApp Cloud API initialization if required
  console.warn('WHATSAPP_METHOD=CLOUD_API selected but Cloud API integration is not implemented in this scaffold.');
} else {
  console.log('WhatsApp notifications are disabled (WHATSAPP_METHOD=' + method + ').');
}

const sendWhatsAppMessage = async (inquiry) => {
  // Build a safe message text
  const itemsList = (inquiry.items || [])
    .map(i => `• ${i.name} x${i.quantity} - $${(((i.price||0) * (i.quantity||0))).toFixed(2)}`)
    .join('\\n') || '(no items)';

  const message = `New Order from MediStore\\n\\nName: ${inquiry.name || 'N/A'}\\nPhone: ${inquiry.phone || 'N/A'}\\nAddress: ${inquiry.address || 'N/A'}\\n\\nItems:\\n${itemsList}\\n\\nTotal: $${((inquiry.totalAmount||0)).toFixed(2)}`;

  if (method === 'TWILIO' && twilioEnabled && client) {
    try {
      return await client.messages.create({
        from: `whatsapp:${process.env.WHATSAPP_FROM_NUMBER}`,
        to: `whatsapp:${process.env.OWNER_WHATSAPP_NUMBER}`,
        body: message,
      });
    } catch (err) {
      console.warn('Twilio send failed:', err.message);
      // don't rethrow — we want inquiry saving to succeed even if notifications fail
      return null;
    }
  }

  // Not configured — resolve immediately so callers can await safely
  return null;
};

module.exports = { sendWhatsAppMessage };
