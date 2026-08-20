import React from 'react';
import { StudentFormData } from './types';

// --- Details Page Components ---
interface DetailItemProps {
    label: string;
    value?: string | string[];
    className?: string;
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value, className }) => {
    const isArray = Array.isArray(value);
    
    const displayValue = isArray ? (
        value.length > 0 ? (
            <ul className="detail-list">
                {value.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>
        ) : (
            <p className="detail-value text-gray-400">None</p>
        )
    ) : (
        <p className="detail-value">{value || 'N/A'}</p>
    );

    return (
        <div className={`detail-item ${className || ''}`.trim()}>
            <h3 className="detail-label">{label}</h3>
            {displayValue}
        </div>
    );
};

interface StudentDetailsPageProps {
    data: StudentFormData;
}

export const StudentDetailsPage: React.FC<StudentDetailsPageProps> = ({ data }) => (
    <div className="w-full max-w-4xl mx-auto">
      <div className="form-container">
        <button 
            className="back-arrow-button" 
            aria-label="Go back" 
            onClick={() => window.history.back()}
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
        </button>
        <header className="page-header">
            <h1>PROFILE</h1>
        </header>
        <main>
            <div className="details-section-container">
                <div className="details-section">
                    <h2>Student's Details</h2>
                    <div className="form-grid">
                        <DetailItem label="Reg No" value={data.regNo} />
                        <DetailItem label="Student's Name" value={data.studentName} />
                        <DetailItem label="EMIS No" value={data.emisNo} />
                        <DetailItem label="UMIS No" value={data.umisNo} />
                        <DetailItem label="Section" value={data.section} />
                        <DetailItem label="Year" value={data.year} />
                        <DetailItem label="Date of Birth" value={data.dob} />
                        <DetailItem label="Contact Number" value={data.contactNumber} />
                        <DetailItem label="Gender" value={data.gender} />
                        <DetailItem label="Blood Group" value={data.bloodGroup} />
                        <DetailItem label="Academic Year" value={data.academicYear} />
                        <DetailItem label="Email ID" value={data.email} />
                        <DetailItem label="Department" value={data.department} className="form-grid-span-2" />
                        <DetailItem label="Residential Address" value={data.address} className="form-grid-full" />
                        <DetailItem label="Student Status" value={data.studentStatus} />
                        <DetailItem label="Admission Type" value={data.admissionType} />
                    </div>
                </div>
            </div>

            {data.admissionType === 'Counselling' && (
                <div className="details-section-container">
                    <div className="details-section">
                        <h2>Counselling Details</h2>
                        <div className="form-grid">
                            <DetailItem 
                                label="TNEA Application Number" 
                                value={data.tneaApplicationNo || 'N/A'} 
                            />
                            <DetailItem 
                                label="Additional Category" 
                                value={
                                    data.additionalCategory && data.additionalCategory.length > 0 
                                        ? data.additionalCategory 
                                        : ['None']
                                } 
                            />
                        </div>
                    </div>
                </div>
            )}
            
            {data.studentStatus === 'Hostel' && (
                <div className="details-section-container">
                    <div className="details-section">
                        <h2>Local Guardian's Details</h2>
                        <div className="form-grid">
                            <DetailItem label="Guardian's Name" value={data.localGuardian?.name} />
                            <DetailItem label="Guardian's Contact" value={data.localGuardian?.contact} />
                            <DetailItem label="Guardian's Address" value={data.localGuardian?.address} className="form-grid-full" />
                        </div>
                    </div>
                </div>
            )}

            <div className="details-section-container">
                <div className="details-section">
                    <h2>Parents' Details</h2>
                    <div className="form-grid">
                        <DetailItem label="Father's Name" value={data.fatherName} />
                        <DetailItem label="Father's Occupation" value={data.fatherOccupation} />
                        <DetailItem label="Father's Email ID" value={data.fatherEmail} />
                        <DetailItem label="Father's Contact" value={data.fatherContact} />
                        <DetailItem label="Mother's Name" value={data.motherName} />
                        <DetailItem label="Mother's Occupation" value={data.motherOccupation} />
                        <DetailItem label="Mother's Email ID" value={data.motherEmail} />
                        <DetailItem label="Mother's Contact" value={data.motherContact} />
                    </div>
                </div>
            </div>

            <div className="details-section-container">
                <div className="details-section">
                    <h2>Exam Results</h2>
                    <div className="form-grid">
                        <div className="input-wrapper">
                             <label htmlFor="semester" className="simple-label">Choose Semester</label>
                             <select name="semester" id="semester" className="form-input" defaultValue="" required>
                                 <option value="" disabled>Select Semester</option>
                                 <option value="1">I</option>
                                 <option value="2">II</option>
                                 <option value="3">III</option>
                                 <option value="4">IV</option>
                                 <option value="5">V</option>
                                 <option value="6">VI</option>
                                 <option value="7">VII</option>
                                 <option value="8">VIII</option>
                             </select>
                         </div>
                         <div className="input-wrapper">
                             <label htmlFor="examType" className="simple-label">Choose Exam Type</label>
                             <select name="examType" id="examType" className="form-input" defaultValue="" required>
                                 <option value="" disabled>Select Exam Type</option>
                                 <option value="Monthly Test - 1">Monthly Test - 1</option>
                                 <option value="Monthly Test - 2">Monthly Test - 2</option>
                                 <option value="Model Exam">Model Exam</option>
                                 <option value="Semester Exam">Semester Exam</option>
                             </select>
                         </div>
                    </div>
                     <div className="mt-6 flex justify-center">
                        <button className="btn submit-button">Submit</button>
                    </div>
                </div>
            </div>
        </main>
      </div>
    </div>
);