import * as QRCode from "qrcode";

QRCode.toFile("qr.png", "Hello World");
export interface Student {
  id: any;
  roll_number: string;
  name: string;
  department: string;
  year: number;
}

export class QRCodeGenerator {
  static async generateQRCode(student: Student): Promise<string> {
    try {
      const qrData = JSON.stringify({
        studentId: student.id,
        rollNumber: student.roll_number,
        name: student.name,
        department: student.department,
        timestamp: Date.now()
      });
      
      const qrCodeDataURL = await QRCode.toDataURL(qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      
      return qrCodeDataURL;
    } catch (error) {
      throw new Error(`Failed to generate QR code: ${error}`);
    }
  }
  
  static async generateQRCodesForAllStudents(students: Student[]): Promise<{[key: number]: string}> {
    const qrCodes: {[key: number]: string} = {};
    
    for (const student of students) {
      if (student.id) {
        qrCodes[student.id] = await this.generateQRCode(student);
      }
    }
    
    return qrCodes;
  }
  
  static parseQRData(qrData: string): { studentId: number; rollNumber: string; name: string; department: string; timestamp: number } {
    try {
      return JSON.parse(qrData);
    } catch (error) {
      throw new Error('Invalid QR code data');
    }
}
}
