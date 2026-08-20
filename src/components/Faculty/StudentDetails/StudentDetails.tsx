import React from 'react';
import { Student } from './types';

interface StudentTableProps {
  students: Student[];
}

const StudentTable: React.FC<StudentTableProps> = ({ students }) => {
  const tableHeaders = ['Register No', 'Name', "D.O.B", "Father's Name", 'Year', 'Department', 'Section'];

  return (
    <div className="relative p-[1px] rounded-xl shadow-2xl bg-gradient-to-r from-sky-500 to-indigo-500">
      <div className="w-full overflow-hidden rounded-[11px]">
        <div className="w-full overflow-x-auto">
          <table id="student-table" className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header} scope="col" className="px-6 py-4 font-bold tracking-wider whitespace-nowrap bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student) => (
                  <tr
                    key={student.id}
                    className="group bg-white border-b border-l-4 border-transparent border-gray-200 even:bg-gray-50 hover:shadow-xl hover:shadow-sky-500/20 hover:-translate-y-1 hover:bg-gray-100 hover:border-l-sky-500 cursor-pointer transition-all duration-300 ease-in-out"
                  >
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      <span className="bg-sky-100 text-sky-700 rounded-full px-3 py-1 text-xs font-mono">
                        {student.registerNo}
                      </span>
                    </th>
                    <td className="px-6 py-4 whitespace-nowrap">{student.name}</td>
                    <td className="px-6 py-4">{student.dob}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.fatherName}</td>
                    <td className="px-6 py-4">
                       <span className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.year}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-indigo-100 text-indigo-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.department}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 text-slate-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.section}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={tableHeaders.length} className="px-6 py-16 text-center text-gray-500 bg-white">
                     <div className="flex flex-col items-center justify-center">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 mb-4 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                       </svg>
                       <p className="text-lg font-semibold">No Students Found</p>
                       <p className="text-sm">Try adjusting your search or filter criteria.</p>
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

export default StudentTable;