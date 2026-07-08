import React, { useState, useEffect } from "react";
import { School, Users, CheckSquare, FileSpreadsheet, BarChart3, Settings, HelpCircle, Heart, Globe } from "lucide-react";
import { Student, Subject, MarksEntry, AttendanceEntry, ExamTerm, AttendanceStatus } from "./types";
import { INITIAL_STUDENTS, INITIAL_MARKS, INITIAL_ATTENDANCE, INITIAL_SUBJECTS } from "./initialData";

import Header from "./components/Header";
import StudentDirectory from "./components/StudentDirectory";
import AttendanceTracker from "./components/AttendanceTracker";
import ResultManagement from "./components/ResultManagement";
import PerformanceDashboard from "./components/PerformanceDashboard";

type TabID = "attendance" | "results" | "performance" | "directory";

export default function App() {
  // 1. Core State Managers (initialized from localStorage with preloaded defaults)
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("ghs_students");
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [subjects] = useState<Subject[]>(INITIAL_SUBJECTS);

  const [marks, setMarks] = useState<MarksEntry[]>(() => {
    const saved = localStorage.getItem("ghs_marks");
    return saved ? JSON.parse(saved) : INITIAL_MARKS;
  });

  const [attendance, setAttendance] = useState<AttendanceEntry[]>(() => {
    const saved = localStorage.getItem("ghs_attendance");
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  // 2. Navigation Tab State
  const [activeTab, setActiveTab] = useState<TabID>("performance");

  // 3. Sync State with LocalStorage
  useEffect(() => {
    localStorage.setItem("ghs_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("ghs_marks", JSON.stringify(marks));
  }, [marks]);

  useEffect(() => {
    localStorage.setItem("ghs_attendance", JSON.stringify(attendance));
  }, [attendance]);

  // 4. Core CRUD Callbacks
  
  // ADD student
  const handleAddStudent = (newStudentData: Omit<Student, "id">) => {
    const newId = `std-${Date.now()}`;
    const newStudent: Student = {
      ...newStudentData,
      id: newId,
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  // EDIT student
  const handleEditStudent = (updatedStudent: Student) => {
    setStudents((prev) => prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)));
  };

  // DELETE student
  const handleDeleteStudent = (id: string) => {
    // Delete student
    setStudents((prev) => prev.filter((s) => s.id !== id));
    // Clean up their associated marks
    setMarks((prev) => prev.filter((m) => m.studentId !== id));
    // Clean up their associated attendance
    setAttendance((prev) => prev.filter((a) => a.studentId !== id));
  };

  // SAVE/UPDATE student marks
  const handleSaveMarks = (studentId: string, subjectId: string, term: ExamTerm, marksObtained: number) => {
    setMarks((prev) => {
      // Check if entry already exists
      const existingIdx = prev.findIndex(
        (m) => m.studentId === studentId && m.subjectId === subjectId && m.term === term
      );

      if (existingIdx > -1) {
        // Update
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          marksObtained,
        };
        return updated;
      } else {
        // Insert
        const newEntry: MarksEntry = {
          id: `m-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          studentId,
          subjectId,
          term,
          marksObtained,
        };
        return [...prev, newEntry];
      }
    });
  };

  // UPDATE student attendance
  const handleUpdateAttendance = (studentId: string, date: string, status: AttendanceStatus) => {
    setAttendance((prev) => {
      const existingIdx = prev.findIndex((a) => a.studentId === studentId && a.date === date);

      if (existingIdx > -1) {
        // Update existing record
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          status,
        };
        return updated;
      } else {
        // Insert new record
        const newEntry: AttendanceEntry = {
          studentId,
          date,
          status,
        };
        return [...prev, newEntry];
      }
    });
  };

  // BULK UPDATE student attendance (for quick speed tools)
  const handleBulkUpdateAttendance = (updates: { studentId: string; date: string; status: AttendanceStatus }[]) => {
    setAttendance((prev) => {
      const updated = [...prev];
      updates.forEach(({ studentId, date, status }) => {
        const idx = updated.findIndex((a) => a.studentId === studentId && a.date === date);
        if (idx > -1) {
          updated[idx] = { ...updated[idx], status };
        } else {
          updated.push({ studentId, date, status });
        }
      });
      return updated;
    });
  };

  // Helper to completely reset data to initial defaults if teachers want to wipe custom state
  const handleResetToDefaults = () => {
    if (confirm("Are you sure you want to restore the portal back to GHS Rawat's default pre-loaded records? All custom changes will be overwritten.")) {
      setStudents(INITIAL_STUDENTS);
      setMarks(INITIAL_MARKS);
      setAttendance(INITIAL_ATTENDANCE);
      localStorage.removeItem("ghs_students");
      localStorage.removeItem("ghs_marks");
      localStorage.removeItem("ghs_attendance");
      alert("Portal records have been restored successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-16 print:bg-white print:pb-0">
      {/* Decorative top strip */}
      <div className="h-2 bg-emerald-700 w-full print:hidden"></div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 print:px-0 print:pt-0">
        
        {/* Government Notification Bar */}
        <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex flex-col sm:flex-row justify-between items-center text-xs text-emerald-800 font-medium gap-2 print:hidden shadow-2xs">
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>Islamic Republic of Pakistan • Govt. High School Rawat System Online Integration v1.2</span>
          </span>
          <button 
            onClick={handleResetToDefaults}
            className="text-[10px] bg-white border border-emerald-200 text-emerald-700 px-2 py-1 rounded-md hover:bg-emerald-50 transition cursor-pointer font-bold font-mono"
          >
            Reset Database to Defaults
          </button>
        </div>

        {/* 1. Visual Header Core component */}
        <Header students={students} attendance={attendance} marks={marks} />

        {/* 2. Interactive Navigation Tabs Bar */}
        <div className="flex flex-wrap items-center bg-white p-1.5 border border-gray-100 rounded-xl shadow-xs gap-1 print:hidden">
          <button
            onClick={() => setActiveTab("performance")}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "performance"
                ? "bg-emerald-950 text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Performance & Analytics
          </button>

          <button
            onClick={() => setActiveTab("attendance")}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "attendance"
                ? "bg-emerald-950 text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            Daily Attendance
          </button>

          <button
            onClick={() => setActiveTab("results")}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "results"
                ? "bg-emerald-950 text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            Result Gradebook
          </button>

          <button
            onClick={() => setActiveTab("directory")}
            className={`flex-1 min-w-[150px] py-3 px-4 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
              activeTab === "directory"
                ? "bg-emerald-950 text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <Users className="w-4 h-4" />
            Student Directory
          </button>
        </div>

        {/* 3. Conditional Tab Render */}
        <main className="transition-all duration-200">
          {activeTab === "performance" && (
            <PerformanceDashboard
              students={students}
              subjects={subjects}
              marks={marks}
              attendance={attendance}
            />
          )}

          {activeTab === "attendance" && (
            <AttendanceTracker
              students={students}
              attendance={attendance}
              onUpdateAttendance={handleUpdateAttendance}
              onBulkUpdateAttendance={handleBulkUpdateAttendance}
            />
          )}

          {activeTab === "results" && (
            <ResultManagement
              students={students}
              subjects={subjects}
              marks={marks}
              onSaveMarks={handleSaveMarks}
            />
          )}

          {activeTab === "directory" && (
            <StudentDirectory
              students={students}
              onAddStudent={handleAddStudent}
              onEditStudent={handleEditStudent}
              onDeleteStudent={handleDeleteStudent}
            />
          )}
        </main>

        {/* Professional Footer */}
        <footer className="mt-12 text-center text-xs text-gray-400 space-y-1.5 pt-8 border-t border-gray-200 print:hidden">
          <p>© 2026 Government High School Rawat. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for Pakistan Academic Progress & Digitization.
          </p>
        </footer>

      </div>
    </div>
  );
}
