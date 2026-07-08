import React, { useState } from "react";
import { BookOpen, Award, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";
import { Student, Subject, MarksEntry, ExamTerm } from "../types";

interface ResultManagementProps {
  students: Student[];
  subjects: Subject[];
  marks: MarksEntry[];
  onSaveMarks: (studentId: string, subjectId: string, term: ExamTerm, marksObtained: number) => void;
}

export default function ResultManagement({
  students,
  subjects,
  marks,
  onSaveMarks,
}: ResultManagementProps) {
  // Selection states
  const [selectedTerm, setSelectedTerm] = useState<ExamTerm>("Mid Term");
  const [selectedClass, setSelectedClass] = useState("9th");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedSubjectId, setSelectedSubjectId] = useState("math");

  // Get active subject details
  const activeSubject = subjects.find((sub) => sub.id === selectedSubjectId) || subjects[0];

  // Filter students for the selected class and section
  const classStudents = students.filter(
    (s) => s.classId === selectedClass && s.section === selectedSection
  );

  // Retrieve existing marks for a student
  const getStudentMarks = (studentId: string): number | "" => {
    const record = marks.find(
      (m) =>
        m.studentId === studentId &&
        m.subjectId === selectedSubjectId &&
        m.term === selectedTerm
    );
    return record ? record.marksObtained : "";
  };

  // Helper to calculate BISE Punjab grading criteria
  // Passing: 33% of maximum marks
  const getGradeDetails = (obtainedMarks: number, maxMarks: number) => {
    const percentage = Math.round((obtainedMarks / maxMarks) * 100);
    const passMarks = maxMarks === 50 ? 17 : 33;
    const isPass = obtainedMarks >= passMarks;

    let grade = "F";
    let color = "text-red-600 bg-red-50 border-red-100";
    
    if (isPass) {
      if (percentage >= 80) {
        grade = "A+";
        color = "text-emerald-700 bg-emerald-50 border-emerald-100";
      } else if (percentage >= 70) {
        grade = "A";
        color = "text-green-700 bg-green-50 border-green-100";
      } else if (percentage >= 60) {
        grade = "B";
        color = "text-blue-700 bg-blue-50 border-blue-100";
      } else if (percentage >= 50) {
        grade = "C";
        color = "text-indigo-700 bg-indigo-50 border-indigo-100";
      } else if (percentage >= 40) {
        grade = "D";
        color = "text-amber-700 bg-amber-50 border-amber-100";
      } else {
        grade = "E";
        color = "text-orange-600 bg-orange-50 border-orange-100";
      }
    }

    return { percentage, grade, color, isPass };
  };

  // Input Change Handler
  const handleMarksChange = (studentId: string, valStr: string) => {
    if (valStr === "") return; // Allow empty input momentarily or handled on blur
    
    let numVal = parseInt(valStr, 10);
    if (isNaN(numVal)) return;

    // Constrain marks within bounds [0, maxMarks]
    if (numVal > activeSubject.maxMarks) {
      numVal = activeSubject.maxMarks;
    } else if (numVal < 0) {
      numVal = 0;
    }

    onSaveMarks(studentId, selectedSubjectId, selectedTerm, numVal);
  };

  // Calculate stats for current class, subject, and term
  const validMarksList = classStudents
    .map((s) => getStudentMarks(s.id))
    .filter((m): m is number => typeof m === "number");

  const totalRegisteredInExam = classStudents.length;
  const totalEntered = validMarksList.length;
  const highestMarks = validMarksList.length > 0 ? Math.max(...validMarksList) : 0;
  const classAvg =
    validMarksList.length > 0
      ? Math.round((validMarksList.reduce((sum, current) => sum + current, 0) / validMarksList.length) * 10) / 10
      : 0;

  const passCount = validMarksList.filter((m) => {
    const passMarks = activeSubject.maxMarks === 50 ? 17 : 33;
    return m >= passMarks;
  }).length;
  const passPercent = totalEntered > 0 ? Math.round((passCount / totalEntered) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
      {/* Result Panel Header */}
      <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex flex-col xl:flex-row justify-between xl:items-center gap-6">
        <div>
          <h2 className="text-xl font-bold font-display text-gray-900 flex items-center gap-2">
            Exam Result Gradebook
          </h2>
          <p className="text-sm text-gray-500">
            Log, update, and search marks sheets for Mid Term & Final Term assessments.
          </p>
        </div>

        {/* Filters Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl w-full xl:w-auto">
          {/* Term Selector */}
          <div>
            <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1 font-mono">Exam Term</label>
            <select
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value as ExamTerm)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:border-emerald-500 bg-white"
            >
              <option value="Mid Term">Mid Term</option>
              <option value="Final Term">Final Term</option>
            </select>
          </div>

          {/* Class Selector */}
          <div>
            <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1 font-mono">Class</label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:border-emerald-500 bg-white"
            >
              <option value="9th">9th Class</option>
              <option value="10th">10th Class</option>
            </select>
          </div>

          {/* Section Selector */}
          <div>
            <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1 font-mono">Section</label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:border-emerald-500 bg-white"
            >
              <option value="A">Section A</option>
              <option value="B">Section B</option>
            </select>
          </div>

          {/* Subject Selector */}
          <div className="col-span-2">
            <label className="block text-[10px] font-extrabold text-gray-500 uppercase tracking-widest mb-1 font-mono">Subject Paper</label>
            <select
              value={selectedSubjectId}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs font-bold focus:outline-none focus:border-emerald-500 bg-white text-emerald-900"
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name} ({sub.code})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Analytical Stats Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 border-b border-gray-100 bg-white">
        <div className="bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl">
          <span className="text-xs text-emerald-800 font-bold uppercase font-display flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Paper Max Marks
          </span>
          <p className="text-2xl font-bold font-mono text-emerald-950 mt-1">{activeSubject.maxMarks}</p>
          <span className="text-[10px] text-emerald-600">Passing threshold: {activeSubject.maxMarks === 50 ? 17 : 33} (33%)</span>
        </div>

        <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-xl">
          <span className="text-xs text-blue-800 font-bold uppercase font-display flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" /> Class Avg Score
          </span>
          <p className="text-2xl font-bold font-mono text-blue-950 mt-1">{classAvg}</p>
          <span className="text-[10px] text-blue-600">Based on {totalEntered} entered marks</span>
        </div>

        <div className="bg-purple-50/50 border border-purple-100 p-4 rounded-xl">
          <span className="text-xs text-purple-800 font-bold uppercase font-display flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" /> Highest Mark
          </span>
          <p className="text-2xl font-bold font-mono text-purple-950 mt-1">{highestMarks}</p>
          <span className="text-[10px] text-purple-600">Out of {activeSubject.maxMarks}</span>
        </div>

        <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-xl">
          <span className="text-xs text-amber-800 font-bold uppercase font-display flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" /> Subject Pass Rate
          </span>
          <p className="text-2xl font-bold font-mono text-amber-950 mt-1">{passPercent}%</p>
          <span className="text-[10px] text-amber-600">Passing strength of total evaluated</span>
        </div>
      </div>

      {/* Inline Marks Entry Form/Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
              <th className="px-6 py-4">Roll No</th>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Father Name</th>
              <th className="px-6 py-4 text-center">Marks Obtained</th>
              <th className="px-6 py-4 text-center">Percentage</th>
              <th className="px-6 py-4 text-center">Grade</th>
              <th className="px-6 py-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {classStudents.length > 0 ? (
              classStudents.map((student) => {
                const obtained = getStudentMarks(student.id);
                const hasMarks = typeof obtained === "number";
                const details = hasMarks ? getGradeDetails(obtained, activeSubject.maxMarks) : null;

                return (
                  <tr key={student.id} className="hover:bg-gray-50/30 transition">
                    <td className="px-6 py-4 font-mono font-bold text-emerald-800">{student.rollNumber}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
                    <td className="px-6 py-4 text-gray-500">{student.guardianName}</td>
                    
                    {/* Numeric Marks Input */}
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-2">
                        <input
                          type="number"
                          placeholder="--"
                          min={0}
                          max={activeSubject.maxMarks}
                          value={obtained}
                          onChange={(e) => handleMarksChange(student.id, e.target.value)}
                          className="w-16 text-center font-bold px-1.5 py-1.5 border border-gray-200 rounded-md bg-gray-50 text-gray-900 focus:outline-none focus:bg-white focus:border-emerald-600 font-mono focus:ring-1 focus:ring-emerald-500"
                        />
                        <span className="text-xs text-gray-400">/ {activeSubject.maxMarks}</span>
                      </div>
                    </td>

                    {/* Percentage Display */}
                    <td className="px-6 py-4 text-center font-mono font-medium text-gray-600">
                      {details ? `${details.percentage}%` : "--"}
                    </td>

                    {/* Grade Display */}
                    <td className="px-6 py-4 text-center">
                      {details ? (
                        <span className={`inline-block px-3 py-0.5 rounded-md font-mono font-bold text-xs border ${details.color}`}>
                          {details.grade}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">--</span>
                      )}
                    </td>

                    {/* Pass / Fail Status Badge */}
                    <td className="px-6 py-4 text-center">
                      {details ? (
                        details.isPass ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-xs bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                            <CheckCircle className="w-3 h-3 text-emerald-600" /> Pass
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-700 font-bold text-xs bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
                            <AlertTriangle className="w-3 h-3 text-red-600" /> Fail
                          </span>
                        )
                      ) : (
                        <span className="inline-flex items-center gap-1 text-gray-400 text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                          <HelpCircle className="w-3 h-3" /> Pending
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-12 text-gray-500">
                  <p className="font-semibold text-base">No students enrolled in this class section.</p>
                  <p className="text-xs text-gray-400 mt-1">Please register students first inside the Directory.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 font-mono">
        <span>Recorded {totalEntered} out of {totalRegisteredInExam} students' marks</span>
        <span>Board of Intermediate and Secondary Education (BISE) Rawalpindi standards apply</span>
      </div>
    </div>
  );
}
