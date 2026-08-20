import { SelectOption } from './academic';

export const GENDERS: SelectOption[] = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

export const DESIGNATIONS: SelectOption[] = [
  { value: 'assistant_professor', label: 'Assistant Professor' },
  { value: 'associate_professor', label: 'Associate Professor' },
  { value: 'professor', label: 'Professor' },
  { value: 'lecturer', label: 'Lecturer' },
  { value: 'lab_assistant', label: 'Lab Assistant' },
  { value: 'hod', label: 'Head of Department (HOD)' },
];

export const BLOOD_GROUPS: SelectOption[] = [
  { value: 'A+', label: 'A+' },
  { value: 'A-', label: 'A-' },
  { value: 'B+', label: 'B+' },
  { value: 'B-', label: 'B-' },
  { value: 'AB+', label: 'AB+' },
  { value: 'AB-', label: 'AB-' },
  { value: 'O+', label: 'O+' },
  { value: 'O-', label: 'O-' },
];

export const QUALIFICATION_TYPES: SelectOption[] = [
  { value: 'phd', label: 'Ph.D. - Doctor of Philosophy' },
  { value: 'mtech', label: 'M.Tech - Master of Technology' },
  { value: 'btech', label: 'B.Tech - Bachelor of Technology' },
  { value: 'msc', label: 'M.Sc - Master of Science' },
  { value: 'bsc', label: 'B.Sc - Bachelor of Science' },
  { value: 'mba', label: 'MBA - Master of Business Administration' },
  { value: 'other', label: 'Other' },
];

export const TEACHING_EXPERIENCE_YEARS: SelectOption[] = Array.from({ length: 30 }, (_, i) => {
  const year = i + 1;
  return { value: String(year), label: `${year} ${year > 1 ? 'Years' : 'Year'}` };
});

export const INDUSTRY_EXPERIENCE_YEARS: SelectOption[] = Array.from({ length: 15 }, (_, i) => {
  const year = i + 1;
  return { value: String(year), label: `${year} ${year > 1 ? 'Years' : 'Year'}` };
});
