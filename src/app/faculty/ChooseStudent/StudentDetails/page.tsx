"use client";

import React, { useState, useEffect } from "react";
import { Student } from "./types";
import StudentTable from "@/components/ChooseStudentFaculty/StudentDetails/StudentDetails";
import { DEPARTMENTS } from "@/constants/academic";
import { STORAGE_KEYS } from "@/constants/routes";
import { db } from "@/utils/firebase/firebaseconfig";
import { getDocs, query, where, collection } from "firebase/firestore";
import { useRouter } from "next/navigation";
import "./StudentDetails.css";

const matchDepartment = (studentDept: string = "", filterDept: string = "") => {
  if (!filterDept) return true;
  const s = (studentDept || "").trim().toLowerCase();
  const f = (filterDept || "").trim().toLowerCase();
  if (s === f) return true;
  if (s.includes(f) || f.includes(s)) return true;

  // Extract acronym prefix (e.g. "CSE", "ECE", "MECH")
  const sCode = s.split(/[\s\-()]+/)[0];
  const fCode = f.split(/[\s\-()]+/)[0];
  if (sCode && fCode && (sCode === fCode || sCode === f || s === fCode)) {
    return true;
  }

  return false;
};

const matchYear = (studentYear: string = "", filterYear: string = "") => {
  if (!filterYear) return true;
  const s = (studentYear || "").trim().toLowerCase();
  const f = (filterYear || "").trim().toLowerCase();
  if (s === f) return true;

  const romanToNum: Record<string, string> = {
    i: "1",
    ii: "2",
    iii: "3",
    iv: "4",
  };
  const sNorm = romanToNum[s] || s;
  const fNorm = romanToNum[f] || f;
  if (sNorm === fNorm) return true;

  if (s.includes(f) || f.includes(s)) return true;
  return false;
};

const FacultyStudentDetailsPage: React.FC = () => {
  const [studentsList, setStudentsList] = useState<Student[]>([]);
  const [registerNoQuery, setRegisterNoQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");
  const [yearQuery, setYearQuery] = useState("");
  const [departmentQuery, setDepartmentQuery] = useState("");
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const fetchStudents = async () => {
      const collecEmail =
        (typeof window !== "undefined"
          ? localStorage.getItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL) ||
            localStorage.getItem("facultySchoolEmail")
          : "") || "admin@gmail.com";

      try {
        const q = query(
          collection(db, collecEmail),
          where("role", "==", "student")
        );

        const querySnapshot = await getDocs(q);

        const fetchedItems: Student[] = querySnapshot.docs.map((doc, index) => {
          const data = doc.data();
          return {
            id: index + 1,
            registerNo: (data.regNo || "") as string,
            name: (data.studentName || "") as string,
            dob: (data.dob || "") as string,
            fatherName: (data.father?.name || data.fatherName || "") as string,
            year: (data.studentYear || data.year || "") as string,
            department: (data.department || "") as string,
            section: (data.section || "") as string,
            uid: doc.id as string,
          };
        });

        setStudentsList(fetchedItems);
        setFilteredStudents(fetchedItems);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const years = [
    { value: "I", label: "Year I / 1st Year" },
    { value: "II", label: "Year II / 2nd Year" },
    { value: "III", label: "Year III / 3rd Year" },
    { value: "IV", label: "Year IV / 4th Year" },
  ];

  const handleClearFilters = () => {
    setRegisterNoQuery("");
    setNameQuery("");
    setYearQuery("");
    setDepartmentQuery("");
  };

  useEffect(() => {
    let currentStudents = [...studentsList];

    if (registerNoQuery.trim()) {
      currentStudents = currentStudents.filter((student) =>
        student.registerNo
          .toLowerCase()
          .includes(registerNoQuery.trim().toLowerCase())
      );
    }

    if (nameQuery.trim()) {
      currentStudents = currentStudents.filter((student) =>
        student.name.toLowerCase().includes(nameQuery.trim().toLowerCase())
      );
    }

    if (yearQuery) {
      currentStudents = currentStudents.filter((student) =>
        matchYear(student.year, yearQuery)
      );
    }

    if (departmentQuery) {
      currentStudents = currentStudents.filter((student) =>
        matchDepartment(student.department, departmentQuery)
      );
    }

    setFilteredStudents(currentStudents);
  }, [registerNoQuery, nameQuery, yearQuery, departmentQuery, studentsList]);

  return (
    <div className="min-h-screen bg-custom-light text-gray-900 transition-colors duration-300">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <a href="/faculty">
          <button
            type="button"
            className="absolute top-4 left-4 lg:top-8 lg:left-8 flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-all duration-200 shadow-sm hover:shadow-md z-10 font-medium"
            aria-label="Go back to the previous page"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back
          </button>
        </a>

        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
            Student Details
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Search and filter through student records with ease.
          </p>
        </header>

        <div className="relative p-[1px] rounded-xl mb-8 bg-gradient-to-r from-sky-500 to-indigo-500 shadow-2xl">
          <div className="relative bg-white/95 p-8 rounded-[11px] backdrop-blur-sm shadow-inner overflow-hidden">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-700 tracking-wider">
                Filter Options
              </h2>
              <div className="w-24 h-0.5 bg-gradient-to-r from-sky-500 to-indigo-500 mx-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
              <div>
                <label
                  htmlFor="registerNoSearch"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Search by Register No
                </label>
                <div className="relative">
                  <input
                    id="registerNoSearch"
                    type="text"
                    placeholder="e.g., 310124..."
                    value={registerNoQuery}
                    onChange={(e) => setRegisterNoQuery(e.target.value)}
                    aria-controls="student-table"
                    className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 placeholder-gray-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="nameSearch"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Search by Name
                </label>
                <div className="relative">
                  <input
                    id="nameSearch"
                    type="text"
                    placeholder="e.g., Giri..."
                    value={nameQuery}
                    onChange={(e) => setNameQuery(e.target.value)}
                    aria-controls="student-table"
                    className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 placeholder-gray-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="yearSelect"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Filter by Year
                </label>
                <div className="relative">
                  <select
                    id="yearSelect"
                    value={yearQuery}
                    onChange={(e) => setYearQuery(e.target.value)}
                    aria-controls="student-table"
                    className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 transition-all"
                  >
                    <option value="">All Years</option>
                    {years.map((y) => (
                      <option key={y.value} value={y.value}>
                        {y.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="departmentSelect"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Filter by Department
                </label>
                <div className="relative">
                  <select
                    id="departmentSelect"
                    value={departmentQuery}
                    onChange={(e) => setDepartmentQuery(e.target.value)}
                    aria-controls="student-table"
                    className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 transition-all"
                  >
                    <option value="">All Departments</option>
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.value} value={dept.value}>
                        {dept.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors duration-200 text-sm shadow-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 mt-2">Loading students...</p>
          </div>
        ) : (
          <StudentTable students={filteredStudents} />
        )}
      </main>
    </div>
  );
};

export default FacultyStudentDetailsPage;
