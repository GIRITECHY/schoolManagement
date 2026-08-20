import React from 'react';
import { FacultyInfo } from './types';
import { DEPARTMENTS, DESIGNATIONS, BLOOD_GROUPS, QUALIFICATION_TYPES } from './constants';

interface FacultyDetailsViewProps {
  data: FacultyInfo;
  onEdit: () => void;
}

const DetailItem: React.FC<{ label: string; value?: string | string[] }> = ({ label, value }) => {
  if (!value || (Array.isArray(value) && value.filter(item => item).length === 0)) return null;

  return (
    <div className="detail-item">
      <p className="detail-label">{label}</p>
      {Array.isArray(value) ? (
        <ul className="detail-list">
          {value.map((item, index) => item && <li key={index}>{item}</li>)}
        </ul>
      ) : (
        <p className="detail-value">{value}</p>
      )}
    </div>
  );
};

const DetailsSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="details-section-container">
    <div className="details-section">
      <h2 className="text-2xl font-semibold text-gray-100 pb-3 mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
        {children}
      </div>
    </div>
  </div>
);

const FacultyDetailsView: React.FC<FacultyDetailsViewProps> = ({ data, onEdit }) => {
  const departmentLabel = DEPARTMENTS.find(d => d.value === data.department)?.label || data.department;
  const designationLabel = DESIGNATIONS.find(d => d.value === data.designation)?.label || data.designation;
  const bloodGroupLabel = BLOOD_GROUPS.find(b => b.value === data.bloodGroup)?.label || data.bloodGroup;
  
  const qualificationLabels = data.educationalQualifications.map(qual => 
    QUALIFICATION_TYPES.find(q => q.value === qual)?.label || qual
  );

  return (
    <>
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-50">Faculty View</h1>
      </header>
      
      <div className="max-w-5xl mx-auto">
        <DetailsSection title="Basic Information">
          <DetailItem label="Full Name" value={data.fullName} />
          <DetailItem label="Date of Birth" value={data.dob} />
          <DetailItem label="Gender" value={data.gender} />
          <DetailItem label="Email ID" value={data.email} />
          <DetailItem label="Password for ID" value={data.password} />
        </DetailsSection>

        <DetailsSection title="Contact Details">
          <DetailItem label="Phone Number" value={data.phone} />
          <DetailItem label="Permanent Address" value={data.permanentAddress} />
          <DetailItem label="Current Address" value={data.currentAddress} />
        </DetailsSection>

        <DetailsSection title="Professional Information">
          <DetailItem label="Department" value={departmentLabel} />
          <DetailItem label="Designation" value={designationLabel} />
          <DetailItem label="Date of Joining" value={data.dateOfJoining} />
          <DetailItem label="Employee ID" value={data.employeeId} />
          <DetailItem label="Subjects Handling" value={data.subjectsHandling} />
        </DetailsSection>

        <DetailsSection title="Qualification & Experience">
          <DetailItem label="Teaching Experience" value={data.teachingExperience ? `${data.teachingExperience} Years` : ''} />
          <DetailItem label="Industry Experience" value={data.industryExperience ? `${data.industryExperience} Years` : ''} />
          <DetailItem label="Educational Qualifications" value={qualificationLabels} />
          <DetailItem label="Previous Institutions" value={data.previousInstitutions} />
        </DetailsSection>

        <DetailsSection title="Identity & Bank Details">
          <DetailItem label="Aadhaar Number" value={data.aadhaarNumber} />
          <DetailItem label="Bank Name" value={data.bankName} />
          <DetailItem label="Account Number" value={data.accountNumber} />
          <DetailItem label="IFSC Code" value={data.ifscCode} />
        </DetailsSection>
        
        <DetailsSection title="Other Details">
          <DetailItem label="Emergency Contact Name" value={data.emergencyContactName} />
          <DetailItem label="Emergency Contact Phone" value={data.emergencyContactPhone} />
          <DetailItem label="Blood Group" value={bloodGroupLabel} />
          <DetailItem label="Skills / Achievements" value={data.specialSkills} />
        </DetailsSection>
      </div>
      <div className="mt-12 flex justify-center">
        <button onClick={onEdit} className="btn edit-button" aria-label="Edit faculty details">
          Edit Details
        </button>
      </div>
    </>
  );
};

export default FacultyDetailsView;