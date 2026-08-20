export interface SelectOption {
  value: string;
  label: string;
}

export const DEPARTMENTS: SelectOption[] = [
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

export const STUDENT_YEARS: SelectOption[] = [
  { value: '1', label: '1st Year' },
  { value: '2', label: '2nd Year' },
  { value: '3', label: '3rd Year' },
  { value: '4', label: '4th Year' },
];

export const SECTIONS: SelectOption[] = [
  { value: 'A', label: 'Section A' },
  { value: 'B', label: 'Section B' },
  { value: 'C', label: 'Section C' },
  { value: 'D', label: 'Section D' },
];

export const ACADEMIC_YEARS: SelectOption[] = Array.from({ length: 6 }, (_, i) => {
  const startYear = new Date().getFullYear() - 2 + i;
  const endYear = startYear + 4;
  return {
    value: `${startYear}-${endYear}`,
    label: `${startYear} - ${endYear}`,
  };
});

export const ADDITIONAL_CATEGORIES: string[] = [
  'First Graduate',
  'Ex-Servicemen',
  'Differently Abled',
  'Sports Quota',
  'PMSSS',
  '7.5% Govt School Quota',
];
