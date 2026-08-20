import type { Student } from './types';
import { getStudentList } from './mockData';
// import {studentsList} from './mockData';
// Simulate a network delay to mimic a real API call
const API_DELAY = 500;

/**
 * Fetches the attendance data for a given month and year.
 * This function fetches the student list from Firebase and returns it.
 * @param _year - The full year (e.g., 2024) - IGNORED
 * @param _month - The month index (0-11) - IGNORED
 * @returns A promise that resolves to an array of student data.
 */
export const fetchAttendanceData = async (_year: number, _month: number,yearSelected:string,departmentSelected:string,sectionSelected:string): Promise<Student[]> => {
  
  return new Promise(async (resolve) => {

    const studentsList = await getStudentList(yearSelected,departmentSelected,sectionSelected);
    
    setTimeout(() => { // Keep the delay to simulate network latency
      // Return a deep copy to prevent direct mutation of the source data
      const data = JSON.parse(JSON.stringify(studentsList));
      console.log('Data fetched successfully.');
      resolve(data);
    }, API_DELAY);
  });
};

/**
 * Saves the provided attendance data.
 * In a real application, this would send the data to a backend server to be persisted.
 * @param students - The array of student data to save.
 * @returns A promise that resolves when the save operation is complete.
 */
export const saveAttendanceData = async (students: Student[]): Promise<void> => {
  console.log('Saving attendance data...');

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate a potential save error
      if (Math.random() > 0.95) { // 5% chance of failure
        console.error('Failed to save data to server.');
        reject(new Error('A network error occurred.'));
        return;
      }
      
      console.log('Data saved successfully to mock server:', students);
      // In a real app, you might save this to localStorage for persistence or send it via fetch/axios
      resolve();
    }, API_DELAY);
  });
};
