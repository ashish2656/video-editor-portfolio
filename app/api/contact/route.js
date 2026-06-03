export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    // Validate inputs
    if (!name || !email || !message) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate API key is present
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set');
      return Response.json(
        { error: 'Email service not configured' },
        { status: 500 }
      );
    }

    console.log('API Key available:', !!process.env.RESEND_API_KEY);
    console.log('Attempting to send email to: ajyadodiya2003@gmail.com');

    // Use fetch directly with Resend API
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev',
        to: 'ajyadodiya2003@gmail.com',
        reply_to: email,
        subject: `New Project Inquiry from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <h2 style="color: #dc2626;">New Contact Form Submission</h2>
            <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Project Details:</strong></p>
              <p style="white-space: pre-wrap; background-color: white; padding: 15px; border-left: 4px solid #dc2626;">
                ${message}
              </p>
            </div>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">
              Reply directly to this email or contact them at ${email}
            </p>
          </div>
        `,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Resend API error:', data);
      return Response.json(
        { error: 'Failed to send email', details: data },
        { status: 500 }
      );
    }

    console.log('Email sent successfully:', data);
    return Response.json(
      { success: true, message: 'Email sent successfully', id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}
