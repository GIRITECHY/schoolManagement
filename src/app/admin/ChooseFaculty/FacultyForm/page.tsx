"use client";

import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { FacultyInfo, initialFacultyState } from "@/types/faculty.types";
import {
  GENDERS,
  DESIGNATIONS,
  BLOOD_GROUPS,
  TEACHING_EXPERIENCE_YEARS,
  INDUSTRY_EXPERIENCE_YEARS,
} from "@/constants/faculty";
import { DEPARTMENTS } from "@/constants/academic";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/hooks/useAuth";
import { FacultyService } from "@/services/faculty.service";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { FormSection } from "@/components/ui/FormSection";
import { Button } from "@/components/ui/Button";
import "./style.css";

const AdminFacultyFormPage: React.FC = () => {
  const [formData, setFormData] = useState<FacultyInfo>(initialFacultyState);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useAuth();
  const router = useRouter();

  const collecEmail = user?.email || "";

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const { name, value } = e.target;

      if (name === "phone" || name === "emergencyContactPhone") {
        const numericValue = value.replace(/[^0-9]/g, "").slice(0, 10);
        setFormData((prev) => ({ ...prev, [name]: numericValue }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    },
    []
  );

  const handleSubjectChange = useCallback(
    (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
      const newSubjects = [...formData.subjectsHandling];
      newSubjects[index] = e.target.value;
      setFormData((prev) => ({ ...prev, subjectsHandling: newSubjects }));
    },
    [formData.subjectsHandling]
  );

  const handleAddSubject = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      subjectsHandling: [...prev.subjectsHandling, ""],
    }));
  }, []);

  const handleRemoveSubject = useCallback(
    (index: number) => {
      if (formData.subjectsHandling.length > 1) {
        const newSubjects = formData.subjectsHandling.filter(
          (_, i) => i !== index
        );
        setFormData((prev) => ({ ...prev, subjectsHandling: newSubjects }));
      }
    },
    [formData.subjectsHandling]
  );

  const handleSkillChange = useCallback(
    (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
      const newSkills = [...formData.specialSkills];
      newSkills[index] = e.target.value;
      setFormData((prev) => ({ ...prev, specialSkills: newSkills }));
    },
    [formData.specialSkills]
  );

  const handleAddSkill = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      specialSkills: [...prev.specialSkills, ""],
    }));
  }, []);

  const handleRemoveSkill = useCallback(
    (index: number) => {
      if (formData.specialSkills.length > 1) {
        const newSkills = formData.specialSkills.filter((_, i) => i !== index);
        setFormData((prev) => ({ ...prev, specialSkills: newSkills }));
      }
    },
    [formData.specialSkills]
  );

  const handleQualificationChange = useCallback(
    (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
      const newQualifications = [...formData.educationalQualifications];
      newQualifications[index] = e.target.value;
      setFormData((prev) => ({
        ...prev,
        educationalQualifications: newQualifications,
      }));
    },
    [formData.educationalQualifications]
  );

  const handleAddQualification = useCallback(() => {
    setFormData((prev) => ({
      ...prev,
      educationalQualifications: [...prev.educationalQualifications, ""],
    }));
  }, []);

  const handleRemoveQualification = useCallback(
    (index: number) => {
      if (formData.educationalQualifications.length > 1) {
        const newQualifications = formData.educationalQualifications.filter(
          (_, i) => i !== index
        );
        setFormData((prev) => ({
          ...prev,
          educationalQualifications: newQualifications,
        }));
      }
    },
    [formData.educationalQualifications]
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!collecEmail) {
      alert("Please log in as an administrator first.");
      return;
    }

    setLoading(true);
    try {
      await FacultyService.addFaculty(collecEmail, formData);
      setFormData(initialFacultyState);
      alert("Faculty details submitted successfully!");
      router.push(ROUTES.ADMIN.ROOT);
    } catch (err: any) {
      alert("Error submitting faculty: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 form-container min-h-screen">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-50 bg-gradient-to-r from-sky-400 to-[#4fdee5] bg-clip-text text-transparent">
          Faculty Registration
        </h1>
        <p className="text-lg text-gray-300 mt-2">
          Add new faculty member to your institution.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
        <FormSection title="Basic Information">
          <InputField
            label="Full Name"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="md:col-span-2"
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
            value={formData.password || ""}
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

          <div className="md:col-span-2">
            <label className="block mb-3 text-sm font-medium text-[#4fdee5]">
              Subjects Handling <span className="text-rose-500">*</span>
            </label>
            <div className="space-y-4">
              {formData.subjectsHandling.map((subject, index) => (
                <div key={index} className="flex items-center gap-3">
                  <InputField
                    label={`Subject #${index + 1}`}
                    id={`subject-${index}`}
                    name={`subject-${index}`}
                    value={subject}
                    onChange={(e) => handleSubjectChange(index, e)}
                    required
                    className="flex-grow"
                  />
                  {formData.subjectsHandling.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSubject(index)}
                      className="flex-shrink-0 p-2.5 bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 rounded-full transition-colors duration-200 mt-6"
                      aria-label={`Remove Subject ${index + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleAddSubject}
              >
                + Add Subject
              </Button>
            </div>
          </div>
        </FormSection>

        <FormSection title="Qualification & Experience">
          <SelectField
            label="Teaching Experience (Years)"
            id="teachingExperience"
            name="teachingExperience"
            value={formData.teachingExperience}
            onChange={handleChange}
            options={TEACHING_EXPERIENCE_YEARS}
            required
          />
          <SelectField
            label="Industry Experience (Years)"
            id="industryExperience"
            name="industryExperience"
            value={formData.industryExperience}
            onChange={handleChange}
            options={INDUSTRY_EXPERIENCE_YEARS}
          />

          <div className="md:col-span-2">
            <label className="block mb-3 text-sm font-medium text-[#4fdee5]">
              Educational Qualifications Details <span className="text-rose-500">*</span>
            </label>
            <div className="space-y-4">
              {formData.educationalQualifications.map((qualification, index) => (
                <div key={index} className="flex items-center gap-3">
                  <InputField
                    label={`Qualification #${index + 1}`}
                    id={`qualification-${index}`}
                    name={`qualification-${index}`}
                    value={qualification}
                    onChange={(e) => handleQualificationChange(index, e)}
                    required
                    className="flex-grow"
                  />
                  {formData.educationalQualifications.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveQualification(index)}
                      className="flex-shrink-0 p-2.5 bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 rounded-full transition-colors duration-200 mt-6"
                      aria-label={`Remove Qualification ${index + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleAddQualification}
              >
                + Add Qualification
              </Button>
            </div>
          </div>

          <TextareaField
            label="Previous Institutions (if any)"
            id="previousInstitutions"
            name="previousInstitutions"
            value={formData.previousInstitutions || ""}
            onChange={handleChange}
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
            required
          />
          <InputField
            label="Bank Name"
            id="bankName"
            name="bankName"
            value={formData.bankName}
            onChange={handleChange}
            required
          />
          <InputField
            label="Account Number"
            id="accountNumber"
            name="accountNumber"
            value={formData.accountNumber}
            onChange={handleChange}
            required
          />
          <InputField
            label="IFSC Code"
            id="ifscCode"
            name="ifscCode"
            value={formData.ifscCode}
            onChange={handleChange}
            required
          />
        </FormSection>

        <FormSection title="Other Details">
          <InputField
            label="Emergency Contact Name"
            id="emergencyContactName"
            name="emergencyContactName"
            value={formData.emergencyContactName}
            onChange={handleChange}
            required
          />
          <InputField
            label="Emergency Contact Phone"
            id="emergencyContactPhone"
            name="emergencyContactPhone"
            type="tel"
            value={formData.emergencyContactPhone}
            onChange={handleChange}
            required
          />
          <SelectField
            label="Blood Group"
            id="bloodGroup"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            options={BLOOD_GROUPS}
            required
          />

          <div className="md:col-span-2">
            <label className="block mb-3 text-sm font-medium text-[#4fdee5]">
              Skills / Achievements <span className="text-rose-500">*</span>
            </label>
            <div className="space-y-4">
              {formData.specialSkills.map((skill, index) => (
                <div key={index} className="flex items-center gap-3">
                  <InputField
                    label={`Skill #${index + 1}`}
                    id={`skill-${index}`}
                    name={`skill-${index}`}
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e)}
                    className="flex-grow"
                    required
                  />
                  {formData.specialSkills.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(index)}
                      className="flex-shrink-0 p-2.5 bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 rounded-full transition-colors duration-200 mt-6"
                      aria-label={`Remove Skill ${index + 1}`}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleAddSkill}
              >
                + Add Skill
              </Button>
            </div>
          </div>
        </FormSection>

        <div className="text-center mt-8 mb-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={loading}
            className="px-10 py-3.5"
          >
            Submit Faculty Details
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminFacultyFormPage;
