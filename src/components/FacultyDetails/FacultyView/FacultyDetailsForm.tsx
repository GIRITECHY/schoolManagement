import React, { useState } from "react";
import { FacultyInfo } from "./types";
import {
  GENDERS,
  DEPARTMENTS,
  DESIGNATIONS,
  TEACHING_EXPERIENCE_YEARS,
  INDUSTRY_EXPERIENCE_YEARS,
  QUALIFICATION_TYPES,
  BLOOD_GROUPS,
} from "./constants";
import FormSection from "./FormSection";
import InputField from "./InputField";
import SelectField from "./SelectField";
import TextareaField from "./TextareaField";
import { useSearchParams } from "next/navigation";
import { setDoc, doc } from "firebase/firestore";
import { db, currentUser } from "@/utils/firebase/firebaseconfig";
interface FacultyDetailsFormProps {
  initialData: FacultyInfo;
  onSave: (data: FacultyInfo) => void;
  onCancel: () => void;
}

const FacultyDetailsForm: React.FC<FacultyDetailsFormProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<FacultyInfo>(initialData);
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMultiValueChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
    fieldName:
      | "subjectsHandling"
      | "educationalQualifications"
      | "specialSkills"
  ) => {
    const { value } = e.target;
    // Allow both comma and newline as separators for better UX
    const items = value
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter((item) => item !== "");
    setFormData((prev) => ({ ...prev, [fieldName]: items }));
  };
  const currentUserHere = currentUser();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const itemDocRef = doc(db, String(currentUserHere?.email), String(currentUID));
    await setDoc(itemDocRef, { ...formData });
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-50">
          Edit Faculty Details
        </h1>
        <p className="text-lg text-gray-300 mt-2">
          Update the information below and click save.
        </p>
      </header>

      <div className="max-w-5xl mx-auto">
        <FormSection title="Basic Information">
          <InputField
            label="Full Name"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <InputField
            label="Date of Birth"
            id="dob"
            name="dob"
            type="date"
            value={formData.dob}
            onChange={handleChange}
            required
          />
          <SelectField
            label="Gender"
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            options={GENDERS}
            required
          />
          <InputField
            label="Email ID"
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <InputField
            label="Password for ID"
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </FormSection>

        <FormSection title="Contact Details">
          <InputField
            label="Phone Number"
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <TextareaField
            label="Permanent Address"
            id="permanentAddress"
            name="permanentAddress"
            value={formData.permanentAddress}
            onChange={handleChange}
            required
            className="md:col-span-2"
          />
          <TextareaField
            label="Current Address"
            id="currentAddress"
            name="currentAddress"
            value={formData.currentAddress}
            onChange={handleChange}
            required
            className="md:col-span-2"
          />
        </FormSection>

        <FormSection title="Professional Information">
          <SelectField
            label="Department"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            options={DEPARTMENTS}
            required
          />
          <SelectField
            label="Designation"
            id="designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            options={DESIGNATIONS}
            required
          />
          <InputField
            label="Date of Joining"
            id="dateOfJoining"
            name="dateOfJoining"
            type="date"
            value={formData.dateOfJoining}
            onChange={handleChange}
            required
          />
          <InputField
            label="Employee ID"
            id="employeeId"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            required
          />
          <TextareaField
            label="Subjects Handling (one per line)"
            id="subjectsHandling"
            name="subjectsHandling"
            value={formData.subjectsHandling.join("\n")}
            onChange={(e) => handleMultiValueChange(e, "subjectsHandling")}
            className="md:col-span-2"
          />
        </FormSection>

        <FormSection title="Qualification & Experience">
          <SelectField
            label="Teaching Experience"
            id="teachingExperience"
            name="teachingExperience"
            value={formData.teachingExperience}
            onChange={handleChange}
            options={TEACHING_EXPERIENCE_YEARS}
          />
          <SelectField
            label="Industry Experience"
            id="industryExperience"
            name="industryExperience"
            value={formData.industryExperience}
            onChange={handleChange}
            options={INDUSTRY_EXPERIENCE_YEARS}
          />
          <TextareaField
            label="Previous Institutions"
            id="previousInstitutions"
            name="previousInstitutions"
            value={formData.previousInstitutions}
            onChange={handleChange}
            className="md:col-span-2"
          />
          <TextareaField
            label="Educational Qualifications (one per line)"
            id="educationalQualifications"
            name="educationalQualifications"
            value={formData.educationalQualifications
              .map(
                (qual) =>
                  QUALIFICATION_TYPES.find((q) => q.value === qual)?.label ||
                  qual
              )
              .join("\n")}
            onChange={(e) => {
              const values = e.target.value
                .split("\n")
                .map(
                  (label) =>
                    QUALIFICATION_TYPES.find((q) => q.label === label.trim())
                      ?.value || label.trim()
                )
                .filter(Boolean);
              setFormData((prev) => ({
                ...prev,
                educationalQualifications: values,
              }));
            }}
            className="md:col-span-2"
          />
        </FormSection>

        <FormSection title="Identity & Bank Details">
          <InputField
            label="Aadhaar Number"
            id="aadhaarNumber"
            name="aadhaarNumber"
            value={formData.aadhaarNumber}
            onChange={handleChange}
          />
          <InputField
            label="Bank Name"
            id="bankName"
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
          />
          <InputField
            label="Account Number"
            id="accountNumber"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
          />
          <InputField
            label="IFSC Code"
            id="ifscCode"
            name="ifscCode"
            value={formData.ifscCode}
            onChange={handleChange}
          />
        </FormSection>

        <FormSection title="Other Details">
          <InputField
            label="Emergency Contact Name"
            id="emergencyContactName"
            name="emergencyContactName"
            value={formData.emergencyContactName}
            onChange={handleChange}
          />
          <InputField
            label="Emergency Contact Phone"
            id="emergencyContactPhone"
            name="emergencyContactPhone"
            value={formData.emergencyContactPhone}
            onChange={handleChange}
          />
          <SelectField
            label="Blood Group"
            id="bloodGroup"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            options={BLOOD_GROUPS}
          />
          <TextareaField
            label="Skills / Achievements (one per line)"
            id="specialSkills"
            name="specialSkills"
            value={formData.specialSkills.join("\n")}
            onChange={(e) => handleMultiValueChange(e, "specialSkills")}
            className="md:col-span-2"
          />
        </FormSection>
      </div>

      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          type="submit"
          className="btn save-button"
          aria-label="Save changes"
        >
          Save Changes
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="btn cancel-button"
          aria-label="Cancel editing"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default FacultyDetailsForm;
