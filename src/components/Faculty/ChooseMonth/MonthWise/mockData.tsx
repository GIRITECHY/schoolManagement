import type { Student } from './types';
import { getDocs, query, where, collection } from "firebase/firestore";
import { db } from "@/utils/firebase/firebaseconfig";


// No hooks are used here!
export const getStudentList = async (
    currentYear: string | null,
    currentDepartment: string | null,
    currentSection: string | null
): Promise<Student[]> => {
    const collecEmail = typeof window !== 'undefined' ? localStorage.getItem("facultySchoolEmail") : null;
  if (!collecEmail) {
    console.error("Faculty school email not found in localStorage.");
    return [];
  }
  try {
    const q = query(
      collection(db, collecEmail),
      where("role", "==", "student")
    );

    const querySnapshot = await getDocs(q);

    const fetchedItems: Student[] = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      return { id: data.regNo, name: data.studentName as string, attendance: data.attendance || {} ,department:data.department as string,section:data.section as string,studentYear:data.studentYear as string};
    });
    const filteredStudents = fetchedItems.filter(student => {
          return (
            student.department === currentDepartment &&
            student.section === currentSection &&
            student.studentYear === currentYear
          );
        });
    return filteredStudents;
  } catch (error) {
    console.error("Error fetching students:", error);
    return [];
  }
};



// import type { Student } from './types';

// /**
//  * A predefined, static list of student data. In a real application,
//  * this object would be fetched from a cloud database or API.
//  */
// export const studentsList: Student[] = [
//   {
//     id: '3101241004001',
//     name: 'Aarav Sharma',
//     attendance: {
//       '2025-09-01': [true, true, true, true, true, true, true, true],
//       '2025-09-02': [true, true, true, true, true, true, true, true],
//       '2025-09-03': [true, true, true, true, true, false, false, false],
//       '2025-09-04': [true, true, true, true, true, true, true, true],
//       '2025-09-05': [false, false, false, false, false, true, true, true],
//       '2025-09-06': [true, true, true, true, true, true, true, true],
//       // Sunday on 7th
//       '2025-09-08': [true, true, true, true, true, true, true, true],
//       '2025-09-09': [true, true, true, true, true, true, true, true],
//       '2025-09-10': [false, false, false, false, false, false, false, false],
//       '2025-09-11': [true, true, true, true, true, true, true, true],
//       '2025-09-12': [true, true, true, true, true, true, true, true],
//       '2025-09-13': [true, true, true, true, true, true, true, true],
//       // Sunday on 14th
//     },
//   },
//   {
//     id: '3101241004002',
//     name: 'Diya Singh',
//     attendance: {
//       '2025-09-01': [false, false, false, false, false, true, true, true], // Absent morning
//       '2025-09-02': [true, true, true, true, true, true, true, true],
//       '2025-09-03': [true, true, true, true, true, true, true, true],
//       '2025-09-04': [true, true, true, true, true, true, true, true],
//       '2025-09-05': [true, true, true, true, true, true, true, true],
//       '2025-09-06': [true, true, true, true, true, true, true, true],
//       // Sunday on 7th
//       '2025-09-08': [false, false, false, false, false, true, true, true], // Absent morning
//       '2025-09-09': [true, true, true, true, true, true, true, true],
//       '2025-09-10': [true, true, true, true, true, true, true, true],
//       '2025-09-11': [true, true, true, true, true, true, true, true],
//       '2025-09-12': [true, true, true, true, true, true, true, true],
//       '2025-09-13': [true, true, true, true, true, true, true, true],
//       // Sunday on 14th
//     },
//   },
//   {
//     id: '3101241004003',
//     name: 'Vihaan Gupta',
//     attendance: {
//       '2025-09-01': [true, true, true, true, true, true, true, true],
//       '2025-09-02': [true, true, true, true, true, false, false, false], // Absent afternoon
//       '2025-09-03': [true, true, true, true, true, true, true, true],
//       '2025-09-04': [true, true, true, true, true, true, true, true],
//       '2025-09-05': [false, false, false, false, false, false, false, false], // Absent full day
//       '2025-09-06': [true, true, true, true, true, true, true, true],
//       // Sunday on 7th
//       '2025-09-08': [true, true, true, true, true, true, true, true],
//       '2025-09-09': [true, true, true, true, true, false, false, false], // Absent afternoon
//       '2025-09-10': [true, true, true, true, true, true, true, true],
//       '2025-09-11': [true, true, true, true, true, true, true, true],
//       '2025-09-12': [true, true, true, true, true, true, true, true],
//       '2025-09-13': [true, true, true, true, true, true, true, true],
//       // Sunday on 14th
//     },
//   },
//   {
//     id: '3101241004004',
//     name: 'Saanvi Kumar',
//     attendance: {}, // This student has no attendance records yet
//   },
// ];
