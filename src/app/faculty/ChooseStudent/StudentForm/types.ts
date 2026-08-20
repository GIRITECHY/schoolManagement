
export interface ParentDetails {
    name: string;
    occupation: string;
    email: string;
    contactNumber: string;
}

export interface LocalGuardianDetails {
    name: string;
    contactNumber: string;
    address: string;
}

export interface CounsellingDetails {
    tneaAppNo: string;
    additionalCategories: string[];
}

export interface FormData {
    barcode: string;
    role: string;
    schoolEmail: string;
    regNo: string;
    emisNo: string;
    umisNo?: string;
    studentName: string;
    section: string;
    studentYear: string;
    email: string;
    dob: string;
    residentialAddress: string;
    contactNumber: string;
    gender: string;
    bloodGroup: string;
    academicYear: string;
    department: string;
    studentStatus: 'Day Scholar' | 'Hostel' | string;
    admissionType: 'Management' | 'Counselling' | string;
    father: ParentDetails;
    mother: ParentDetails;
    localGuardian?: LocalGuardianDetails;
    counsellingDetails?: CounsellingDetails;
}