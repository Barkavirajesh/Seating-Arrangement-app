// types.ts

// ------------------ Student ------------------
export interface Student {
  id?: number;
  roll_number: string;
  name: string;
  department: string;
  year?: number;
  created_at?: Date;
}

// ------------------ Seating ------------------
export interface SeatingPosition {
  id?: number;
  student_id: number;
  row_number: number;
  column_number: number;
  seat_number: string;
  created_at?: Date;
}

export interface SeatingArrangement {
  student: Student;
  position: SeatingPosition;
}

// Optional: reusable alias for a seat
export type Seat = SeatingPosition;

// Optional: an array of seats (if you want actual data)
export const seats: Seat[] = [];

// ------------------ Notice ------------------
export interface Notice {
  id?: number;
  title: string;
  content: string;
  priority: "low" | "normal" | "high" | "urgent";
  created_at?: Date;
  expires_at?: Date;
}

// ------------------ Attendance ------------------
export interface Attendance {
  id?: number;
  student_id: number;
  qr_code: string;
  marked_at?: Date;
  status: "present" | "absent";
  created_at?: Date;
}
