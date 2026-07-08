import { Student, Subject, MarksEntry, AttendanceEntry } from "./types";

export const INITIAL_SUBJECTS: Subject[] = [
  { id: "math", name: "Mathematics", code: "M-101", maxMarks: 100, passingMarks: 33 },
  { id: "eng", name: "English", code: "E-102", maxMarks: 100, passingMarks: 33 },
  { id: "urdu", name: "Urdu", code: "U-103", maxMarks: 100, passingMarks: 33 },
  { id: "isl", name: "Islamiyat", code: "I-104", maxMarks: 50, passingMarks: 17 },
  { id: "science", name: "General Science", code: "S-105", maxMarks: 100, passingMarks: 33 },
  { id: "pak_study", name: "Pakistan Studies", code: "P-106", maxMarks: 50, passingMarks: 17 },
];

export const INITIAL_STUDENTS: Student[] = [
  // Class 9th - Section A
  { id: "std-01", rollNumber: "9001", name: "Muhammad Bilal Ahmed", guardianName: "Ahmed Khan", classId: "9th", section: "A", gender: "Male", phone: "0300-1234567" },
  { id: "std-02", rollNumber: "9002", name: "Aisha Fatima", guardianName: "Sajid Mahmood", classId: "9th", section: "A", gender: "Female", phone: "0312-9876543" },
  { id: "std-03", rollNumber: "9003", name: "Hamza Abbasi", guardianName: "Muhammad Abbasi", classId: "9th", section: "A", gender: "Male", phone: "0333-5556667" },
  { id: "std-04", rollNumber: "9004", name: "Zainab Bibi", guardianName: "Abdul Ghaffar", classId: "9th", section: "A", gender: "Female", phone: "0345-1112223" },
  { id: "std-05", rollNumber: "9005", name: "Syed Ali Raza", guardianName: "Syed Hassan Shah", classId: "9th", section: "A", gender: "Male", phone: "0321-4443332" },
  
  // Class 9th - Section B
  { id: "std-06", rollNumber: "9051", name: "Abdur Rehman", guardianName: "Tariq Jamil", classId: "9th", section: "B", gender: "Male", phone: "0301-2224445" },
  { id: "std-07", rollNumber: "9052", name: "Sania Mirza", guardianName: "Mirza Waqar", classId: "9th", section: "B", gender: "Female", phone: "0315-7778889" },
  { id: "std-08", rollNumber: "9053", name: "Usman Ghani", guardianName: "Mukhtar Ahmed", classId: "9th", section: "B", gender: "Male", phone: "0344-9990001" },
  { id: "std-09", rollNumber: "9054", name: "Khadija Tul Kubra", guardianName: "Muhammad Qasim", classId: "9th", section: "B", gender: "Female", phone: "0331-1237890" },
  { id: "std-10", rollNumber: "9055", name: "Zohaib Hassan", guardianName: "Hassan Din", classId: "9th", section: "B", gender: "Male", phone: "0302-8889993" },

  // Class 10th - Section A
  { id: "std-11", rollNumber: "1001", name: "Saad Ali Khan", guardianName: "Jahangir Khan", classId: "10th", section: "A", gender: "Male", phone: "0300-9871234" },
  { id: "std-12", rollNumber: "1002", name: "Maryam Nawaz", guardianName: "Muhammad Nawaz", classId: "10th", section: "A", gender: "Female", phone: "0323-5432109" },
  { id: "std-13", rollNumber: "1003", name: "Arsalan Ahmed", guardianName: "Shakeel Ahmed", classId: "10th", section: "A", gender: "Male", phone: "0311-6543210" },
  { id: "std-14", rollNumber: "1004", name: "Areeba Shahzadi", guardianName: "Shahzad Mughal", classId: "10th", section: "A", gender: "Female", phone: "0334-4455667" },
  { id: "std-15", rollNumber: "1005", name: "Muhammad Tayyab", guardianName: "Gulzar Ahmed", classId: "10th", section: "A", gender: "Male", phone: "0305-7771122" },

  // Class 10th - Section B
  { id: "std-16", rollNumber: "1051", name: "Daniyal Dar", guardianName: "Jamil Dar", classId: "10th", section: "B", gender: "Male", phone: "0342-8884441" },
  { id: "std-17", rollNumber: "1052", name: "Laiba Noor", guardianName: "Noor Alam", classId: "10th", section: "B", gender: "Female", phone: "0313-1113335" },
  { id: "std-18", rollNumber: "1053", name: "Faizan Mustafa", guardianName: "Ghulam Mustafa", classId: "10th", section: "B", gender: "Male", phone: "0322-9993332" },
  { id: "std-19", rollNumber: "1054", name: "Eshal Fatima", guardianName: "Nadeem Ashraf", classId: "10th", section: "B", gender: "Female", phone: "0335-8887774" },
  { id: "std-20", rollNumber: "1055", name: "Muhammad Anas", guardianName: "Abdul Rasheed", classId: "10th", section: "B", gender: "Male", phone: "0300-3332221" },
];

// Pre-load some realistic results (Mid Term marks for all students in major subjects)
export const INITIAL_MARKS: MarksEntry[] = [
  // Student 1 (Bilal) - High Achiever
  { id: "m-1-1", studentId: "std-01", subjectId: "math", term: "Mid Term", marksObtained: 88 },
  { id: "m-1-2", studentId: "std-01", subjectId: "eng", term: "Mid Term", marksObtained: 82 },
  { id: "m-1-3", studentId: "std-01", subjectId: "urdu", term: "Mid Term", marksObtained: 79 },
  { id: "m-1-4", studentId: "std-01", subjectId: "isl", term: "Mid Term", marksObtained: 44 },
  { id: "m-1-5", studentId: "std-01", subjectId: "science", term: "Mid Term", marksObtained: 85 },
  { id: "m-1-6", studentId: "std-01", subjectId: "pak_study", term: "Mid Term", marksObtained: 41 },

  // Student 2 (Aisha) - Outstanding
  { id: "m-2-1", studentId: "std-02", subjectId: "math", term: "Mid Term", marksObtained: 95 },
  { id: "m-2-2", studentId: "std-02", subjectId: "eng", term: "Mid Term", marksObtained: 91 },
  { id: "m-2-3", studentId: "std-02", subjectId: "urdu", term: "Mid Term", marksObtained: 88 },
  { id: "m-2-4", studentId: "std-02", subjectId: "isl", term: "Mid Term", marksObtained: 48 },
  { id: "m-2-5", studentId: "std-02", subjectId: "science", term: "Mid Term", marksObtained: 94 },
  { id: "m-2-6", studentId: "std-02", subjectId: "pak_study", term: "Mid Term", marksObtained: 46 },

  // Student 3 (Hamza) - Average/Struggling in Math
  { id: "m-3-1", studentId: "std-03", subjectId: "math", term: "Mid Term", marksObtained: 28 }, // Failed math (passing 33)
  { id: "m-3-2", studentId: "std-03", subjectId: "eng", term: "Mid Term", marksObtained: 45 },
  { id: "m-3-3", studentId: "std-03", subjectId: "urdu", term: "Mid Term", marksObtained: 55 },
  { id: "m-3-4", studentId: "std-03", subjectId: "isl", term: "Mid Term", marksObtained: 25 },
  { id: "m-3-5", studentId: "std-03", subjectId: "science", term: "Mid Term", marksObtained: 42 },
  { id: "m-3-6", studentId: "std-03", subjectId: "pak_study", term: "Mid Term", marksObtained: 20 },

  // Student 4 (Zainab) - Average
  { id: "m-4-1", studentId: "std-04", subjectId: "math", term: "Mid Term", marksObtained: 62 },
  { id: "m-4-2", studentId: "std-04", subjectId: "eng", term: "Mid Term", marksObtained: 68 },
  { id: "m-4-3", studentId: "std-04", subjectId: "urdu", term: "Mid Term", marksObtained: 72 },
  { id: "m-4-4", studentId: "std-04", subjectId: "isl", term: "Mid Term", marksObtained: 35 },
  { id: "m-4-5", studentId: "std-04", subjectId: "science", term: "Mid Term", marksObtained: 60 },
  { id: "m-4-6", studentId: "std-04", subjectId: "pak_study", term: "Mid Term", marksObtained: 31 },

  // Student 5 (Ali Raza) - Struggling
  { id: "m-5-1", studentId: "std-05", subjectId: "math", term: "Mid Term", marksObtained: 30 }, // Failed
  { id: "m-5-2", studentId: "std-05", subjectId: "eng", term: "Mid Term", marksObtained: 31 }, // Failed
  { id: "m-5-3", studentId: "std-05", subjectId: "urdu", term: "Mid Term", marksObtained: 40 },
  { id: "m-5-4", studentId: "std-05", subjectId: "isl", term: "Mid Term", marksObtained: 15 }, // Failed
  { id: "m-5-5", studentId: "std-05", subjectId: "science", term: "Mid Term", marksObtained: 35 },
  { id: "m-5-6", studentId: "std-05", subjectId: "pak_study", term: "Mid Term", marksObtained: 14 }, // Failed

  // Student 11 (Saad Ali Khan - Class 10) - Good
  { id: "m-11-1", studentId: "std-11", subjectId: "math", term: "Mid Term", marksObtained: 75 },
  { id: "m-11-2", studentId: "std-11", subjectId: "eng", term: "Mid Term", marksObtained: 78 },
  { id: "m-11-3", studentId: "std-11", subjectId: "urdu", term: "Mid Term", marksObtained: 70 },
  { id: "m-11-4", studentId: "std-11", subjectId: "isl", term: "Mid Term", marksObtained: 38 },
  { id: "m-11-5", studentId: "std-11", subjectId: "science", term: "Mid Term", marksObtained: 80 },
  { id: "m-11-6", studentId: "std-11", subjectId: "pak_study", term: "Mid Term", marksObtained: 35 },

  // Student 12 (Maryam Nawaz - Class 10) - Outstanding
  { id: "m-12-1", studentId: "std-12", subjectId: "math", term: "Mid Term", marksObtained: 90 },
  { id: "m-12-2", studentId: "std-12", subjectId: "eng", term: "Mid Term", marksObtained: 88 },
  { id: "m-12-3", studentId: "std-12", subjectId: "urdu", term: "Mid Term", marksObtained: 85 },
  { id: "m-12-4", studentId: "std-12", subjectId: "isl", term: "Mid Term", marksObtained: 45 },
  { id: "m-12-5", studentId: "std-12", subjectId: "science", term: "Mid Term", marksObtained: 92 },
  { id: "m-12-6", studentId: "std-12", subjectId: "pak_study", term: "Mid Term", marksObtained: 43 },

  // Student 13 (Arsalan Ahmed - Class 10) - Needs Improvement
  { id: "m-13-1", studentId: "std-13", subjectId: "math", term: "Mid Term", marksObtained: 45 },
  { id: "m-13-2", studentId: "std-13", subjectId: "eng", term: "Mid Term", marksObtained: 32 }, // Failed
  { id: "m-13-3", studentId: "std-13", subjectId: "urdu", term: "Mid Term", marksObtained: 48 },
  { id: "m-13-4", studentId: "std-13", subjectId: "isl", term: "Mid Term", marksObtained: 22 },
  { id: "m-13-5", studentId: "std-13", subjectId: "science", term: "Mid Term", marksObtained: 50 },
  { id: "m-13-6", studentId: "std-13", subjectId: "pak_study", term: "Mid Term", marksObtained: 24 },
];

// Pre-load some realistic attendance records for the last 3 days
// Today is 2026-07-08. Let's pre-load for 2026-07-06, 2026-07-07, and 2026-07-08
export const INITIAL_ATTENDANCE: AttendanceEntry[] = [
  // 2026-07-06
  { studentId: "std-01", date: "2026-07-06", status: "Present" },
  { studentId: "std-02", date: "2026-07-06", status: "Present" },
  { studentId: "std-03", date: "2026-07-06", status: "Absent" },
  { studentId: "std-04", date: "2026-07-06", status: "Present" },
  { studentId: "std-05", date: "2026-07-06", status: "Present" },
  { studentId: "std-06", date: "2026-07-06", status: "Present" },
  { studentId: "std-07", date: "2026-07-06", status: "Leave" },
  { studentId: "std-08", date: "2026-07-06", status: "Present" },
  { studentId: "std-09", date: "2026-07-06", status: "Present" },
  { studentId: "std-10", date: "2026-07-06", status: "Present" },
  { studentId: "std-11", date: "2026-07-06", status: "Present" },
  { studentId: "std-12", date: "2026-07-06", status: "Present" },
  { studentId: "std-13", date: "2026-07-06", status: "Present" },
  { studentId: "std-14", date: "2026-07-06", status: "Present" },
  { studentId: "std-15", date: "2026-07-06", status: "Absent" },
  { studentId: "std-16", date: "2026-07-06", status: "Present" },
  { studentId: "std-17", date: "2026-07-06", status: "Present" },
  { studentId: "std-18", date: "2026-07-06", status: "Present" },
  { studentId: "std-19", date: "2026-07-06", status: "Present" },
  { studentId: "std-20", date: "2026-07-06", status: "Present" },

  // 2026-07-07
  { studentId: "std-01", date: "2026-07-07", status: "Present" },
  { studentId: "std-02", date: "2026-07-07", status: "Present" },
  { studentId: "std-03", date: "2026-07-07", status: "Present" },
  { studentId: "std-04", date: "2026-07-07", status: "Present" },
  { studentId: "std-05", date: "2026-07-07", status: "Absent" },
  { studentId: "std-06", date: "2026-07-07", status: "Present" },
  { studentId: "std-07", date: "2026-07-07", status: "Present" },
  { studentId: "std-08", date: "2026-07-07", status: "Present" },
  { studentId: "std-09", date: "2026-07-07", status: "Present" },
  { studentId: "std-10", date: "2026-07-07", status: "Present" },
  { studentId: "std-11", date: "2026-07-07", status: "Present" },
  { studentId: "std-12", date: "2026-07-07", status: "Present" },
  { studentId: "std-13", date: "2026-07-07", status: "Present" },
  { studentId: "std-14", date: "2026-07-07", status: "Leave" },
  { studentId: "std-15", date: "2026-07-07", status: "Present" },
  { studentId: "std-16", date: "2026-07-07", status: "Present" },
  { studentId: "std-17", date: "2026-07-07", status: "Present" },
  { studentId: "std-18", date: "2026-07-07", status: "Present" },
  { studentId: "std-19", date: "2026-07-07", status: "Present" },
  { studentId: "std-20", date: "2026-07-07", status: "Present" },

  // 2026-07-08 (Today)
  { studentId: "std-01", date: "2026-07-08", status: "Present" },
  { studentId: "std-02", date: "2026-07-08", status: "Present" },
  { studentId: "std-03", date: "2026-07-08", status: "Present" },
  { studentId: "std-04", date: "2026-07-08", status: "Present" },
  { studentId: "std-05", date: "2026-07-08", status: "Present" },
  { studentId: "std-06", date: "2026-07-08", status: "Absent" },
  { studentId: "std-07", date: "2026-07-08", status: "Present" },
  { studentId: "std-08", date: "2026-07-08", status: "Present" },
  { studentId: "std-09", date: "2026-07-08", status: "Present" },
  { studentId: "std-10", date: "2026-07-08", status: "Present" },
  { studentId: "std-11", date: "2026-07-08", status: "Present" },
  { studentId: "std-12", date: "2026-07-08", status: "Present" },
  { studentId: "std-13", date: "2026-07-08", status: "Present" },
  { studentId: "std-14", date: "2026-07-08", status: "Present" },
  { studentId: "std-15", date: "2026-07-08", status: "Present" },
  { studentId: "std-16", date: "2026-07-08", status: "Present" },
  { studentId: "std-17", date: "2026-07-08", status: "Present" },
  { studentId: "std-18", date: "2026-07-08", status: "Absent" },
  { studentId: "std-19", date: "2026-07-08", status: "Present" },
  { studentId: "std-20", date: "2026-07-08", status: "Present" },
];
