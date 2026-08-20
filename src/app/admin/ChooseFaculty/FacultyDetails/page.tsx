"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useFaculty } from "@/hooks/useFaculty";
import { FacultyTable } from "@/components/admin/FacultyTable";
import { DEPARTMENTS } from "@/constants/academic";
import "./FacultyDetail.css";

const AdminFacultyDetailsPage: React.FC = () => {
  const { user } = useAuth();
  const collecEmail = user?.email || null;
  const { faculties, filteredFaculty, applyFilters, loading } = useFaculty(collecEmail);

  const [facultyIdQuery, setFacultyIdQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");
  const [departmentQuery, setDepartmentQuery] = useState("");

  const handleClearFilters = () => {
    setFacultyIdQuery("");
    setNameQuery("");
    setDepartmentQuery("");
    applyFilters({});
  };

  useEffect(() => {
    applyFilters({
      facultyId: facultyIdQuery,
      name: nameQuery,
      department: departmentQuery,
    });
  }, [facultyIdQuery, nameQuery, departmentQuery, applyFilters]);

  const departments = Array.from(new Set(faculties.map((f) => f.department).filter(Boolean)));

  return (
    <div className="min-h-screen text-gray-900 transition-colors duration-300">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-10 animate-fadeInUp">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
            Faculty Directory
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Search, filter, and manage faculty records across departments.
          </p>
        </header>

        <div className="relative p-[1px] rounded-xl mb-8 bg-gradient-to-r from-sky-500 to-indigo-500 shadow-2xl">
          <div className="relative bg-white/80 p-8 rounded-[11px] backdrop-blur-sm shadow-inner overflow-hidden">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-700 tracking-wider">
                Filter Options
              </h2>
              <div className="w-24 h-0.5 bg-gradient-to-r from-sky-500 to-indigo-500 mx-auto mt-2"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
              <div>
                <label
                  htmlFor="facultyIdSearch"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Search by Employee ID
                </label>
                <input
                  id="facultyIdSearch"
                  type="text"
                  placeholder="e.g., FAC..."
                  value={facultyIdQuery}
                  onChange={(e) => setFacultyIdQuery(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="nameSearch"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Search by Name
                </label>
                <input
                  id="nameSearch"
                  type="text"
                  placeholder="e.g., Priya..."
                  value={nameQuery}
                  onChange={(e) => setNameQuery(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 placeholder-gray-400 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="departmentSelect"
                  className="block text-sm font-medium text-gray-600 mb-2"
                >
                  Filter by Department
                </label>
                <select
                  id="departmentSelect"
                  value={departmentQuery}
                  onChange={(e) => setDepartmentQuery(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-gray-50 text-gray-900 transition-all"
                >
                  <option value="">All Departments</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.value} value={dept.value}>
                      {dept.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <button
                  onClick={handleClearFilters}
                  className="cursor-pointer w-full flex items-center justify-center px-4 py-2.5 rounded-lg shadow-sm text-sm font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-all duration-200"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        <div>
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading faculty records...</div>
          ) : (
            <FacultyTable faculty={filteredFaculty} />
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminFacultyDetailsPage;
