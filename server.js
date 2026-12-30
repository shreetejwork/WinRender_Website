import 'dotenv/config'
import express from 'express'
import nodemailer from 'nodemailer'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const recipient = 'sales@winrendersystems.com'
const currentDir = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(currentDir, 'dist')

app.use(express.json({ limit: '1mb' }))

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])

let transporter

const getTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM) {
    const error = new Error('Contact email is temporarily unavailable.')
    error.status = 503
    throw error
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  }
  return transporter
}

app.post('/api/contact', async (req, res) => {
  const enquiry = req.body
  const name = String(enquiry.user_name || '').trim()
  const company = String(enquiry.company || '').trim()
  const email = String(enquiry.user_email || '').trim()
  const phone = String(enquiry.user_phone || '').trim()
  const subject = String(enquiry.subject || '').trim()
  const message = String(enquiry.message || '').trim()

  if (!name || name.length > 120 || !company || company.length > 120 ||
      !phone || phone.length > 30 || !email || email.length > 254 ||
      !subject || subject.length > 120 || message.length < 10 || message.length > 5000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      error: { status: 400, message: 'Please check your enquiry details and try again.' },
    })
  }

  try {
    const mailer = getTransporter()
    await mailer.sendMail({
      from: process.env.EMAIL_FROM,
      to: recipient,
      replyTo: { name, address: email },
      subject: `Website enquiry: ${subject}`,
      text: [
        'A new enquiry was submitted through the WinRender website.',
        '',
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Product: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
      html: `<h2>New WinRender website enquiry</h2>
        <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;text-align:left">
          <tr><th>Name</th><td>${escapeHtml(name)}</td></tr>
          <tr><th>Company</th><td>${escapeHtml(company)}</td></tr>
          <tr><th>Email</th><td>${escapeHtml(email)}</td></tr>
          <tr><th>Phone</th><td>${escapeHtml(phone || 'Not provided')}</td></tr>
          <tr><th>Product</th><td>${escapeHtml(subject)}</td></tr>
        </table>
        <h3>Message</h3>
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    return res.status(200).json({ success: true, message: 'Your message has been sent successfully.' })
  } catch (error) {
    console.error('Failed to deliver contact enquiry:', error)
    const authenticationFailed = error?.code === 'EAUTH' || error?.responseCode === 535
    const status = error.status === 503 || authenticationFailed ? 503 : 502
    return res.status(status).json({
      error: {
        status,
        message: authenticationFailed
          ? 'The contact email account could not authenticate. Please verify the SMTP mailbox username and password.'
          : status === 503
          ? 'Contact email is temporarily unavailable. Please contact us directly.'
          : 'Unable to send your message right now. Please try again shortly.',
      },
    })
  }
})

app.use(express.static(distDir))
app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(distDir, 'index.html')))

const port = Number(process.env.PORT || 3000)
app.listen(port, '0.0.0.0', () => console.log(`WinRender server running on port ${port}`))
