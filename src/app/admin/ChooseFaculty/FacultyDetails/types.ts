export interface Faculty {
  id: number;
  facultyId: string;
  fullName: string;
  doj: string;
  department: string;
  designation: 'Professor' | 'Associate Professor' | 'Assistant Professor' | 'Lecturer';
  uid: string;
}
