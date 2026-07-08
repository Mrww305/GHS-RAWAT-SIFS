export type ExamTerm = "Mid Term" | "Final Term";
export type AttendanceStatus = "Present" | "Absent" | "Leave";

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  guardianName: string;
  classId: string; // e.g. "9th", "10th"
  section: string; // e.g. "A", "B"
  gender: "Male" | "Female";
  phone: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  maxMarks: number;
  passingMarks: number;
}

export interface MarksEntry {
  id: string;
  studentId: string;
  subjectId: string;
  term: ExamTerm;
  marksObtained: number;
}

export interface AttendanceEntry {
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
}

export interface PerformanceStats {
  averagePercentage: number;
  grade: string;
  attendanceRate: number;
  passedCount: number;
  failedCount: number;
}
