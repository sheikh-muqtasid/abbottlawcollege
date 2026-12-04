import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export async function generatePdf(formData: any, attachments: any[], formTitle: string = 'Application Form') {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
  const { width, height } = page.getSize();
  
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  // Header with Logo
  try {
    const pngPath = path.join(process.cwd(), 'public/logo.png');
    const jpegPath = path.join(process.cwd(), 'public/logo.jpeg');
    if (fs.existsSync(pngPath)) {
      const logoBuffer = fs.readFileSync(pngPath);
      const logoImage = await pdfDoc.embedPng(logoBuffer);
      page.drawImage(logoImage, {
        x: 50,
        y: height - 80,
        width: 60,
        height: 60,
      });
    } else if (fs.existsSync(jpegPath)) {
      const logoBuffer = fs.readFileSync(jpegPath);
      const logoImage = await pdfDoc.embedJpg(logoBuffer);
      page.drawImage(logoImage, {
        x: 50,
        y: height - 80,
        width: 60,
        height: 60,
      });
    }
  } catch (e) {
    console.error('Error embedding logo:', e);
  }

  page.drawText('Abbott Law College mansehra', {
    x: 130,
    y: height - 50,
    size: 20,
    font: boldFont,
    color: rgb(0.12, 0.23, 0.54), // #1e3a8a
  });
  
  page.drawText(formTitle, {
    x: 130,
    y: height - 75,
    size: 14,
    font: font,
    color: rgb(0, 0, 0),
  });
  
  // Separator
  page.drawLine({
    start: { x: 50, y: height - 90 },
    end: { x: width - 50, y: height - 90 },
    thickness: 2,
    color: rgb(0.23, 0.51, 0.96), // #3b82f6
  });
  
  // Embed Passport Photo if available
  const passportPhoto = attachments.find(att => att.field === 'picture' || att.filename.toLowerCase().includes('picture') || att.filename.toLowerCase().includes('photo'));
  
  if (passportPhoto) {
    try {
      let image;
      if (passportPhoto.filename.toLowerCase().endsWith('.jpg') || passportPhoto.filename.toLowerCase().endsWith('.jpeg')) {
        image = await pdfDoc.embedJpg(passportPhoto.content);
      } else if (passportPhoto.filename.toLowerCase().endsWith('.png')) {
        image = await pdfDoc.embedPng(passportPhoto.content);
      }
      
      if (image) {
        const dims = image.scale(0.25);
        page.drawImage(image, {
          x: width - 150,
          y: height - 250,
          width: 100,
          height: 120,
        });
        // Photo box border
        page.drawRectangle({
          x: width - 150,
          y: height - 250,
          width: 100,
          height: 120,
          borderColor: rgb(0, 0, 0),
          borderWidth: 1,
        });
      }
    } catch (e) {
      console.error('Error embedding passport photo:', e);
    }
  } else {
    // Empty photo box
    page.drawRectangle({
      x: width - 150,
      y: height - 250,
      width: 100,
      height: 120,
      borderColor: rgb(0.5, 0.5, 0.5),
      borderWidth: 1,
    });
    page.drawText('Passport Photo', {
      x: width - 140,
      y: height - 190,
      size: 10,
      font: font,
      color: rgb(0.5, 0.5, 0.5),
    });
  }
  
  // Form Data
  let currentY = height - 120;
  const lineSpacing = 20;
  const sectionSpacing = 30;
  
  const drawField = (label: string, value: string) => {
    if (currentY < 100) {
      // Very basic pagination check (could be improved)
      return; 
    }
    page.drawText(`${label}:`, {
      x: 50,
      y: currentY,
      size: 11,
      font: boldFont,
    });
    page.drawText(String(value || 'N/A'), {
      x: 200,
      y: currentY,
      size: 11,
      font: font,
    });
    currentY -= lineSpacing;
  };
  
  const drawSection = (title: string) => {
    currentY -= 10;
    page.drawText(title, {
      x: 50,
      y: currentY,
      size: 13,
      font: boldFont,
      color: rgb(0.12, 0.23, 0.54),
    });
    page.drawLine({
      start: { x: 50, y: currentY - 3 },
      end: { x: 200, y: currentY - 3 },
      thickness: 1,
      color: rgb(0.23, 0.51, 0.96),
    });
    currentY -= sectionSpacing;
  };
  
  // Personal Info
  drawSection('Personal Information');
  drawField('Name', formData.applicantName || `${formData.firstName} ${formData.lastName}`);
  drawField('Father\'s Name', formData.fatherName);
  drawField('CNIC / B-Form', formData.cnic);
  drawField('Date of Birth', formData.dob);
  drawField('Gender', formData.gender);
  drawField('Phone', formData.phone);
  drawField('Email', formData.email);
  drawField('Address', formData.permanentAddress || formData.address || formData.country);
  
  // Conditionally add more fields based on form type (Apply or Scholarship)
  if (formData.guardianName) {
    drawSection('Guardian Information');
    drawField('Guardian Name', formData.guardianName);
    drawField('Guardian CNIC', formData.guardianCnic);
    drawField('Profession', formData.guardianProfession);
    drawField('Contact', formData.guardianPhone);
  }
  
  if (formData.matricRoll) {
    drawSection('Academic Record');
    drawField('Matric Roll / Board', `${formData.matricRoll} / ${formData.matricBoard}`);
    drawField('Matric Marks / Year', `${formData.matricMarks} / ${formData.matricYear}`);
    drawField('Intermediate Roll / Board', `${formData.interRoll} / ${formData.interBoard}`);
    drawField('Intermediate Marks / Year', `${formData.interMarks} / ${formData.interYear}`);
    drawField('LAT Marks / Year', `${formData.latMarks} / ${formData.latYear}`);
  }
  
  if (formData.currentUniversity) {
    drawSection('Current Academic Detail');
    drawField('University', formData.currentUniversity);
    drawField('Current GPA', formData.currentGpa);
    drawField('Citizenship', formData.citizenship);
  }
  
  // Footer
  page.drawText('This is a system-generated document.', {
    x: 50,
    y: 30,
    size: 8,
    font: font,
    color: rgb(0.5, 0.5, 0.5),
  });
  
  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
