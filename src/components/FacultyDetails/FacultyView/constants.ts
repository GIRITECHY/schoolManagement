import { Gender } from '../../../app/admin/ChooseFaculty/FacultyDetails/FacultyView/types';

export const GENDERS = [
  { value: Gender.MALE, label: 'Male' },
  { value: Gender.FEMALE, label: 'Female' },
  { value: Gender.OTHER, label: 'Other' },
];

export const DEPARTMENTS = [
    { value: 'CSE', label: 'CSE - Computer Science and Engineering' },
    { value: 'ECE', label: 'ECE - Electronics and Communication Engineering' },
    { value: 'EEE', label: 'EEE - Electrical and Electronics Engineering' },
    { value: 'MECH', label: 'MECH - Mechanical Engineering' },
    { value: 'CSE_Cyber', label: 'CSE (Cyber Security) - Computer Science and Engineering (Cyber Security)' },
    { value: 'CSBS', label: 'CSBS - Computer Science and Business Systems' },
    { value: 'IT', label: 'IT - Information Technology' },
    { value: 'AIDS', label: 'AIDS - Artificial Intelligence and Data Science' },
    { value: 'BioTech', label: 'Bio Tech - Biotechnology' },
];

export const DESIGNATIONS = [
    { value: 'assistant_professor', label: 'Assistant Professor' },
    { value: 'associate_professor', label: 'Associate Professor' },
    { value: 'professor', label: 'Professor' },
    { value: 'lecturer', label: 'Lecturer' },
    { value: 'lab_assistant', label: 'Lab Assistant' },
    { value: 'hod', label: 'Head of Department (HOD)' },
];

export const BLOOD_GROUPS = [
    { value: 'A+', label: 'A+' },
    { value: 'A-', label: 'A-' },
    { value: 'B+', label: 'B+' },
    { value: 'B-', label: 'B-' },
    { value: 'AB+', label: 'AB+' },
    { value: 'AB-', label: 'AB-' },
    { value: 'O+', label: 'O+' },
    { value: 'O-', label: 'O-' },
];

export const QUALIFICATION_TYPES = [
    { value: 'phd', label: 'Ph.D. - Doctor of Philosophy' },
    { value: 'mtech', label: 'M.Tech - Master of Technology' },
    { value: 'btech', label: 'B.Tech - Bachelor of Technology' },
    { value: 'msc', label: 'M.Sc - Master of Science' },
    { value: 'bsc', label: 'B.Sc - Bachelor of Science' },
    { value: 'mba', label: 'MBA - Master of Business Administration' },
    { value: 'other', label: 'Other' },
];

export const TEACHING_EXPERIENCE_YEARS = Array.from({ length: 30 }, (_, i) => {
    const year = i + 1;
    return { value: String(year), label: `${year} ${year > 1 ? 'Years' : 'Year'}` };
});

export const INDUSTRY_EXPERIENCE_YEARS = Array.from({ length: 15 }, (_, i) => {
    const year = i + 1;
    return { value: String(year), label: `${year} ${year > 1 ? 'Years' : 'Year'}` };
});