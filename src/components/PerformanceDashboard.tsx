import React, { useState, useMemo } from "react";
import { Search, Printer, Medal, AlertCircle, Sparkles, Book, Calendar, User, TrendingUp, CheckCircle } from "lucide-react";
import { Student, Subject, MarksEntry, AttendanceEntry, ExamTerm } from "../types";

interface PerformanceDashboardProps {
  students: Student[];
  subjects: Subject[];
  marks: MarksEntry[];
  attendance: AttendanceEntry[];
}

export default function PerformanceDashboard({
  students,
  subjects,
  marks,
  attendance,
}: PerformanceDashboardProps) {
  const [reportCardSearch, setReportCardSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [selectedTerm, setSelectedTerm] = useState<ExamTerm>("Mid Term");
  const [customRemarks, setCustomRemarks] = useState<{ [studentId: string]: string }>({});

  // Helper to calculate student's performance stats
  const getStudentPerformance = (studentId: string, term: ExamTerm) => {
    const studentMarks = marks.filter((m) => m.studentId === studentId && m.term === term);
    
    // Calculate total max and obtained marks
    let totalObtained = 0;
    let totalMax = 0;
    let failedSubjectsCount = 0;
    const subjectGrades: { [subjectId: string]: { marks: number; max: number; grade: string; isPass: boolean } } = {};

    subjects.forEach((sub) => {
      const markEntry = studentMarks.find((m) => m.subjectId === sub.id);
      if (markEntry) {
        totalObtained += markEntry.marksObtained;
        totalMax += sub.maxMarks;
        
        const passMarks = sub.maxMarks === 50 ? 17 : 33;
        const isPass = markEntry.marksObtained >= passMarks;
        if (!isPass) failedSubjectsCount++;

        const percentage = Math.round((markEntry.marksObtained / sub.maxMarks) * 100);
        let grade = "F";
        if (isPass) {
          if (percentage >= 80) grade = "A+";
          else if (percentage >= 70) grade = "A";
          else if (percentage >= 60) grade = "B";
          else if (percentage >= 50) grade = "C";
          else if (percentage >= 40) grade = "D";
          else grade = "E";
        }
        
        subjectGrades[sub.id] = {
          marks: markEntry.marksObtained,
          max: sub.maxMarks,
          grade,
          isPass,
        };
      }
    });

    const percentage = totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0;
    
    // Overall grade
    let overallGrade = "F";
    if (failedSubjectsCount === 0 && percentage > 0) {
      if (percentage >= 80) overallGrade = "A+ (Excellent)";
      else if (percentage >= 70) overallGrade = "A (Very Good)";
      else if (percentage >= 60) overallGrade = "B (Good)";
      else if (percentage >= 50) overallGrade = "C (Satisfactory)";
      else if (percentage >= 40) overallGrade = "D (Pass)";
      else overallGrade = "E (Promoted)";
    }

    // Attendance Rate
    const studentAttendance = attendance.filter((a) => a.studentId === studentId);
    const presentCount = studentAttendance.filter((a) => a.status === "Present" || a.status === "Leave").length;
    const attendanceRate = studentAttendance.length > 0 
      ? Math.round((presentCount / studentAttendance.length) * 100) 
      : 100; // default to 100 if no entries yet

    return {
      totalObtained,
      totalMax,
      percentage,
      failedSubjectsCount,
      subjectGrades,
      overallGrade,
      attendanceRate,
      isEvaluated: studentMarks.length > 0,
    };
  };

  // Compile full performance leaderboard
  const studentStatsList = useMemo(() => {
    return students.map((student) => {
      const stats = getStudentPerformance(student.id, selectedTerm);
      return {
        student,
        ...stats,
      };
    }).filter(s => s.isEvaluated);
  }, [students, marks, attendance, selectedTerm, subjects]);

  // Top Performers (passed all subjects, ordered by percentage)
  const topPerformers = useMemo(() => {
    return [...studentStatsList]
      .filter((s) => s.failedSubjectsCount === 0)
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5);
  }, [studentStatsList]);

  // Struggling Students (failed 1 or more subjects)
  const strugglingStudents = useMemo(() => {
    return [...studentStatsList]
      .filter((s) => s.failedSubjectsCount > 0)
      .sort((a, b) => b.failedSubjectsCount - a.failedSubjectsCount);
  }, [studentStatsList]);

  // Subject Averages for Custom Visual SVG Charts
  const subjectAverages = useMemo(() => {
    return subjects.map((sub) => {
      const subjectMarks = marks.filter((m) => m.subjectId === sub.id && m.term === selectedTerm);
      const avgMarks = subjectMarks.length > 0
        ? Math.round((subjectMarks.reduce((sum, curr) => sum + curr.marksObtained, 0) / subjectMarks.length) * 10) / 10
        : 0;
      const avgPercentage = Math.round((avgMarks / sub.maxMarks) * 100);
      return {
        id: sub.id,
        name: sub.name,
        avgMarks,
        maxMarks: sub.maxMarks,
        avgPercentage,
      };
    });
  }, [subjects, marks, selectedTerm]);

  // Filter students for Report Card dropdown search
  const filteredSearchStudents = students.filter((s) => {
    const query = reportCardSearch.toLowerCase();
    return s.name.toLowerCase().includes(query) || s.rollNumber.includes(query);
  });

  // Report card student stats
  const activeReportCard = selectedStudentId 
    ? studentStatsList.find((s) => s.student.id === selectedStudentId) 
    : null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Visual Analytics & Leaderboards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Visual Charts (2 cols wide on desktop) */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 font-display flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" /> Subject-wise Performance Average
              </h3>
              <p className="text-xs text-gray-500">Average scoring percentages calculated across all classes.</p>
            </div>

            {/* Term Switcher */}
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value as ExamTerm)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:border-emerald-500 bg-white"
            >
              <option value="Mid Term">Mid Term Exam</option>
              <option value="Final Term">Final Term Exam</option>
            </select>
          </div>

          {/* CUSTOM SVG CHART */}
          <div className="space-y-5 pt-2">
            {subjectAverages.map((sub) => (
              <div key={sub.id} className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-gray-800">{sub.name} <span className="font-mono text-gray-400 font-normal">({sub.avgMarks}/{sub.maxMarks})</span></span>
                  <span className="font-mono font-bold text-emerald-700">{sub.avgPercentage}%</span>
                </div>
                {/* Horizontal Bar Chart Container */}
                <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div
                    style={{ width: `${sub.avgPercentage}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      sub.avgPercentage >= 75 
                        ? "bg-emerald-500" 
                        : sub.avgPercentage >= 50 
                          ? "bg-blue-500" 
                          : sub.avgPercentage >= 33 
                            ? "bg-amber-500" 
                            : "bg-red-500"
                    }`}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-950">
              <span className="font-bold">Interpretation Guide:</span> Bar colors denote average achievement standards. 
              <span className="text-emerald-700 font-semibold ml-1">Green (≥75%): Excellent</span>, 
              <span className="text-blue-700 font-semibold ml-1">Blue (50-74%): Competent</span>, 
              <span className="text-amber-700 font-semibold ml-1">Amber (33-49%): Needs focus</span>, 
              <span className="text-red-700 font-semibold ml-1">Red (&lt;33%): Critical Fail</span>.
            </div>
          </div>
        </div>

        {/* Dynamic Lists Panel */}
        <div className="space-y-6 lg:col-span-1">
          {/* Top Performers */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 flex items-center gap-2 font-display">
              <Medal className="w-4 h-4 text-yellow-500" /> Top Performers (Honor Roll)
            </h3>
            
            <div className="space-y-3.5">
              {topPerformers.length > 0 ? (
                topPerformers.map((tp, idx) => (
                  <div key={tp.student.id} className="flex items-center justify-between gap-4 p-2 hover:bg-gray-50 rounded-lg transition">
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        idx === 0 ? "bg-yellow-100 text-yellow-800" : idx === 1 ? "bg-slate-100 text-slate-800" : "bg-amber-100 text-amber-800"
                      }`}>
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{tp.student.name}</p>
                        <p className="text-[10px] text-gray-500 font-mono">Roll: {tp.student.rollNumber} | Class {tp.student.classId}</p>
                      </div>
                    </div>
                    <span className="text-sm font-mono font-bold text-emerald-600">{tp.percentage}%</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-gray-400 text-center py-6">No graded exams recorded for this term yet.</p>
              )}
            </div>
          </div>

          {/* Struggling Students Tracker */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 flex items-center gap-2 font-display">
              <AlertCircle className="w-4 h-4 text-red-500" /> Academic Intervention Alerts
            </h3>

            <div className="space-y-3.5 max-h-[220px] overflow-y-auto">
              {strugglingStudents.length > 0 ? (
                strugglingStudents.map((st) => (
                  <div key={st.student.id} className="flex items-center justify-between gap-4 p-2 hover:bg-red-50/50 rounded-lg transition">
                    <div>
                      <p className="text-sm font-semibold text-red-950">{st.student.name}</p>
                      <p className="text-[10px] text-gray-500 font-mono">Roll: {st.student.rollNumber} | Class {st.student.classId}-{st.student.section}</p>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 bg-red-100 text-red-800 rounded-md whitespace-nowrap">
                      {st.failedSubjectsCount} Failed
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-400 text-xs">
                  <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  No students currently failed in any core subject! Excellent work.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Official Report Card search & print area */}
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 font-display mb-1 flex items-center gap-2">
          Official Student Report Card Generator
        </h3>
        <p className="text-xs text-gray-500 mb-6">Select or search for an active student to generate a BISE Rawalpindi standard progress report card.</p>

        {/* Dropdown search panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search student name or roll number to load report card..."
              value={reportCardSearch}
              onChange={(e) => setReportCardSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-gray-50/50"
            />
          </div>

          <select
            value={selectedStudentId || ""}
            onChange={(e) => setSelectedStudentId(e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-white"
          >
            <option value="">-- Choose Student --</option>
            {filteredSearchStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.rollNumber}) - Class {s.classId}
              </option>
            ))}
          </select>
        </div>

        {/* Report Card Sheet */}
        {activeReportCard ? (
          <div className="border border-gray-300 rounded-2xl p-6 md:p-8 space-y-8 bg-amber-50/5 relative overflow-hidden print:border-none print:p-0" id="printable-report-card">
            
            {/* Report Card School Header */}
            <div className="text-center space-y-2 border-b-2 border-gray-900 pb-6">
              <p className="text-xs font-bold text-gray-600 uppercase tracking-widest font-mono">Government of Punjab • Education Department</p>
              <h4 className="text-2xl md:text-3xl font-black font-display text-emerald-950 tracking-tight">GOVERNMENT HIGH SCHOOL RAWAT</h4>
              <p className="text-xs text-gray-500 font-medium">District Rawalpindi, Punjab Province, Pakistan</p>
              <h5 className="inline-block border-y border-gray-800 px-6 py-1 text-sm font-bold tracking-widest uppercase text-gray-900 mt-2 font-display bg-gray-50">
                PROMOTIONAL PROGRESS REPORT CARD ({selectedTerm})
              </h5>
            </div>

            {/* Profile Matrix */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm py-2">
              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Student Name</span>
                <p className="font-bold text-gray-900 flex items-center gap-1.5"><User className="w-4 h-4 text-emerald-700" /> {activeReportCard.student.name}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Father Name</span>
                <p className="font-semibold text-gray-800">{activeReportCard.student.guardianName}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Roll / Section</span>
                <p className="font-mono font-bold text-emerald-800 flex items-center gap-1.5"><Book className="w-4 h-4 text-emerald-700" /> {activeReportCard.student.rollNumber} / {activeReportCard.student.classId}-{activeReportCard.student.section}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider block">Attendance Rate</span>
                <p className="font-mono font-bold text-gray-800 flex items-center gap-1.5"><Calendar className="w-4 h-4 text-emerald-700" /> {activeReportCard.attendanceRate}%</p>
              </div>
            </div>

            {/* Subject-wise Marksheet */}
            <div className="overflow-x-auto border border-gray-300 rounded-xl bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-emerald-950 text-white text-xs uppercase tracking-wider font-semibold">
                    <th className="px-6 py-3.5">Subject Paper</th>
                    <th className="px-6 py-3.5 text-center">Marks Obtained</th>
                    <th className="px-6 py-3.5 text-center">Max Marks</th>
                    <th className="px-6 py-3.5 text-center">Percentage</th>
                    <th className="px-6 py-3.5 text-center">Grade Letter</th>
                    <th className="px-6 py-3.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 text-sm">
                  {subjects.map((sub) => {
                    const gradeData = activeReportCard.subjectGrades[sub.id];
                    return (
                      <tr key={sub.id} className="hover:bg-gray-50 transition font-medium">
                        <td className="px-6 py-3.5 font-semibold text-gray-800">{sub.name}</td>
                        <td className="px-6 py-3.5 text-center font-mono font-bold text-gray-950">
                          {gradeData ? gradeData.marks : <span className="text-gray-400 font-normal">--</span>}
                        </td>
                        <td className="px-6 py-3.5 text-center font-mono text-gray-500">{sub.maxMarks}</td>
                        <td className="px-6 py-3.5 text-center font-mono text-gray-600">
                          {gradeData ? `${Math.round((gradeData.marks / sub.maxMarks) * 100)}%` : "--"}
                        </td>
                        <td className="px-6 py-3.5 text-center">
                          {gradeData ? (
                            <span className="font-mono font-extrabold text-gray-950 text-sm">
                              {gradeData.grade}
                            </span>
                          ) : "--"}
                        </td>
                        <td className="px-6 py-3.5 text-center">
                          {gradeData ? (
                            gradeData.isPass ? (
                              <span className="text-emerald-700 font-bold text-xs bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">Pass</span>
                            ) : (
                              <span className="text-red-700 font-bold text-xs bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100">Fail</span>
                            )
                          ) : "--"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Calculations Summary Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 border-2 border-gray-900 rounded-xl bg-gray-50">
              <div className="space-y-1">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Grand Total Marks</span>
                <p className="text-2xl font-black font-mono text-gray-900">{activeReportCard.totalObtained} / {activeReportCard.totalMax}</p>
                <span className="text-xs text-gray-400">Sum of core subject results</span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Overall Percentage</span>
                <p className="text-2xl font-black font-mono text-emerald-700">{activeReportCard.percentage}%</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1.5 overflow-hidden">
                  <div style={{ width: `${activeReportCard.percentage}%` }} className="bg-emerald-600 h-full rounded-full"></div>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Consolidated Division</span>
                <p className="text-2xl font-bold text-gray-900 font-display">
                  {activeReportCard.failedSubjectsCount > 0 ? (
                    <span className="text-red-700">Compartment / Fail</span>
                  ) : (
                    activeReportCard.overallGrade
                  )}
                </p>
                <span className="text-xs text-gray-400">
                  {activeReportCard.failedSubjectsCount > 0 
                    ? `Failing in ${activeReportCard.failedSubjectsCount} subjects` 
                    : "Standard BISE Board Grade"}
                </span>
              </div>
            </div>

            {/* Remarks and Signatures */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {/* Remarks block */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-800 uppercase tracking-wider">Teacher's Remarks / Feedback</label>
                <textarea
                  placeholder="Enter custom performance observations or notes here..."
                  value={customRemarks[activeReportCard.student.id] || "The student shows good focus in Urdu and English but needs additional study and coaching in Mathematics. Regular attendance is highly recommended to improve grades."}
                  onChange={(e) => setCustomRemarks({ ...customRemarks, [activeReportCard.student.id]: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-600 bg-white focus:ring-1 focus:ring-emerald-600 print:border-none print:p-0 print:resize-none resize-y min-h-[80px]"
                />
              </div>

              {/* Signatures */}
              <div className="flex justify-between items-end pb-2">
                <div className="text-center w-36">
                  <div className="h-10 border-b border-gray-800"></div>
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mt-2">Class Teacher</span>
                </div>

                <div className="text-center w-36">
                  <div className="h-10 border-b border-gray-800"></div>
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mt-2">Headmaster Stamp</span>
                </div>
              </div>
            </div>

            {/* Print trigger helper */}
            <div className="flex justify-end pt-4 border-t border-gray-200 print:hidden">
              <button
                onClick={handlePrint}
                className="bg-gray-900 hover:bg-black text-white font-semibold px-5 py-2.5 rounded-lg text-sm flex items-center gap-2 transition shadow-xs cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print Progress Report Card
              </button>
            </div>

          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
            <Search className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <p className="font-semibold text-gray-800">No Student Report Card Loaded</p>
            <p className="text-xs text-gray-500 mt-1">Please select or type a student's name from the query panel above to inspect their official records.</p>
          </div>
        )}
      </div>
    </div>
  );
}
