import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Extract data
    const data: any = {};
    formData.forEach((value, key) => {
      if (!(value instanceof File)) {
        data[key] = value;
      }
    });

    // Extract files
    const attachments: any[] = [];
    const fileFields = ['picture', 'cnicCopy', 'matricDmc', 'interDmc', 'latResult'];

    for (const field of fileFields) {
      const values = formData.getAll(field);
      for (const value of values) {
        if (value && typeof value !== 'string') {
          const file = value as File;
          if (file.size > 0) {
            const buffer = Buffer.from(await file.arrayBuffer());
            // Use a combination of field name and original name to ensure uniqueness
            const safeName = file.name ? file.name.replace(/\s+/g, '_') : `${field}.jpg`;
            attachments.push({
              filename: `${field}_${safeName}`,
              content: buffer,
              field: field,
            });
          }
        }
      }
    }

    // Generate PDF
    const { generatePdf } = await import('@/lib/pdfGenerator');
    const pdfBuffer = await generatePdf(data, attachments, 'Admission Application Form');

    // Email configuration
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    const emailHtml = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 700px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.15);">
        <div style="background: linear-gradient(135deg, #0a2240 0%, #102e54 100%); color: white; padding: 40px 20px; text-align: center; border-bottom: 5px solid #d4af37;">
          <h1 style="margin: 0; font-size: 32px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase;">Admission Application</h1>
          <p style="margin: 10px 0 0; color: #d4af37; font-size: 20px; font-weight: 600; letter-spacing: 1px;">Abbott Law College Mansehra</p>
        </div>
        
        <div style="padding: 40px; background: #ffffff;">
          <p style="font-size: 16px; color: #374151; line-height: 1.8;">
            A new admission application has been submitted by <strong style="color: #0a2240; font-size: 18px;">${data.applicantName}</strong>. 
            A professional PDF copy of the application form and the applicant's original documents are attached to this email for your review.
          </p>

          <div style="margin: 35px 0;">
            <!-- Personal Info -->
            <div style="padding: 25px; background: #f8fafc; border-radius: 8px; border-left: 5px solid #d4af37; box-shadow: 0 2px 10px rgba(0,0,0,0.02); margin-bottom: 20px;">
              <h3 style="margin-top: 0; color: #0a2240; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Personal Information</h3>
              <table style="width: 100%; border-collapse: separate; border-spacing: 0 8px;">
                <tr><td style="color: #64748b; font-weight: 600; width: 160px; font-size: 14px;">Applicant Name:</td><td style="color: #0a2240; font-weight: 700; font-size: 15px;">${data.applicantName}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Father's Name:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.fatherName}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">CNIC:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.cnic}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Date of Birth:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.dob}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Gender:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.gender}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Phone:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.phone}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Email:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.email}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Nationality:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.nationality}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Permanent Address:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.permanentAddress}</td></tr>
              </table>
            </div>

            <!-- Guardian Info -->
            <div style="padding: 25px; background: #f8fafc; border-radius: 8px; border-left: 5px solid #d4af37; box-shadow: 0 2px 10px rgba(0,0,0,0.02); margin-bottom: 20px;">
              <h3 style="margin-top: 0; color: #0a2240; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Guardian Information</h3>
              <table style="width: 100%; border-collapse: separate; border-spacing: 0 8px;">
                <tr><td style="color: #64748b; font-weight: 600; width: 160px; font-size: 14px;">Guardian Name:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.guardianName}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Guardian CNIC:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.guardianCnic}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Profession:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.guardianProfession || 'N/A'}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">Guardian Phone:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.guardianPhone}</td></tr>
              </table>
            </div>

            <!-- Academic Record -->
            <div style="padding: 25px; background: #f8fafc; border-radius: 8px; border-left: 5px solid #d4af37; box-shadow: 0 2px 10px rgba(0,0,0,0.02); margin-bottom: 20px;">
              <h3 style="margin-top: 0; color: #0a2240; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">Academic Record</h3>
              <table style="width: 100%; border-collapse: separate; border-spacing: 0 8px;">
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;" colspan="2"><strong style="color: #102e54;">Matriculation (SSC)</strong></td></tr>
                <tr><td style="color: #64748b; font-weight: 600; width: 160px; font-size: 14px; padding-left: 15px;">Roll No:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.matricRoll}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Passing Year:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.matricYear}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Board:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.matricBoard}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px; padding-bottom: 10px;">Obtained Marks:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px; padding-bottom: 10px;">${data.matricMarks}</td></tr>
                
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;" colspan="2"><strong style="color: #102e54;">Intermediate (HSSC)</strong></td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Roll No:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.interRoll}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Passing Year:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.interYear}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Board:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.interBoard}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px; padding-left: 15px;">Obtained Marks:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.interMarks}</td></tr>
              </table>
            </div>

            <!-- LAT Details -->
            <div style="padding: 25px; background: #f8fafc; border-radius: 8px; border-left: 5px solid #d4af37; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
              <h3 style="margin-top: 0; color: #0a2240; font-size: 18px; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px;">LAT Details</h3>
              <table style="width: 100%; border-collapse: separate; border-spacing: 0 8px;">
                <tr><td style="color: #64748b; font-weight: 600; width: 160px; font-size: 14px;">Test Year:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.latYear}</td></tr>
                <tr><td style="color: #64748b; font-weight: 600; font-size: 14px;">LAT Marks:</td><td style="color: #0a2240; font-weight: 600; font-size: 14px;">${data.latMarks}</td></tr>
              </table>
            </div>
          </div>

          <div style="text-align: center; margin: 40px 0;">
            <p style="color: #64748b; margin-bottom: 20px; font-size: 15px;">Please review the attached PDF and original documents below.</p>
            <div style="display: inline-block; padding: 15px 35px; background: #0a2240; color: #d4af37; border-radius: 30px; font-weight: 700; letter-spacing: 1px; box-shadow: 0 4px 10px rgba(10, 34, 64, 0.2);">
              DOCUMENTS ATTACHED
            </div>
          </div>
        </div>
        
        <div style="background: #0a2240; padding: 30px; text-align: center; border-top: 1px solid #102e54;">
          <p style="margin: 0; color: #d4af37; font-size: 15px; font-weight: 600; letter-spacing: 1px;">Abbott Law College • Excellence in Legal Education</p>
          <p style="margin: 8px 0 0; color: #64748b; font-size: 12px;">This is an automated system notification.</p>
        </div>
      </div>
    `;

    // Process all attachments for nodemailer
    const mailAttachments = [
      {
        filename: `Application_${(data.applicantName || 'Applicant').replace(/\s+/g, '_')}.pdf`,
        content: pdfBuffer,
      },
      ...attachments.map(att => ({
        filename: att.filename,
        content: att.content,
      }))
    ];

    const mailOptions = {
      from: `"ALC Admissions" <${process.env.EMAIL_USER}>`,
      to: 'abbotlawcollagemansehra@gmail.com', // College official email
      subject: `[Admission] ${data.applicantName} - Application Form`,
      html: emailHtml,
      attachments: mailAttachments,
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Application submitted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error in admission API:', error);
    return NextResponse.json({ error: 'Failed to process application' }, { status: 500 });
  }
}
