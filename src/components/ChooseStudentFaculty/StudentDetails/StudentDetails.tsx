import React from 'react';
import { Student } from './types';

interface StudentTableProps {
  students: Student[];
}

const StudentTable: React.FC<StudentTableProps> = ({ students }) => {
  const tableHeaders = [
    'Register No',
    'Name',
    'D.O.B',
    "Father's Name",
    'Year',
    'Department',
    'Section',
    'Actions',
  ];

  return (
    <div className="relative p-[1px] rounded-xl shadow-2xl bg-gradient-to-r from-sky-500 to-indigo-500">
      <div className="w-full overflow-hidden rounded-[11px]">
        <div className="w-full overflow-x-auto">
          <table id="student-table" className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b border-gray-200">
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
              {students.length > 0 ? (
                students.map((student) => (
                  <tr
                    key={student.uid}
                    className="group bg-white border-b border-gray-200 even:bg-gray-50 hover:bg-sky-50/50 transition-colors duration-200"
                  >
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      <span className="bg-sky-100 text-sky-700 rounded-full px-3 py-1 text-xs font-mono">
                        {student.registerNo}
                      </span>
                    </th>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-800">
                      <a
                        href={`/faculty/ChooseStudent/StudentDetails/StudentView?id=${student.uid}`}
                        className="text-sky-600 hover:text-sky-800 hover:underline flex items-center gap-1.5"
                      >
                        {student.name}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.dob}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{student.fatherName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.year}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="bg-indigo-100 text-indigo-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.department}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="bg-slate-100 text-slate-700 rounded-full px-3 py-1 text-xs font-semibold">
                        {student.section}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <a
                          href={`/faculty/ChooseStudent/StudentDetails/StudentView?id=${student.uid}&mode=edit`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold shadow-sm hover:shadow transition-all duration-200"
                          title="Edit Student Details"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                          </svg>
                          Edit
                        </a>
                        <a
                          href={`/faculty/ChooseStudent/StudentDetails/StudentView?id=${student.uid}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-xs font-semibold shadow-sm hover:shadow transition-all duration-200"
                          title="View Student Profile"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                          View
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={tableHeaders.length} className="px-6 py-16 text-center text-gray-500 bg-white">
                    <div className="flex flex-col items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-12 w-12 text-gray-400 mb-4 animate-pulse"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1}
                      >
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