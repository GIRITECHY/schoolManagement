"use client";

import React from "react";
import { FacultyInfo } from "@/types/faculty.types";

export interface FacultyTableProps {
  faculty: FacultyInfo[];
}

export const FacultyTable: React.FC<FacultyTableProps> = ({ faculty }) => {
  const tableHeaders = [
    "SI.NO",
    "Employee ID",
    "Name",
    "D.O.J",
    "Department",
    "Designation",
  ];

  return (
    <div className="relative p-[1px] rounded-xl shadow-2xl bg-gradient-to-r from-sky-500 to-indigo-500">
      <div className="w-full overflow-hidden rounded-[11px]">
        <div className="w-full overflow-x-auto">
          <table
            id="faculty-table"
            className="w-full text-sm text-left text-gray-600"
          >
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                {tableHeaders.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-6 py-4 font-bold tracking-wider whitespace-nowrap bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {faculty.length > 0 ? (
                faculty.map((member, index) => (
                  <tr
                    key={member.uid || index}
                    className="group bg-white border-b border-l-4 border-transparent border-gray-200 even:bg-gray-50 hover:shadow-xl hover:shadow-sky-500/20 hover:-translate-y-1 hover:bg-gray-100 hover:border-l-sky-500 cursor-pointer transition-all duration-300 ease-in-out"
                  >
                    <td className="px-6 py-4 font-medium text-gray-500">
                      {index + 1}
                    </td>
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                    >
                      <span className="bg-sky-100 text-sky-700 rounded-full px-3 py-1 text-xs font-mono font-bold">
                        {member.facultyId || member.employeeId}
                      </span>
                    </th>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-sky-600 hover:underline">
                      <a
                        href={`/admin/ChooseFaculty/FacultyDetails/FacultyView?id=${member.uid}`}
                      >
                        {member.fullName}
                      </a>
                    </td>
                    <td className="px-6 py-4">{member.doj || member.dateOfJoining}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {member.department}
                    </td>
                    <td className="px-6 py-4 capitalize">{member.designation?.replace(/_/g, " ")}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={tableHeaders.length}
                    className="px-6 py-16 text-center text-gray-500 bg-white"
                  >
                    <div className="flex flex-col items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-12 w-12 text-gray-400 mb-4 animate-pulse"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-lg font-semibold">No Faculty Found</p>
                      <p className="text-sm">
                        Try adjusting your search or filter criteria.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FacultyTable;
