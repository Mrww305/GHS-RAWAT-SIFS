import React from "react";
import { School, Users, CheckCircle, Trophy, BookOpen } from "lucide-react";
import { Student, AttendanceEntry, MarksEntry } from "../types";

interface HeaderProps {
  students: Student[];
  attendance: AttendanceEntry[];
  marks: MarksEntry[];
}

export default function Header({ students, attendance, marks }: HeaderProps) {
  // Calculate dynamic stats
  const totalStudents = students.length;
  
  // Calculate average attendance rate
  const latestDate = attendance.length > 0 ? attendance[attendance.length - 1].date : "";
  const latestAttendance = latestDate ? attendance.filter((a) => a.date === latestDate) : [];
  const presentCount = latestAttendance.filter((a) => a.status === "Present").length;
  const leaveCount = latestAttendance.filter((a) => a.status === "Leave").length;
  const latestAttendanceRate = latestAttendance.length > 0 
    ? Math.round(((presentCount + leaveCount) / latestAttendance.length) * 100) 
    : 92;

  // Calculate academic pass rate
  // Pass rate is % of total marks entries that are >= passing marks
  const totalExamRecords = marks.length;
  const passedExamRecords = marks.filter((m) => {
    // 33% is standard passing criteria for 100 marks subjects, and 17/50 for 50 marks subjects
    const isPassing = m.subjectId === "isl" || m.subjectId === "pak_study"
      ? m.marksObtained >= 17
      : m.marksObtained >= 33;
    return isPassing;
  }).length;
  const passRate = totalExamRecords > 0 ? Math.round((passedExamRecords / totalExamRecords) * 100) : 85;

  return (
    <header className="bg-emerald-950 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-emerald-800/50 mb-8 relative overflow-hidden">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-emerald-800/80 border border-emerald-600/50 text-yellow-400 font-semibold px-3 py-1 rounded-full text-xs tracking-wider flex items-center gap-1 uppercase font-display">
              <School className="w-3.5 h-3.5" /> Govt of Punjab
            </span>
            <span className="bg-yellow-500/10 text-yellow-300 font-medium px-2 py-0.5 rounded-md text-[10px] tracking-wide font-mono">
              EST. 1952
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-white flex items-center gap-3">
            GHS RAWAT
            <span className="text-emerald-400 text-lg font-normal hidden sm:inline">|</span>
            <span className="text-xl md:text-2xl font-medium text-emerald-100 font-display hidden sm:inline">
              Government High School, Rawat
            </span>
          </h1>
          <p className="text-emerald-200 text-sm mt-1 max-w-xl font-sans">
            Sectors & Administrative Portal for Student Record Management, Examinations, and Performance Metrics.
          </p>
          <p className="text-xs text-yellow-400/80 italic mt-1 font-sans">
            Motto: "وقُل رَّبِّ زِدْنِي عِلْمًا" — "O my Lord, increase me in knowledge"
          </p>
        </div>
        
        <div className="bg-emerald-900/60 backdrop-blur-sm border border-emerald-800 p-4 rounded-xl flex flex-col items-end text-right md:min-w-48">
          <span className="text-[10px] text-emerald-300 uppercase tracking-widest font-mono">Current Location</span>
          <span className="text-lg font-bold text-yellow-300 font-display">Rawat, Rawalpindi</span>
          <span className="text-xs text-emerald-200">District Rawalpindi, Punjab</span>
        </div>
      </div>

      {/* Grid of Tickers */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-6 border-t border-emerald-800/60">
        <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-850 flex items-center gap-4 hover:border-emerald-700 transition">
          <div className="p-3 bg-emerald-850 rounded-lg text-emerald-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-emerald-300 font-mono uppercase">Total Students</div>
            <div className="text-2xl font-bold font-display">{totalStudents}</div>
            <div className="text-[10px] text-emerald-400">Class 9th & 10th</div>
          </div>
        </div>

        <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-850 flex items-center gap-4 hover:border-emerald-700 transition">
          <div className="p-3 bg-emerald-850 rounded-lg text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-emerald-300 font-mono uppercase">Daily Attendance</div>
            <div className="text-2xl font-bold font-display">{latestAttendanceRate}%</div>
            <div className="text-[10px] text-emerald-400">Latest working day</div>
          </div>
        </div>

        <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-850 flex items-center gap-4 hover:border-emerald-700 transition">
          <div className="p-3 bg-emerald-850 rounded-lg text-emerald-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-emerald-300 font-mono uppercase">Avg Pass Rate</div>
            <div className="text-2xl font-bold font-display">{passRate}%</div>
            <div className="text-[10px] text-emerald-400">Board exams standard</div>
          </div>
        </div>

        <div className="bg-emerald-900/40 p-4 rounded-xl border border-emerald-850 flex items-center gap-4 hover:border-emerald-700 transition">
          <div className="p-3 bg-emerald-850 rounded-lg text-emerald-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-emerald-300 font-mono uppercase">Core Subjects</div>
            <div className="text-2xl font-bold font-display">6</div>
            <div className="text-[10px] text-emerald-400">Science & Arts syllabus</div>
          </div>
        </div>
      </div>
    </header>
  );
}
