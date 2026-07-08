import React, { useState } from "react";
import { UserPlus, Search, Edit2, Trash2, Filter, X, ChevronRight, Check } from "lucide-react";
import { Student } from "../types";

interface StudentDirectoryProps {
  students: Student[];
  onAddStudent: (student: Omit<Student, "id">) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
}

export default function StudentDirectory({
  students,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
}: StudentDirectoryProps) {
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState<string>("All");
  const [sectionFilter, setSectionFilter] = useState<string>("All");
  
  // State for Add/Edit Form
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  // Form input states
  const [rollNumber, setRollNumber] = useState("");
  const [name, setName] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [classId, setClassId] = useState("9th");
  const [section, setSection] = useState("A");
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const resetForm = () => {
    setRollNumber("");
    setName("");
    setGuardianName("");
    setClassId("9th");
    setSection("A");
    setGender("Male");
    setPhone("");
    setFormError("");
    setEditingStudent(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const handleOpenEdit = (student: Student) => {
    setEditingStudent(student);
    setRollNumber(student.rollNumber);
    setName(student.name);
    setGuardianName(student.guardianName);
    setClassId(student.classId);
    setSection(student.section);
    setGender(student.gender);
    setPhone(student.phone);
    setFormError("");
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    // Validate
    if (!rollNumber.trim() || !name.trim() || !guardianName.trim() || !phone.trim()) {
      setFormError("All fields are required.");
      return;
    }

    // Roll number uniqueness check (excluding current student being edited)
    const rollExists = students.some(
      (s) => s.rollNumber === rollNumber.trim() && (!editingStudent || s.id !== editingStudent.id)
    );
    if (rollExists) {
      setFormError(`Roll Number ${rollNumber} already exists in the system.`);
      return;
    }

    const studentData = {
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      guardianName: guardianName.trim(),
      classId,
      section,
      gender,
      phone: phone.trim(),
    };

    if (editingStudent) {
      onEditStudent({ ...studentData, id: editingStudent.id });
      setFormSuccess("Student updated successfully!");
    } else {
      onAddStudent(studentData);
      setFormSuccess("Student registered successfully!");
    }

    setTimeout(() => {
      setIsFormOpen(false);
      resetForm();
      setFormSuccess("");
    }, 1500);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete student: ${name}? All marks and attendance will be removed.`)) {
      onDeleteStudent(id);
    }
  };

  // Filter students
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNumber.includes(searchQuery) ||
      student.guardianName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesClass = classFilter === "All" || student.classId === classFilter;
    const matchesSection = sectionFilter === "All" || student.section === sectionFilter;

    return matchesSearch && matchesClass && matchesSection;
  });

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
      {/* Tab Header with Search & Register Button */}
      <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50/50">
        <div>
          <h2 className="text-xl font-bold font-display text-gray-900">Student Directory</h2>
          <p className="text-sm text-gray-500">Manage school enrollment, registrations, and student profiles.</p>
        </div>
        
        <button
          onClick={handleOpenAdd}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-4 py-2.5 rounded-lg text-sm flex items-center gap-2 transition shadow-sm cursor-pointer"
        >
          <UserPlus className="w-4 h-4" /> Add New Student
        </button>
      </div>

      {/* Filters Bar */}
      <div className="p-6 border-b border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4 bg-white">
        {/* Search Input */}
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by name, roll no, or guardian..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-gray-50/50"
          />
        </div>

        {/* Class Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Class:</span>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-white"
          >
            <option value="All">All Classes</option>
            <option value="9th">9th Class</option>
            <option value="10th">10th Class</option>
          </select>
        </div>

        {/* Section Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">Section:</span>
          <select
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-white"
          >
            <option value="All">All Sections</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
          </select>
        </div>
      </div>

      {/* Main List */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
              <th className="px-6 py-4">Roll No</th>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Guardian Name</th>
              <th className="px-6 py-4 text-center">Class / Sec</th>
              <th className="px-6 py-4 text-center">Gender</th>
              <th className="px-6 py-4">Emergency Phone</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4 font-mono font-medium text-emerald-700">{student.rollNumber}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{student.name}</td>
                  <td className="px-6 py-4 text-gray-600">{student.guardianName}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-100">
                      {student.classId} - {student.section}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      student.gender === "Male" ? "bg-blue-50 text-blue-700" : "bg-pink-50 text-pink-700"
                    }`}>
                      {student.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-mono text-xs">{student.phone}</td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button
                      onClick={() => handleOpenEdit(student)}
                      title="Edit Profile"
                      className="p-1.5 hover:bg-amber-50 hover:text-amber-700 text-gray-400 rounded transition cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(student.id, student.name)}
                      title="Delete Student"
                      className="p-1.5 hover:bg-red-50 hover:text-red-700 text-gray-400 rounded transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-12 text-gray-500">
                  <p className="font-medium text-base mb-1">No students found</p>
                  <p className="text-xs text-gray-400">Try adjusting your filters or search query.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500 font-mono">
        <span>Showing {filteredStudents.length} of {students.length} students</span>
        <span>GHS Rawat Record System</span>
      </div>

      {/* Slide-over Form Overlay / Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-end transition-opacity">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative animate-in slide-in-from-right duration-300">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-950 text-white">
              <div>
                <h3 className="text-lg font-bold font-display">
                  {editingStudent ? "Edit Student Details" : "Register Student"}
                </h3>
                <p className="text-xs text-emerald-200 mt-0.5">Government High School Rawat</p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-emerald-100 hover:text-white p-1 rounded-lg hover:bg-emerald-900 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-medium">
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" /> {formSuccess}
                </div>
              )}

              {/* Roll Number */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Roll Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 9006, 1006"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                />
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Student Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Muhammad Kashif Khan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                />
              </div>

              {/* Guardian Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Father's / Guardian Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Muhammad Anwar"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                />
              </div>

              {/* Class & Section (Grid) */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Class</label>
                  <select
                    value={classId}
                    onChange={(e) => setClassId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option value="9th">9th Class</option>
                    <option value="10th">10th Class</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Section</label>
                  <select
                    value={section}
                    onChange={(e) => setSection(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option value="A">Section A</option>
                    <option value="B">Section B</option>
                  </select>
                </div>
              </div>

              {/* Gender Radio buttons */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Gender</label>
                <div className="flex items-center gap-6 mt-1">
                  <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      checked={gender === "Male"}
                      onChange={() => setGender("Male")}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                    />
                    Male
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      checked={gender === "Female"}
                      onChange={() => setGender("Female")}
                      className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                    />
                    Female
                  </label>
                </div>
              </div>

              {/* Emergency Contact Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Parent's Phone Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 0300-xxxxxxx"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 bg-gray-50/50"
                />
              </div>

              {/* Footer Actions */}
              <div className="pt-6 border-t border-gray-100 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg shadow-sm transition cursor-pointer"
                >
                  {editingStudent ? "Update Records" : "Register Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
