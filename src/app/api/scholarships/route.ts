import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    // Extract text fields
    const reqData: any = {};
    const textFields = ['firstName', 'lastName', 'email', 'phone', 'dob', 'gender', 'country', 'citizenship', 'currentUniversity', 'currentGpa'];
    for (const field of textFields) {
      reqData[field] = formData.get(field) as string || '';
    }

    // Extract passport photo
    const attachments: any[] = [];
    const pictureFile = formData.get('picture');
    if (pictureFile && typeof pictureFile !== 'string') {
      const file = pictureFile as File;
      if (file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        attachments.push({
          filename: `picture_${file.name?.replace(/\s+/g, '_') || 'photo.jpg'}`,
          content: buffer,
          field: 'picture',
        });
      }
    }

    // Email configuration
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Generate PDF
    const { generatePdf } = await import('@/lib/pdfGenerator');
    const pdfBuffer = await generatePdf(
      {
        ...reqData,
        applicantName: `${reqData.firstName} ${reqData.lastName}`,
        address: `${reqData.country}, ${reqData.citizenship}`
      },
      attachments,
      'Scholarship Application Form'
    );

    const emailHtml = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 700px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.1);">
        <div style="background: linear-gradient(135deg, #0a2240 0%, #1d3557 100%); color: white; padding: 40px 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: 1px;">Scholarship Application</h1>
          <p style="margin: 10px 0 0; opacity: 0.9; font-size: 18px; font-weight: 300;">Abbott Law College Mansehra</p>
        </div>
        
        <div style="padding: 40px; background: #ffffff;">
          <p style="font-size: 16px; color: #374151; line-height: 1.6;">
            A new scholarship application has been received from <strong>${reqData.firstName} ${reqData.lastName}</strong>. 
            A professional PDF copy of the application is attached for your review and printing.
          </p>

          <div style="margin: 35px 0; padding: 25px; background: #ebf2fa; border-radius: 8px; border-left: 5px solid #0a2240;">
            <h3 style="margin-top: 0; color: #0a2240; font-size: 20px;">Applicant Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 10px 0; color: #64748b; font-weight: 600; width: 150px;">Full Name:</td><td style="padding: 10px 0; color: #1e293b; font-weight: 700;">${reqData.firstName} ${reqData.lastName}</td></tr>
              <tr><td style="padding: 10px 0; color: #64748b; font-weight: 600;">Email:</td><td style="padding: 10px 0; color: #1e293b;">${reqData.email}</td></tr>
              <tr><td style="padding: 10px 0; color: #64748b; font-weight: 600;">University:</td><td style="padding: 10px 0; color: #1e293b;">${reqData.currentUniversity}</td></tr>
              <tr><td style="padding: 10px 0; color: #64748b; font-weight: 600;">GPA:</td><td style="padding: 10px 0; color: #0a2240; font-weight: 700;">${reqData.currentGpa}</td></tr>
            </table>
          </div>

          <div style="text-align: center; margin: 40px 0;">
            <p style="color: #64748b; margin-bottom: 20px;">Download the official application form below.</p>
            <div style="display: inline-block; padding: 15px 30px; background: #0a2240; color: #ffffff; border-radius: 30px; text-decoration: none; font-weight: 600; box-shadow: 0 4px 6px rgba(10, 34, 64, 0.2);">
              PDF Application Attached
            </div>
          </div>
        </div>
        
        <div style="background: #f1f5f9; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
          <p style="margin: 0; color: #94a3b8; font-size: 14px;">Abbott Law College • Excellence in Legal Education</p>
          <p style="margin: 5px 0 0; color: #cbd5e1; font-size: 12px;">Automated Scholarship System</p>
        </div>
      </div>
    `;

    const mailAttachments = [
      {
        filename: `Scholarship_App_${reqData.firstName}_${reqData.lastName}.pdf`,
        content: pdfBuffer,
      },
      ...attachments.map(att => ({
        filename: att.filename,
        content: att.content,
      }))
    ];

    const mailOptions = {
      from: `"ALC Scholarships" <${process.env.EMAIL_USER}>`,
      to: 'abbotlawcollagemansehra@gmail.com', // College official email
      replyTo: reqData.email,
      subject: `[Scholarship] ${reqData.firstName} ${reqData.lastName} - Application Form`,
      html: emailHtml,
      attachments: mailAttachments,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Scholarship application submitted successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('Scholarship Email Error:', error);
    return NextResponse.json({ error: 'Failed to process scholarship application' }, { status: 500 });
  }
}
