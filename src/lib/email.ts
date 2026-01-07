import { Resend } from 'resend'
import { PRODUCTS, ProductId } from './stripe'

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null

interface SendPurchaseEmailParams {
  to: string
  productId: ProductId
  downloadUrl: string
}

export async function sendPurchaseEmail({ to, productId, downloadUrl }: SendPurchaseEmailParams) {
  if (!resend) {
    console.log('Resend not configured, skipping email')
    console.log(`Would send email to ${to} for product ${productId}`)
    console.log(`Download URL: ${downloadUrl}`)
    return { success: true, skipped: true }
  }

  const product = PRODUCTS[productId]

  try {
    const { data, error } = await resend.emails.send({
      from: 'LaunchFast <noreply@launchfast.dev>',
      to: [to],
      subject: `Your ${product.name} is ready to download!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #0ea5e9; margin: 0;">LaunchFast</h1>
            </div>

            <div style="background: linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%); color: white; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
              <h2 style="margin: 0 0 10px 0;">Thank you for your purchase!</h2>
              <p style="margin: 0; opacity: 0.9;">You now have access to ${product.name}</p>
            </div>

            <p>Hi there,</p>

            <p>Your purchase of <strong>${product.name}</strong> ($${product.price}) is complete. You can download your files using the button below:</p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${downloadUrl}" style="display: inline-block; background-color: #0ea5e9; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600;">Download Your Files</a>
            </div>

            <p><strong>What's included:</strong></p>
            <ul style="padding-left: 20px;">
              ${product.features.slice(0, 6).map(f => `<li>${f}</li>`).join('')}
              ${product.features.length > 6 ? `<li>...and ${product.features.length - 6} more features</li>` : ''}
            </ul>

            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 30px 0;">
              <p style="margin: 0 0 10px 0;"><strong>Need help getting started?</strong></p>
              <p style="margin: 0;">Check out the README.md file in your download for setup instructions, or reply to this email if you have any questions.</p>
            </div>

            <p>Happy building!</p>
            <p>The LaunchFast Team</p>

            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">

            <p style="color: #6b7280; font-size: 12px; text-align: center;">
              This download link will expire in 7 days. If you need a new link, just reply to this email.
            </p>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error('Failed to send email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error }
  }
}
