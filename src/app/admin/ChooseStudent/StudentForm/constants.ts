// FIX: Define and export constants to be used across the application.
export const GENDERS: string[] = [
    'Male',
    'Female',
    'Other'
];

export const STUDENT_YEARS: string[] = [
    'I',
    'II',
    'III',
    'IV'
];

export const BLOOD_GROUPS: string[] = [
    'A+',
    'A-',
    'B+',
    'B-',
    'AB+',
    'AB-',
    'O+',
    'O-'
];

export const DEPARTMENTS: string[] = [
    'CSE - Computer Science and Engineering',
    'ECE - Electronics and Communication Engineering',
    'EEE - Electrical and Electronics Engineering',
    'MECH - Mechanical Engineering',
    'CSE (Cyber Security) - Computer Science and Engineering (Cyber Security)',
    'CSBS - Computer Science and Business Systems',
    'IT - Information Technology',
    'AIDS - Artificial Intelligence and Data Science',
    'Bio Tech - Biotechnology'
];

export const ADDITIONAL_CATEGORIES: string[] = [
    'Sports Quota',
    'Ex-Servicemen',
    'Differently Abled',
    'First Graduate'
];

const startYearRange = 2020;
const endYearRange = 2050;
export const ACADEMIC_YEARS: string[] = Array.from({ length: endYearRange - startYearRange + 1 }, (_, i) => {
    const startYear = startYearRange + i;
    const endYear = startYear + 4;
    return `${startYear}-${endYear}`;
});