import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface StudentReport {
  name: string;
  rollNo: string;
  fatherName: string;
  workingDays: number;
  present: number;
  absent: number;
  leave: number;
  percentage: number;
  status: string;
}

interface ExportData {
  report: StudentReport[];
  semester: string;
  section: string;
  totalWorkingDays: number;
  holidayCount: number;
  programType?: 'SEMESTER' | 'YEAR';
}

const yearParts = ['1st', '2nd', '3rd', '4th', '5th'];

export const exportAttendanceToPdf = async (data: ExportData) => {
  const doc = new jsPDF();
  const { semester, section, report, totalWorkingDays, holidayCount, programType = 'SEMESTER' } = data;
  const isAnnual = programType === 'YEAR';
  const partNumber = isAnnual ? yearParts.indexOf(semester) + 1 : null;

  // 1. Header: College Logo and Name
  doc.setFillColor(30, 58, 138); // #1e3a8a - Dark Blue
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('ABBOTT LAW COLLEGE mansehra', 105, 20, { align: 'center' });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('A Premier Institution for Legal Excellence', 105, 30, { align: 'center' });

  // 2. Report Metadata
  doc.setTextColor(30, 41, 59); // Slate 800
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  const reportTitle = isAnnual
    ? `Attendance Report: LLB Part ${partNumber}`
    : `Attendance Report: LLB ${semester} Semester`;
  doc.text(reportTitle, 14, 55);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Section: ${section}`, 14, 63);
  doc.text(`Report Generated: ${new Date().toLocaleDateString('en-GB')}`, 14, 71);

  // Stats Summary Box
  doc.setDrawColor(226, 232, 240); // border
  doc.setFillColor(248, 250, 252); // bg
  doc.roundedRect(120, 50, 76, 25, 3, 3, 'FD');

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Total Working Days: ${totalWorkingDays}`, 125, 58);
  doc.text(`Total Holidays: ${holidayCount}`, 125, 65);
  doc.text(`Total Students: ${report.length}`, 125, 72);

  // 3. The Table
  const tableColumn = ["#", "Roll No.", "Student Name", "Father's Name", "Working", "P", "A", "L", "%"];
  const tableRows = report.map((student, index) => [
    index + 1,
    student.rollNo,
    student.name,
    student.fatherName,
    student.workingDays,
    student.present,
    student.absent,
    student.leave,
    `${student.percentage}%`
  ]);

  autoTable(doc, {
    startY: 85,
    head: [tableColumn],
    body: tableRows,
    theme: 'grid',
    headStyles: {
      fillColor: [79, 70, 229], // #4f46e5 - Primary Blue/Purple
      textColor: [255, 255, 255],
      fontSize: 10,
      fontStyle: 'bold',
      halign: 'center'
    },
    columnStyles: {
      0: { cellWidth: 10, halign: 'center' },
      1: { cellWidth: 35, fontStyle: 'bold' },
      2: { cellWidth: 40 },
      4: { halign: 'center' },
      5: { halign: 'center' },
      6: { halign: 'center' },
      7: { halign: 'center' },
      8: { halign: 'center', fontStyle: 'bold' },
    },
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251]
    }
  });

  // 4. Footer
  const finalY = (doc as any).lastAutoTable.finalY + 15;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(148, 163, 184);
  doc.text('This is a system-generated report for Abbott Law College mansehra.', 14, finalY);

  // Signatures
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 41, 59);

  // Save the PDF
  doc.save(`Attendance_Report_${semester}_Section_${section}.pdf`);
};
