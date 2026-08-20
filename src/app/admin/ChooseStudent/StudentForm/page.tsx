"use client";
import React, { useState } from 'react';
import { FormSection } from '@/components/ChooseStudent/StudentForm/FormSection';
import { FormInput } from '@/components/ChooseStudent/StudentForm/FormInput';
import { SelectInput } from '@/components/ChooseStudent/StudentForm/SelectInput';
import { RadioGroup } from '@/components/ChooseStudent/StudentForm/RadioGroup';
import { TextAreaInput } from '@/components/ChooseStudent/StudentForm/TextAreaInput';
import { CheckboxGroup } from '@/components/ChooseStudent/StudentForm/CheckboxGroup';
import { BLOOD_GROUPS, DEPARTMENTS, GENDERS, ADDITIONAL_CATEGORIES, ACADEMIC_YEARS,STUDENT_YEARS } from './constants';
import type { FormData } from './types';
import {db,currentUser} from "@/utils/firebase/firebaseconfig";
import {
  collection,
  addDoc,
} from "firebase/firestore";
import './StudentForm.css';
const BackArrowIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
);

const App: React.FC = () => {
    const currentUserHere = currentUser();
    const collecEmail = currentUserHere?.email || '';
    const [formData, setFormData] = useState<FormData>({
        barcode: '',
        role: 'student',
        schoolEmail: collecEmail,
        regNo: '',
        emisNo: '',
        umisNo: '',
        studentName: '',
        section: '',
        studentYear: '',
        email: '',
        dob: '',
        residentialAddress: '',
        contactNumber: '',
        gender: '',
        bloodGroup: '',
        academicYear: `${new Date().getFullYear()}-${new Date().getFullYear() + 4}`,
        department: '',
        studentStatus: 'Day Scholar',
        admissionType: 'Management',
        father: { name: '', occupation: '', email: '', contactNumber: '' },
        mother: { name: '', occupation: '', email: '', contactNumber: '' },
        localGuardian: { name: '', contactNumber: '', address: '' },
        counsellingDetails: { tneaAppNo: '', additionalCategories: [] }
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev,
                [parent]: {
                    ...(prev[parent as keyof FormData] as object),
                    [child]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };
    
    const handleRadioChange = (name: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCheckboxChange = (name: string, value: string, checked: boolean) => {
        const [parent, child] = name.split('.');
        
        setFormData(prev => {
            const parentState = prev[parent as keyof FormData] as { [key: string]: any };
            const oldCategories = parentState[child] as string[];
            const newCategories = checked
                ? [...oldCategories, value]
                : oldCategories.filter(cat => cat !== value);
            
            return {
                ...prev,
                [parent]: {
                    ...parentState,
                    [child]: newCategories
                }
            };
        });
    };

    const handleSubmit = async(e: React.FormEvent) => {
        e.preventDefault();
        const newStudent = await addDoc(collection(db, String(collecEmail)), formData);

        console.log("Form Submitted:", formData);
        window.location.href = "/admin";
        alert("Student details submitted!");
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="form-container w-full max-w-4xl mx-auto p-6 sm:p-8 lg:p-10" style={{ animation: 'fadeInUp 0.8s ease-out forwards' }}>
                 <div className="relative mb-8">
                    <a href='/admin/ChooseStudent'>
                    <button type="button" className="absolute top-0 left-0 text-cyan-300 flex items-center gap-2 hover:text-white transition-colors duration-300 font-bold text-lg p-2 rounded-lg hover:bg-white/10">
                        <BackArrowIcon className="w-7 h-7" />
                        <span>Back</span>
                    </button>
                    </a>
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-white tracking-wider">Student Enrollment Form</h1>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <FormSection title="Student's Details">
                        <div className="md:col-span-2">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6">
                                <FormInput label="Barcode" name="barcode" value={formData.barcode} onChange={handleChange} required icon="id-card" />
                                <FormInput label="Reg No" name="regNo" value={formData.regNo} onChange={handleChange} required icon="id-card" />
                                <FormInput label="EMIS No" name="emisNo" value={formData.emisNo} onChange={handleChange} required icon="id-card" />
                                <FormInput label="UMIS No (Optional)" name="umisNo" value={formData.umisNo || ''} onChange={handleChange} icon="id-card" />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <FormInput label="Student's Name" name="studentName" value={formData.studentName} onChange={handleChange} required icon="user" />
                        </div>
                        <FormInput label="Section" name="section" value={formData.section} onChange={handleChange} required />
                        <SelectInput label="Year" name="studentYear" value={formData.studentYear} onChange={handleChange} options={STUDENT_YEARS} required />
                        <FormInput label="Email ID" name="email" type="email" value={formData.email} onChange={handleChange} required icon="email" />
                        <FormInput label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
                        <div className="md:col-span-2">
                           <TextAreaInput label="Residential Address" name="residentialAddress" value={formData.residentialAddress} onChange={handleChange} required icon="address"/>
                        </div>
                        <FormInput label="Contact Number" name="contactNumber" type="tel" value={formData.contactNumber} onChange={handleChange} required icon="phone" maxLength={10} pattern="[0-9]{10}" title="Please enter a 10-digit phone number" />
                        <SelectInput label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={GENDERS} required />
                        <SelectInput label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} options={BLOOD_GROUPS} required />
                        <SelectInput label="Academic Year" name="academicYear" value={formData.academicYear} onChange={handleChange} options={ACADEMIC_YEARS} required />
                        <div className="md:col-span-2">
                            <SelectInput label="Department" name="department" value={formData.department} onChange={handleChange} options={DEPARTMENTS} required />
                        </div>
                        <RadioGroup label="Student Status" name="studentStatus" options={['Day Scholar', 'Hostel']} selectedValue={formData.studentStatus} onChange={handleRadioChange} />
                        <RadioGroup label="Admission Type" name="admissionType" options={['Management', 'Counselling']} selectedValue={formData.admissionType} onChange={handleRadioChange} />
                    </FormSection>
                    
                    <div className={`collapsible-section ${formData.studentStatus === 'Hostel' ? 'open' : ''}`}>
                        <FormSection title="Local Guardian's Details">
                            <FormInput label="Name" name="localGuardian.name" value={formData.localGuardian!.name} onChange={handleChange} required={formData.studentStatus === 'Hostel'} icon="user" />
                            <FormInput label="Contact Number" name="localGuardian.contactNumber" type="tel" value={formData.localGuardian!.contactNumber} onChange={handleChange} required={formData.studentStatus === 'Hostel'} icon="phone" maxLength={10} pattern="[0-9]{10}" title="Please enter a 10-digit phone number" />
                            <div className="md:col-span-2">
                                <TextAreaInput label="Address" name="localGuardian.address" value={formData.localGuardian!.address} onChange={handleChange} required={formData.studentStatus === 'Hostel'} icon="address" />
                            </div>
                        </FormSection>
                    </div>

                    <div className={`collapsible-section ${formData.admissionType === 'Counselling' ? 'open' : ''}`}>
                        <FormSection title="Counselling Details">
                            <FormInput label="TNEA Application Number" name="counsellingDetails.tneaAppNo" value={formData.counsellingDetails!.tneaAppNo} onChange={handleChange} required={formData.admissionType === 'Counselling'} icon="id-card" />
                            <CheckboxGroup label="Additional Category (Optional)" name="counsellingDetails.additionalCategories" options={ADDITIONAL_CATEGORIES} selectedValues={formData.counsellingDetails!.additionalCategories} onChange={handleCheckboxChange} />
                        </FormSection>
                    </div>

                    <FormSection title="Father's Details">
                        <FormInput label="Name" name="father.name" value={formData.father.name} onChange={handleChange} required icon="user" />
                        <FormInput label="Occupation" name="father.occupation" value={formData.father.occupation} onChange={handleChange} />
                        <FormInput label="Email ID" name="father.email" type="email" value={formData.father.email} onChange={handleChange} icon="email" />
                        <FormInput label="Contact Number" name="father.contactNumber" type="tel" value={formData.father.contactNumber} onChange={handleChange} required icon="phone" maxLength={10} pattern="[0-9]{10}" title="Please enter a 10-digit phone number" />
                    </FormSection>

                    <FormSection title="Mother's Details">
                        <FormInput label="Name" name="mother.name" value={formData.mother.name} onChange={handleChange} required icon="user" />
                        <FormInput label="Occupation" name="mother.occupation" value={formData.mother.occupation} onChange={handleChange} />
                        <FormInput label="Email ID" name="mother.email" type="email" value={formData.mother.email} onChange={handleChange} icon="email" />
                        <FormInput label="Contact Number" name="mother.contactNumber" type="tel" value={formData.mother.contactNumber} onChange={handleChange} required icon="phone" maxLength={10} pattern="[0-9]{10}" title="Please enter a 10-digit phone number" />
                    </FormSection>

                    <div className="flex justify-center pt-6">
                        <button type="submit" className="submit-btn">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default App;