import { SeatingArrangement,SeatingPosition } from "../../../types"; 

// Update the import path if your types file is located elsewhere, for example:
export interface Student {
  id: number;
  roll_number: string;
  name: string;
  department: string;
  year: number;
}
// Or create a file at src/types.ts and export the required types:
// import { Student, SeatingPosition, SeatingArrangement } from '../types';

export class SeatingGenerator {
  private static readonly ROWS = 6;
  private static readonly COLUMNS = 8;
  
  static generateSeatingArrangement(students: Student[]): SeatingArrangement[] {
    const arrangement: SeatingArrangement[] = [];
    const shuffledStudents = [...students].sort(() => Math.random() - 0.5);
    
    let studentIndex = 0;
    
    for (let row = 1; row <= this.ROWS; row++) {
      for (let col = 1; col <= this.COLUMNS; col++) {
        if (studentIndex < shuffledStudents.length) {
          const student = shuffledStudents[studentIndex];
          const position: SeatingPosition = {
            student_id: student.id!,
            row_number: row,
            column_number: col,
            seat_number: `R${row}C${col}`
          };
          
          arrangement.push({ student, position });
          studentIndex++;
        }
      }
    }
    
    return arrangement;
  }
  
  static generateOptimizedSeating(students: Student[]): SeatingArrangement[] {
    // Separate students by department for better distribution
    const departmentGroups: { [key: string]: Student[] } = {};
    
    students.forEach(student => {
      if (!departmentGroups[student.department]) {
        departmentGroups[student.department] = [];
      }
      departmentGroups[student.department].push(student);
    });
    
    const arrangement: SeatingArrangement[] = [];
    const departments = Object.keys(departmentGroups);
    let currentDeptIndex = 0;
    let currentStudentIndex = 0;
    
    for (let row = 1; row <= this.ROWS; row++) {
      for (let col = 1; col <= this.COLUMNS; col++) {
        // Rotate through departments to ensure good mixing
        let student: Student | null = null;
        let attempts = 0;
        
        while (!student && attempts < departments.length) {
          const dept = departments[currentDeptIndex];
          if (departmentGroups[dept] && departmentGroups[dept].length > 0) {
            student = departmentGroups[dept].shift()!;
          } else {
            currentDeptIndex = (currentDeptIndex + 1) % departments.length;
            attempts++;
          }
        }
        
        if (student) {
          const position: SeatingPosition = {
            student_id: student.id!,
            row_number: row,
            column_number: col,
            seat_number: `R${row}C${col}`
          };
          
          arrangement.push({ student, position });
          currentDeptIndex = (currentDeptIndex + 1) % departments.length;
        }
      }
    }
    
    return arrangement;
  }
}
