import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      subject, 
      message, 
      formType, 
      selectedServices, 
      timeline, 
      estimatedBudget,
      projectName,
      projectCategory 
    } = body;

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Prepare email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to your email
      subject: `New Contact Form Submission - ${formType || 'General'}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Form Type:</strong> ${formType || 'General'}</p>
        ${projectName ? `<p><strong>Project Name:</strong> ${projectName}</p>` : ''}
        ${projectCategory ? `<p><strong>Project Category:</strong> ${projectCategory}</p>` : ''}
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
        ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ''}
        ${selectedServices ? `
          <p><strong>Selected Services:</strong></p>
          <ul>
            ${selectedServices.map((service: string) => `<li>${service}</li>`).join('')}
          </ul>
        ` : ''}
        ${timeline ? `<p><strong>Timeline:</strong> ${timeline}</p>` : ''}
        ${estimatedBudget ? `<p><strong>Estimated Budget:</strong> ₹${estimatedBudget.toLocaleString()}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
} 