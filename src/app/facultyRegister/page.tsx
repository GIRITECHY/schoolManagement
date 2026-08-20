"use client";
import { useState, useCallback } from 'react';
import { FacultyInfo } from './types';
import { GENDERS, DEPARTMENTS, DESIGNATIONS, BLOOD_GROUPS, QUALIFICATION_TYPES } from './constants';
import FormSection from '@/components/facultyregister/FormSection';
import InputField from  '@/components/facultyregister/InputField';
import SelectField from '@/components/facultyregister/SelectField';
import TextareaField from '@/components/facultyregister/TextareaField';
import "./register.css";
const initialFormState: FacultyInfo = {
  fullName: '',
  dob: '',
  gender: '',
  phone: '',
  email: '',
  permanentAddress: '',
  currentAddress: '',
  department: '',
  designation: '',
  dateOfJoining: '',
  employeeId: '',
  subjectsHandling: '',
  qualificationType: '',
  educationalQualifications: '',
  teachingExperience: '',
  industryExperience: '',
  previousInstitutions: '',
  aadhaarNumber: '',
  panNumber: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  bloodGroup: '',
  specialSkills: '',
};

const App: React.FC = () => {
  const [formData, setFormData] = useState<FacultyInfo>(initialFormState);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Faculty details submitted successfully! Check the console for the data.');
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 form-container">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-50">Faculty Details Form</h1>
        <p className="text-lg text-gray-300 mt-2">Please fill out the form with accurate details.</p>
      </header>
      
      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
        <FormSection title="Basic Information">
          <InputField label="Full Name" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required className="md:col-span-2" />
          <InputField label="Date of Birth" id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
          <SelectField label="Gender" id="gender" name="gender" value={formData.gender} onChange={handleChange} options={GENDERS} required />
        </FormSection>

        <FormSection title="Contact Details">
          <InputField label="Phone Number" id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
          <InputField label="Email ID" id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
          <TextareaField label="Permanent Address" id="permanentAddress" name="permanentAddress" value={formData.permanentAddress} onChange={handleChange} required className="md:col-span-2" />
          <TextareaField label="Current Address" id="currentAddress" name="currentAddress" value={formData.currentAddress} onChange={handleChange} required className="md:col-span-2" />
        </FormSection>

        <FormSection title="Professional Information">
          <SelectField label="Department" id="department" name="department" value={formData.department} onChange={handleChange} options={DEPARTMENTS} required />
          <SelectField label="Designation" id="designation" name="designation" value={formData.designation} onChange={handleChange} options={DESIGNATIONS} required />
          <InputField label="Date of Joining" id="dateOfJoining" name="dateOfJoining" type="date" value={formData.dateOfJoining} onChange={handleChange} required />
          <InputField label="Employee ID" id="employeeId" name="employeeId" value={formData.employeeId} onChange={handleChange} required />
          <TextareaField label="Subjects Handling" id="subjectsHandling" name="subjectsHandling" value={formData.subjectsHandling} onChange={handleChange} className="md:col-span-2" />
        </FormSection>

        <FormSection title="Qualification & Experience">
          <SelectField label="Highest Qualification" id="qualificationType" name="qualificationType" value={formData.qualificationType} onChange={handleChange} options={QUALIFICATION_TYPES} required />
          <InputField label="Teaching Experience (Years)" id="teachingExperience" name="teachingExperience" type="number" value={formData.teachingExperience} onChange={handleChange} required />
          <InputField label="Industry Experience (Years)" id="industryExperience" name="industryExperience" type="number" value={formData.industryExperience} onChange={handleChange} />
          <TextareaField label="Educational Qualifications Details" id="educationalQualifications" name="educationalQualifications" value={formData.educationalQualifications} onChange={handleChange} required className="md:col-span-2" />
          <TextareaField label="Previous Institutions (if any)" id="previousInstitutions" name="previousInstitutions" value={formData.previousInstitutions} onChange={handleChange} className="md:col-span-2" />
        </FormSection>

        <FormSection title="Identity & Bank Details">
          <InputField label="Aadhaar Number" id="aadhaarNumber" name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleChange} required />
          <InputField label="PAN Number" id="panNumber" name="panNumber" value={formData.panNumber} onChange={handleChange} />
          <InputField label="Bank Name" id="bankName" name="bankName" value={formData.bankName} onChange={handleChange} required className="md:col-span-2"/>
          <InputField label="Account Number" id="accountNumber" name="accountNumber" value={formData.accountNumber} onChange={handleChange} required />
          <InputField label="IFSC Code" id="ifscCode" name="ifscCode" value={formData.ifscCode} onChange={handleChange} required />
        </FormSection>

        <FormSection title="Other Optional Details">
          <InputField label="Emergency Contact Name" id="emergencyContactName" name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} />
          <InputField label="Emergency Contact Phone" id="emergencyContactPhone" name="emergencyContactPhone" type="tel" value={formData.emergencyContactPhone} onChange={handleChange} />
          <SelectField label="Blood Group" id="bloodGroup" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} options={BLOOD_GROUPS} />
          <TextareaField label="Special Skills / Achievements" id="specialSkills" name="specialSkills" value={formData.specialSkills} onChange={handleChange} className="md:col-span-2" />
        </FormSection>
        
        <div className="text-center mt-8 mb-4">
            <button type="submit" className="submit-btn">
                Submit Details
            </button>
        </div>

      </form>
    </div>
  );
};

export default App;