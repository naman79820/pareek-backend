const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOrderEmail = async (inquiry) => {
  const itemsHTML = (inquiry.items || []).map(i => `
    <tr>
      <td>${i.name}</td>
      <td>${i.quantity}</td>
      <td>$${(i.price||0).toFixed(2)}</td>
      <td>$${((i.price||0) * (i.quantity||0)).toFixed(2)}</td>
    </tr>
  `).join('');

  const html = `
    <h2>New Inquiry / Order</h2>
    <p><strong>Name:</strong> ${inquiry.name}</p>
    <p><strong>Phone:</strong> ${inquiry.phone}</p>
    <p><strong>Address:</strong> ${inquiry.address}</p>
    ${inquiry.message ? `<p><strong>Message:</strong> ${inquiry.message}</p>` : ''}
    <h3>Items</h3>
    <table border="1" style="border-collapse: collapse; width: 100%;">${itemsHTML}</table>
    <h3>Total: $${(inquiry.totalAmount||0).toFixed(2)}</h3>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.OWNER_EMAIL,
    subject: `New Inquiry from ${inquiry.name || 'Customer'}`,
    html
  });
};

module.exports = { sendOrderEmail };
