const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/send-quote', async (req, res) => {
  const { companyName, contactPerson, email, phone, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.MAIL_USER, // your Gmail
      pass: process.env.MAIL_PASS  // app password
    }
  });

  const mailOptions = {
    from: process.env.MAIL_USER,
    to: 'msingh63908@gmail.com',
    subject: `Quote Request from ${companyName}`,
    text: `
New Enquiry from JB Industries:

Company Name: ${companyName}
Contact Person: ${contactPerson}
Email: ${email}
Phone: ${phone}

Message:
${message}

This enquiry was submitted from the JB Industries website.
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Quote email sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error sending email' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
