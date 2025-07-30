import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

async function testEmail() {
  console.log('🧪 Testing direct email sending...');
  
  // Create a simple transporter
  const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: 'jainloveneet@gmail.com',
      pass: 'rwnljqczrktbawiz' // Gmail App Password
    }
  });

  // Test email
  const mailOptions = {
    from: 'jainloveneet@gmail.com',
    to: 'jainloveneet@gmail.com',
    subject: '✅ Test Email from JB Industries System',
    html: `
      <h2 style="color: #2563eb;">🎉 Email Test Successful!</h2>
      <p>This email confirms that the Gmail integration is working properly.</p>
      <p><strong>Timestamp:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
      <p><strong>From:</strong> JB Industries Website</p>
      <p><strong>To:</strong> jainloveneet@gmail.com</p>
      <hr>
      <p style="color: #666;">If you received this email, the system is working correctly!</p>
    `
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully!');
    console.log('Message ID:', result.messageId);
    console.log('Response:', result.response);
    return true;
  } catch (error) {
    console.log('❌ Email failed:', error.message);
    return false;
  }
}

// Run the test
testEmail().then(success => {
  if (success) {
    console.log('🎉 Email test completed successfully! Check jainloveneet@gmail.com');
  } else {
    console.log('❌ Email test failed. Check Gmail App Password.');
  }
  process.exit(0);
});
