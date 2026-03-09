import { Resend } from 'resend'

export type SendEmailOptions = {
  to: string
  subject: string
  html: string
  from?: string
}

export type SendEmailResult = {
  success: boolean
  messageId?: string
  error?: string
}

/**
 * Send an email using Resend, with console fallback when API key is not configured
 */
export async function sendEmail(options: SendEmailOptions): Promise<SendEmailResult> {
  const { to, subject, html, from } = options

  const fromAddress = from || process.env.RESEND_FROM_EMAIL || 'orders@bekysflowerboutique.com'

  // Check if Resend API key is configured
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    // No API key - log to console instead
    console.log('\n' + '═'.repeat(60))
    console.log('📧 EMAIL (Console Mode - RESEND_API_KEY not configured)')
    console.log('═'.repeat(60))
    console.log(`From: ${fromAddress}`)
    console.log(`To: ${to}`)
    console.log(`Subject: ${subject}`)
    console.log('─'.repeat(60))
    console.log('HTML Content Preview:')
    console.log('─'.repeat(60))
    // Extract text content from HTML for console preview
    const textPreview = html
      .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 500)
    console.log(textPreview + (textPreview.length >= 500 ? '...' : ''))
    console.log('═'.repeat(60) + '\n')

    return {
      success: true,
      messageId: `console_${Date.now()}`,
    }
  }

  // Use Resend to send the email
  try {
    const resend = new Resend(apiKey)

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [to],
      subject,
      html,
    })

    if (error) {
      console.error('[Email] Resend error:', error)
      return {
        success: false,
        error: error.message,
      }
    }

    console.log('[Email] Sent successfully:', data?.id)
    return {
      success: true,
      messageId: data?.id,
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error sending email'
    console.error('[Email] Error:', message)
    return {
      success: false,
      error: message,
    }
  }
}
