import { Request, Response } from 'express';
import  supabase from './config/supabase';
import  QRCodeGenerator  from "../qrcodeGenerator";


import { Attendance } from '../../../types';
export interface Student {
  id: number;
  roll_number: string;
  name: string;
  department: string;
  year: number;
}

export class AttendanceController {
  static async generateQRCodes(req: Request, res: Response) {
    try {
      // Get all students
      const { data: students, error: studentsError } = await supabase
        .from('students')
        .select('*')
        .order('roll_number');
      
      if (studentsError || !students) {
        return res.status(500).json({ error: 'Failed to fetch students' });
      }
      
      // Clear existing attendance records for today
      const today = new Date().toISOString().split('T')[0];
      await supabase
        .from('attendance')
        .delete()
        .gte('created_at', `${today}T00:00:00`)
        .lt('created_at', `${today}T23:59:59`);
      
      // Generate QR codes for all students
      const attendanceRecords: Partial<Attendance>[] = [];
      
      for (const student of students) {
        const qrCode = await QRCodeGenerator.generateQRCode(student);
        attendanceRecords.push({
          student_id: student.id,
          qr_code: qrCode,
          status: 'absent'
        });
      }
      
      const { data, error } = await supabase
        .from('attendance')
        .insert(attendanceRecords)
        .select(`
          *,
          students (*)
        `);
      
      if (error) {
        return res.status(500).json({ error: 'Failed to generate QR codes' });
      }
      
      res.json({
        message: 'QR codes generated successfully',
        qrCodes: data
      });
      
    } catch (error) {
      console.error('Generate QR codes error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
  
  static async markAttendance(req: Request, res: Response) {
    try {
      const { qrData } = req.body;
      
      if (!qrData) {
        return res.status(400).json({ error: 'QR data is required' });
      }
      
      // Parse QR data
      const studentData = QRCodeGenerator.parseQRData(qrData);
      
      // Find attendance record
      const { data: attendanceRecord, error: findError } = await supabase
        .from('attendance')
        .select('*')
        .eq('student_id', studentData.studentId)
        .gte('created_at', new Date().toISOString().split('T')[0])
        .single();
      
      if (findError || !attendanceRecord) {
        return res.status(404).json({ error: 'Attendance record not found for today' });
      }
      
      if (attendanceRecord.status === 'present') {
        return res.status(400).json({ 
          error: 'Attendance already marked',
          student: studentData 
        });
      }
      
      // Mark attendance
      const { data, error } = await supabase
        .from('attendance')
        .update({ 
          status: 'present',
          marked_at: new Date().toISOString()
        })
        .eq('id', attendanceRecord.id)
        .select(`
          *,
          students (*)
        `)
        .single();
      
      if (error) {
        return res.status(500).json({ error: 'Failed to mark attendance' });
      }
      
      res.json({
        message: 'Attendance marked successfully',
        student: data.students,
        markedAt: data.marked_at
      });
      
    } catch (error) {
      console.error('Mark attendance error:', error);
      res.status(500).json({ error: 'Invalid QR code or server error' });
    }
  }
  
  static async getAttendanceReport(req: Request, res: Response) {
    try {
      const { date } = req.query;
      const targetDate = date ? new Date(date as string) : new Date();
      const dateStr = targetDate.toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('attendance')
        .select(`
          *,
          students (*)
        `)
        .gte('created_at', `${dateStr}T00:00:00`)
        .lt('created_at', `${dateStr}T23:59:59`)
        .order('created_at');
      
      if (error) {
        return res.status(500).json({ error: 'Failed to fetch attendance report' });
      }
      
      const presentCount = data.filter((record: { status: string; }) => record.status === 'present').length;
      const totalCount = data.length;
      
      res.json({
        date: dateStr,
        totalStudents: totalCount,
        presentStudents: presentCount,
        absentStudents: totalCount - presentCount,
        attendancePercentage: totalCount > 0 ? (presentCount / totalCount) * 100 : 0,
        records: data
      });
      
    } catch (error) {
      console.error('Get attendance report error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
  
  static async getStudentAttendance(req: Request, res: Response) {
    try {
      const { studentId } = req.params;
      const { startDate, endDate } = req.query;
      
      let query = supabase
        .from('attendance')
        .select(`
          *,
          students (*)
        `)
        .eq('student_id', studentId)
        .order('created_at', { ascending: false });
      
      if (startDate) {
        query = query.gte('created_at', startDate as string);
      }
      
      if (endDate) {
        query = query.lte('created_at', endDate as string);
      }
      
      const { data, error } = await query;
      
      if (error) {
        return res.status(500).json({ error: 'Failed to fetch student attendance' });
      }
      
      const presentDays = data.filter((record: { status: string; }) => record.status === 'present').length;
      const totalDays = data.length;
      
      res.json({
        student: data[0]?.students || null,
        totalDays,
        presentDays,
        absentDays: totalDays - presentDays,
        attendancePercentage: totalDays > 0 ? (presentDays / totalDays) * 100 : 0,
        records: data
      });
      
    } catch (error) {
      console.error('Get student attendance error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
}

export function generateQRCodes(arg0: string, generateQRCodes: any) {
    throw new Error("Function not implemented.");
}
export function markAttendance(arg0: string, markAttendance: any) {
    throw new Error("Function not implemented.");
}

export function getStudentAttendance(arg0: string, getStudentAttendance: any) {
    throw new Error("Function not implemented.");
}

export function getAttendanceReport(arg0: string, getAttendanceReport: any) {
    throw new Error("Function not implemented.");
}

