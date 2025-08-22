// ===============================
import * as fs from "fs";

fs.readFileSync("file.txt", "utf-8");

const csv = require("csv-parser");

// Define Student interface here if not exported elsewhere
export interface Student {
  roll_number: string;
  name: string;
  department: string;
  year: number;
}

export class CSVProcessor {
  static async processStudentCSV(filePath: string): Promise<Student[]> {
    return new Promise((resolve, reject) => {
      const students: Student[] = [];
      
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (row: { [x: string]: any; roll_number: any; name: any; department: any; year: any; }) => {
          try {
            const student: Student = {
              roll_number: row.roll_number || row['Roll Number'] || row['roll number'],
              name: row.name || row['Name'] || row['student name'],
              department: row.department || row['Department'] || row['dept'],
              year: parseInt(row.year || row['Year'] || row['class']) || 1
            };
            
            if (student.roll_number && student.name && student.department) {
              students.push(student);
            }
          } catch (error) {
            console.error('Error parsing row:', row, error);
          }
        })
        .on('end', () => {
          resolve(students);
        })
        .on('error', (error: any) => {
          reject(error);
        });
    });
  }
}

// ===============================