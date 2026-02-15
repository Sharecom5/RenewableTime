const nodemailer = require('nodemailer');
require('dotenv').config();

// Create reusable transporter
let transporter = null;

const getTransporter = () => {
    if (transporter) return transporter;

    const emailService = process.env.EMAIL_SERVICE || 'hostinger';

    if (emailService === 'hostinger') {
        transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST || 'smtp.hostinger.com',
            port: parseInt(process.env.EMAIL_PORT) || 465,
            secure: process.env.EMAIL_SECURE !== 'false',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    } else if (emailService === 'gmail') {
        transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });
    } else if (emailService === 'sendgrid') {
        transporter = nodemailer.createTransport({
            host: 'smtp.sendgrid.net',
            port: 587,
            auth: {
                user: 'apikey',
                pass: process.env.SENDGRID_API_KEY
            }
        });
    } else {
        console.warn('⚠️ No valid email service configured. Emails will not be sent.');
        return null;
    }

    return transporter;
};

/**
 * Send notification to admin when contact form is submitted
 */
exports.sendAdminNotification = async (contactData) => {
    const transport = getTransporter();
    if (!transport) {
        console.log('📧 Email service not configured. Skipping admin notification.');
        return { success: false, message: 'Email service not configured' };
    }

    const { name, email, subject, message, date } = contactData;
    const adminEmail = process.env.ADMIN_EMAIL || 'contact@thebharatmirror.com';

    const mailOptions = {
        from: `"The Bharat Mirror" <${process.env.EMAIL_USER}>`,
        to: adminEmail,
        subject: `New Contact Form Submission - ${subject}`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #DC2626; border-bottom: 3px solid #DC2626; padding-bottom: 10px;">
                    New Contact Form Submission
                </h2>
                
                <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
                    <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p style="margin: 10px 0;"><strong>Subject:</strong> ${subject}</p>
                </div>
                
                <div style="background-color: #ffffff; padding: 20px; border-left: 4px solid #DC2626; margin: 20px 0;">
                    <h3 style="margin-top: 0; color: #374151;">Message:</h3>
                    <p style="color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                </div>
                
                <p style="color: #6b7280; font-size: 12px; margin-top: 30px;">
                    Received: ${new Date(date).toLocaleString()}
                </p>
            </div>
        `
    };

    try {
        await transport.sendMail(mailOptions);
        console.log('✅ Admin notification email sent successfully');
        return { success: true, message: 'Admin notified' };
    } catch (error) {
        console.error('❌ Error sending admin notification:', error);
        return { success: false, message: error.message };
    }
};

/**
 * Send auto-reply confirmation to user who submitted the form
 */
exports.sendUserConfirmation = async (contactData) => {
    const transport = getTransporter();
    if (!transport) {
        console.log('📧 Email service not configured. Skipping user confirmation.');
        return { success: false, message: 'Email service not configured' };
    }

    const { name, email, subject } = contactData;

    const mailOptions = {
        from: `"The Bharat Mirror" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Thank you for contacting The Bharat Mirror',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #000000; color: #ffffff; padding: 30px; text-align: center;">
                    <h1 style="margin: 0; font-size: 28px;">The Bharat Mirror</h1>
                </div>
                
                <div style="padding: 40px 30px;">
                    <h2 style="color: #DC2626; margin-top: 0;">Thank You for Reaching Out</h2>
                    
                    <p style="color: #374151; line-height: 1.8; font-size: 16px;">
                        Dear ${name},
                    </p>
                    
                    <p style="color: #374151; line-height: 1.8; font-size: 16px;">
                        Thank you for contacting <strong>The Bharat Mirror</strong>. We have received your message and our editorial team will review it shortly.
                    </p>
                    
                    <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 25px 0;">
                        <p style="margin: 0; color: #6b7280; font-size: 14px;"><strong>Your inquiry:</strong></p>
                        <p style="margin: 10px 0 0 0; color: #374151; font-size: 16px;">${subject}</p>
                    </div>
                    
                    <p style="color: #374151; line-height: 1.8; font-size: 16px;">
                        We aim to respond to all inquiries within <strong>24-48 hours</strong>.
                    </p>
                    
                    <div style="margin-top: 40px; padding-top: 30px; border-top: 1px solid #e5e7eb;">
                        <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">Best regards,</p>
                        <p style="color: #374151; font-size: 16px; font-weight: bold; margin: 5px 0;">The Bharat Mirror Editorial Team</p>
                        <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                            <a href="mailto:contact@thebharatmirror.com" style="color: #DC2626; text-decoration: none;">contact@thebharatmirror.com</a>
                        </p>
                        <p style="color: #6b7280; font-size: 14px; margin: 5px 0;">
                            <a href="https://thebharatmirror.com" style="color: #DC2626; text-decoration: none;">https://thebharatmirror.com</a>
                        </p>
                    </div>
                </div>
                
                <div style="background-color: #f9fafb; padding: 20px; text-align: center;">
                    <p style="color: #6b7280; font-size: 12px; margin: 0;">
                        This is an automated confirmation email. Please do not reply to this message.
                    </p>
                </div>
            </div>
        `
    };

    try {
        await transport.sendMail(mailOptions);
        console.log('✅ User confirmation email sent successfully');
        return { success: true, message: 'User confirmation sent' };
    } catch (error) {
        console.error('❌ Error sending user confirmation:', error);
        return { success: false, message: error.message };
    }
};
