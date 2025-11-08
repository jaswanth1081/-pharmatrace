const nodemailer = require('nodemailer');
require('dotenv').config();

class NotificationService {
  constructor() {
    this.transporter = null;
    this.init();
  }

  init() {
    // For demo, using console logging
    // In production, configure SMTP
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
    }
  }

  async sendAlert(batchId, alertType, message, severity) {
    const alertMessage = `
⚠️ PHARMATRACE ALERT

Batch ID: ${batchId}
Type: ${alertType}
Severity: ${severity}
Message: ${message}
Timestamp: ${new Date().toISOString()}

Please take immediate action!
    `.trim();

    // Console notification (always works)
    console.log('\n' + '='.repeat(60));
    console.log(alertMessage);
    console.log('='.repeat(60) + '\n');

    // Email notification (if configured)
    if (this.transporter && process.env.ALERT_EMAIL) {
      try {
        await this.transporter.sendMail({
          from: process.env.SMTP_USER,
          to: process.env.ALERT_EMAIL,
          subject: `⚠️ PharmaTrace Alert: ${alertType} - Batch ${batchId}`,
          text: alertMessage,
          html: `
            <h2>⚠️ PharmaTrace Alert</h2>
            <p><strong>Batch ID:</strong> ${batchId}</p>
            <p><strong>Type:</strong> ${alertType}</p>
            <p><strong>Severity:</strong> ${severity}</p>
            <p><strong>Message:</strong> ${message}</p>
            <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          `
        });
        console.log('✅ Alert email sent');
      } catch (error) {
        console.error('❌ Failed to send alert email:', error.message);
      }
    }
  }
}

module.exports = new NotificationService();

