import React, { useState } from "react";
import { Calendar, Check, X, AlertCircle, RefreshCw, UserCheck } from "lucide-react";
import { Student, AttendanceEntry, AttendanceStatus } from "../types";

interface AttendanceTrackerProps {
  students: Student[];
  attendance: AttendanceEntry[];
  onUpdateAttendance: (studentId: string, date: string, status: AttendanceStatus) => void;
  onBulkUpdateAttendance: (updates: { studentId: string; date: string; status: AttendanceStatus }[]) => void;
}

export default function AttendanceTracker({
  students,
  attendance,
  onUpdateAttendance,
  onBulkUpdateAttendance,
}: AttendanceTrackerProps) {
  // Filters and Date
  const [selectedClass, setSelectedClass] = useState("9th");
  const [selectedSection, setSelectedSection] = useState("A");
  
  // Default to today's date (represented by current local time 2026-07-08)
  const [selectedDate, setSelectedDate] = useState("2026-07-08");
  const [alertMessage, setAlertMessage] = useState("");

  // Filter students belonging to this class & section
  const classStudents = students.filter(
    (s) => s.classId === selectedClass && s.section === selectedSection
  );

  // Helper to find recorded status for a student on selectedDate
  const getAttendanceStatus = (studentId: string): AttendanceStatus | "Unmarked" => {
    const entry = attendance.find((a) => a.studentId === studentId && a.date === selectedDate);
    return entry ? entry.status : "Unmarked";
  };

  // Bulk actions helpers
  const handleBulkMark = (status: AttendanceStatus) => {
    const updates = classStudents.map((student) => ({
      studentId: student.id,
      date: selectedDate,
      status,
    }));
    onBulkUpdateAttendance(updates);
    
    setAlertMessage(`All ${classStudents.length} students in Class ${selectedClass}-${selectedSection} marked as ${status}.`);
    setTimeout(() => setAlertMessage(""), 3000);
  };

  // Stats for the currently selected Class-Section and Date
  const totalInClass = classStudents.length;
  const markedPresent = classStudents.filter((s) => getAttendanceStatus(s.id) === "Present").length;
  const markedAbsent = classStudents.filter((s) => getAttendanceStatus(s.id) === "Absent").length;
  const markedLeave = classStudents.filter((s) => getAttendanceStatus(s.id) === "Leave").length;
  const totalMarked = markedPresent + markedAbsent + markedLeave;
  const unmarked = totalInClass - totalMarked;
  const attendanceRate = totalMarked > 0 ? Math.round(((markedPresent + markedLeave) / totalInClass) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
      {/* Tracker Header */}
      <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-col lg:flex-row justify-between lg:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold font-display text-gray-900 flex items-center gap-2">
            Daily Attendance Register
          </h2>
          <p className="text-sm text-gray-500">Record daily student attendance sheets for GHS Rawat.</p>
        </div>

        {/* Date and Class Selector Panel */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Date Picker */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg shadow-2xs">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="text-sm font-semibold focus:outline-none bg-transparent"
            />
          </div>

          {/* Class Select */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg shadow-2xs">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Class:</span>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="text-sm font-semibold focus:outline-none bg-transparent"
            >
              <option value="9th">9th Class</option>
              <option value="10th">10th Class</option>
            </select>
          </div>

          {/* Section Select */}
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg shadow-2xs">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Section:</span>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="text-sm font-semibold focus:outline-none bg-transparent"
            >
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
          </div>
        </div>
      </div>

      {/* Speed Actions & Alert Notification */}
      <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-white">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-600" />
          <span className="text-sm font-semibold text-gray-700">Quick Bulk Actions:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkMark("Present")}
              disabled={classStudents.length === 0}
              className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 text-xs font-semibold rounded-md transition cursor-pointer disabled:opacity-50"
            >
              Mark All Present
            </button>
            <button
              onClick={() => handleBulkMark("Absent")}
              disabled={classStudents.length === 0}
              className="px-3 py-1 bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 text-xs font-semibold rounded-md transition cursor-pointer disabled:opacity-50"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {alertMessage && (
          <div className="bg-emerald-50 text-emerald-800 text-xs px-4 py-2 border border-emerald-100 rounded-lg font-medium flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-emerald-600" /> {alertMessage}
          </div>
        )}
      </div>

      {/* Class Register Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
        {/* Statistics Widgets Panel */}
        <div className="p-6 space-y-6 lg:col-span-1 bg-gray-50/20">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2">Class Overview Today</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-2xs">
              <span className="text-xs font-semibold text-gray-500 uppercase">Roll Strength</span>
              <p className="text-2xl font-extrabold font-display text-gray-900 mt-1">{totalInClass}</p>
              <span className="text-[10px] text-gray-400">Total enrolled</span>
            </div>

            <div className="bg-white border border-gray-100 p-4 rounded-xl shadow-2xs">
              <span className="text-xs font-semibold text-gray-400 uppercase">Present Rate</span>
              <p className="text-2xl font-extrabold font-display text-emerald-600 mt-1">{attendanceRate}%</p>
              <span className="text-[10px] text-emerald-500">Present + Leaves</span>
            </div>
          </div>

          <div className="space-y-3.5 bg-white p-4 border border-gray-100 rounded-xl shadow-2xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600">Attendance Distribution</h4>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
                Present
              </span>
              <span className="font-mono font-bold text-gray-900">{markedPresent}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-amber-400 rounded-full inline-block"></span>
                Leave Approved
              </span>
              <span className="font-mono font-bold text-gray-900">{markedLeave}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block"></span>
                Absent
              </span>
              <span className="font-mono font-bold text-gray-900">{markedAbsent}</span>
            </div>
            
            <div className="pt-2 border-t border-gray-100 flex justify-between items-center text-sm">
              <span className="text-gray-400">Unmarked Roll Call</span>
              <span className={`font-mono font-semibold px-2 py-0.5 rounded-full text-xs ${
                unmarked > 0 ? "bg-amber-100 text-amber-800" : "bg-gray-100 text-gray-600"
              }`}>{unmarked} Left</span>
            </div>
          </div>
        </div>

        {/* Student Register Panel */}
        <div className="lg:col-span-2 overflow-hidden bg-white">
          <div className="max-h-[500px] overflow-y-auto divide-y divide-gray-100">
            {classStudents.length > 0 ? (
              classStudents.map((student) => {
                const currentStatus = getAttendanceStatus(student.id);
                return (
                  <div key={student.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-55/40 transition">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                          {student.rollNumber}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">{student.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Father: {student.guardianName}</p>
                    </div>

                    {/* Present / Leave / Absent Buttons */}
                    <div className="flex items-center gap-1 border border-gray-200/85 p-1 rounded-lg bg-gray-50">
                      <button
                        onClick={() => onUpdateAttendance(student.id, selectedDate, "Present")}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                          currentStatus === "Present"
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "text-gray-600 hover:bg-gray-200/60"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" /> Pres
                      </button>

                      <button
                        onClick={() => onUpdateAttendance(student.id, selectedDate, "Leave")}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                          currentStatus === "Leave"
                            ? "bg-amber-500 text-white shadow-xs"
                            : "text-gray-600 hover:bg-gray-200/60"
                        }`}
                      >
                        <AlertCircle className="w-3.5 h-3.5" /> Leave
                      </button>

                      <button
                        onClick={() => onUpdateAttendance(student.id, selectedDate, "Absent")}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                          currentStatus === "Absent"
                            ? "bg-red-600 text-white shadow-xs"
                            : "text-gray-600 hover:bg-gray-200/60"
                        }`}
                      >
                        <X className="w-3.5 h-3.5" /> Abs
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-12 text-center text-gray-500">
                <p className="font-semibold text-base">No students enrolled in this class section.</p>
                <p className="text-xs text-gray-400 mt-1">Please register students first inside the Directory.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
