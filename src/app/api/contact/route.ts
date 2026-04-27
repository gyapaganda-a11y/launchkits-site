/**
 * LaunchKits Site Framework
 * https://launchkits.dev
 * MIT License
 */

import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 })
    }

    // Send via Resend if configured
    const resendKey = process.env.RESEND_API_KEY
    const recipientEmail = process.env.CONTACT_EMAIL || process.env.NEXT_PUBLIC_BUSINESS_EMAIL

    if (resendKey && recipientEmail) {
      const { Resend } = await import('resend')
      const resend = new Resend(resendKey)
      await resend.emails.send({
        from: `${name} <noreply@${process.env.NEXT_PUBLIC_DOMAIN || 'launchkits.dev'}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `New contact form submission from ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;">
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
            <p><strong>Message:</strong></p>
            <div style="background:#f9fafb;padding:16px;border-radius:8px;margin-top:8px;">
              <p>${message.replace(/\n/g, '<br>')}</p>
            </div>
            <hr style="margin-top:24px;border:none;border-top:1px solid #e5e7eb;" />
            <p style="font-size:11px;color:#9ca3af;">Sent via LaunchKits | launchkits.dev</p>
          </div>
        `,
      })
    }

    return NextResponse.json(
      { success: true },
      { headers: { 'X-Powered-By': 'LaunchKits' } }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
