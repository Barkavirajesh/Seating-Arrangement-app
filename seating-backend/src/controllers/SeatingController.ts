import { Request, Response } from 'express';
import { RequestHandler } from 'express';
import { ParamsDictionary } from 'express-serve-static-core';
import { supabase } from '../config/supabase';
import { SeatingGenerator } from './services/SeatingGenerator';
import { ParsedQs } from 'qs';
export interface Student {
  roll_number: string;
  name: string;
  department: string;
  year: number;
}

export class SeatingController {
  static uploadStudents(arg0: string, arg1: RequestHandler<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, uploadStudents: any) {
      throw new Error("Method not implemented.");
  }
  static getStudentById(arg0: string, getStudentById: any) {
      throw new Error("Method not implemented.");
  }
  static getAllStudents(arg0: string, getAllStudents: any) {
      throw new Error("Method not implemented.");
  }
  static async generateSeating(req: Request, res: Response) {
    try {
      // Get all students
      const { data: students, error: studentsError } = await supabase
        .from('students')
        .select('*')
        .order('roll_number');
      
      if (studentsError || !students || students.length === 0) {
        return res.status(400).json({ error: 'No students found. Please upload student data first.' });
      }
      
      // Generate seating arrangement
      const arrangement = SeatingGenerator.generateOptimizedSeating(students);
      
      // Clear existing seating arrangement
      await supabase.from('seating_arrangements').delete().neq('id', 0);
      
      // Save new arrangement
      const seatingPositions = arrangement.map(item => item.position);
      const { data, error } = await supabase
        .from('seating_arrangements')
        .insert(seatingPositions)
        .select();
      
      if (error) {
        console.error('Seating save error:', error);
        return res.status(500).json({ error: 'Failed to save seating arrangement' });
      }
      
      res.json({
        message: 'Seating arrangement generated successfully',
        arrangement,
        totalStudents: students.length,
        totalSeats: data.length
      });
      
    } catch (error) {
      console.error('Generate seating error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
  
  static async getSeatingArrangement(req: Request, res: Response) {
    try {
      const { data, error } = await supabase
        .from('seating_arrangements')
        .select(`
          *,
          students (*)
        `)
        .order('row_number')
        .order('column_number');
      
      if (error) {
        return res.status(500).json({ error: 'Failed to fetch seating arrangement' });
      }
      
      // Transform data into seating grid
      const seatingGrid: any[][] = [];
      const maxRow = Math.max(...data.map((item: { row_number: any; }) => item.row_number));
      const maxCol = Math.max(...data.map((item: { column_number: any; }) => item.column_number));
      
      // Initialize grid
      for (let row = 0; row < maxRow; row++) {
        seatingGrid[row] = new Array(maxCol).fill(null);
      }
      
      // Fill grid with students
      data.forEach((item: { students: any; row_number: number; column_number: number; seat_number: any; }) => {
        if (item.students) {
          seatingGrid[item.row_number - 1][item.column_number - 1] = {
            student: item.students,
            position: {
              row_number: item.row_number,
              column_number: item.column_number,
              seat_number: item.seat_number
            }
          };
        }
      });
      
      res.json({
        seatingGrid,
        rawData: data,
        dimensions: { rows: maxRow, columns: maxCol }
      });
      
    } catch (error) {
      console.error('Get seating error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
  
  static async clearSeatingArrangement(req: Request, res: Response) {
    try {
      const { error } = await supabase
        .from('seating_arrangements')
        .delete()
        .neq('id', 0);
      
      if (error) {
        return res.status(500).json({ error: 'Failed to clear seating arrangement' });
      }
      
      res.json({ message: 'Seating arrangement cleared successfully' });
    } catch (error) {
      console.error('Clear seating error:', error);
      res.status(500).json({ error: 'Server error' });
    }
  }
}
export function generateSeating(arg0: string, generateSeating: any) {
    throw new Error("Function not implemented.");
}

export function getSeatingArrangement(arg0: string, getSeatingArrangement: any) {
    throw new Error("Function not implemented.");
}

export function uploadStudents(arg0: string, arg1: RequestHandler<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, uploadStudents: any) {
    throw new Error("Function not implemented.");
}

export function getAllStudents(arg0: string, getAllStudents: any) {
    throw new Error("Function not implemented.");
}

export function getStudentById(arg0: string, getStudentById: any) {
    throw new Error("Function not implemented.");
}

