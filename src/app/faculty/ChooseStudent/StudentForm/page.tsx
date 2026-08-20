"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { StudentInfo, initialStudentState } from "@/types/student.types";
import {
  BLOOD_GROUPS,
  DEPARTMENTS,
  GENDERS,
  ADDITIONAL_CATEGORIES,
  ACADEMIC_YEARS,
  STUDENT_YEARS,
} from "@/constants";
import { ROUTES, STORAGE_KEYS } from "@/constants/routes";
import { StudentService } from "@/services/student.service";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { TextareaField } from "@/components/ui/TextareaField";
import { FormSection } from "@/components/ui/FormSection";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { CheckboxGroup } from "@/components/ui/CheckboxGroup";
import { Button } from "@/components/ui/Button";
import "./StudentForm.css";

const BackArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
    />
  </svg>
);

const FacultyStudentEnrollmentPage: React.FC = () => {
  const [collecEmail, setCollecEmail] = useState<string>("");
  const [formData, setFormData] = useState<StudentInfo>(initialStudentState);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const email = localStorage.getItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL);
      if (email) {
        setCollecEmail(email);
        setFormData((prev) => ({ ...prev, schoolEmail: email }));
      }
    }
  }, []);

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      const { name, value } = e.target;

      if (name.includes(".")) {
        const [parent, child] = name.split(".");
        setFormData((prev) => ({
          ...prev,
          [parent]: {
            ...(prev[parent as keyof StudentInfo] as object),
            [child]: value,
          },
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    },
    []
  );

  const handleRadioChange = useCallback((name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleCheckboxChange = useCallback(
    (name: string, value: string, checked: boolean) => {
      const [parent, child] = name.split(".");

      setFormData((prev) => {
        const parentState = prev[parent as keyof StudentInfo] as {
          [key: string]: any;
        };
        const oldCategories = (parentState[child] as string[]) || [];
        const newCategories = checked
          ? [...oldCategories, value]
          : oldCategories.filter((cat) => cat !== value);

        return {
          ...prev,
          [parent]: {
            ...parentState,
            [child]: newCategories,
          },
        };
      });
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveEmail =
      collecEmail ||
      (typeof window !== "undefined"
        ? localStorage.getItem(STORAGE_KEYS.FACULTY_SCHOOL_EMAIL)
        : "") ||
      "admin@gmail.com";

    if (!effectiveEmail) {
      alert("College Email not found. Please log in as faculty first.");
      return;
    }

    setLoading(true);
    try {
      await StudentService.addStudent(effectiveEmail, {
        ...formData,
        schoolEmail: effectiveEmail,
      });
      alert("Student details submitted successfully!");
      router.push(ROUTES.FACULTY.ROOT);
    } catch (err: any) {
      alert("Error submitting student: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="form-container w-full max-w-4xl mx-auto p-6 sm:p-8 lg:p-10">
        <div className="relative mb-8">
          <a href="/faculty/ChooseStudent">
            <button
              type="button"
              className="absolute top-0 left-0 text-cyan-300 flex items-center gap-2 hover:text-white transition-colors duration-300 font-bold text-lg p-2 rounded-lg hover:bg-white/10"
            >
              <BackArrowIcon className="w-7 h-7" />
              <span>Back</span>
            </button>
          </a>
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white tracking-wider bg-gradient-to-r from-sky-400 to-[#4fdee5] bg-clip-text text-transparent">
              Student Enrollment Form
            </h1>
            <p className="text-slate-300 text-sm mt-2">
              Institution Collection: <span className="text-[#4fdee5] font-mono">{collecEmail || "admin@gmail.com"}</span>
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <FormSection title="Student's Details">
            <InputField
              label="Barcode"
              name="barcode"
              value={formData.barcode}
              onChange={handleChange}
              required
            />
            <InputField
              label="Register No (Reg No)"
              name="regNo"
              value={formData.regNo}
              onChange={handleChange}
              placeholder="e.g., 310124104027"
              required
            />
            <InputField
              label="EMIS No"
              name="emisNo"
              value={formData.emisNo}
              onChange={handleChange}
              required
            />
            <InputField
              label="UMIS No (Optional)"
              name="umisNo"
              value={formData.umisNo || ""}
              onChange={handleChange}
            />

            <InputField
              label="Student's Full Name"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              required
              className="md:col-span-2"
            />
            <InputField
              label="Section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              placeholder="e.g., A"
              required
            />
            <SelectField
              label="Year"
              name="studentYear"
              value={formData.studentYear}
              onChange={handleChange}
              options={STUDENT_YEARS}
              required
            />
            <InputField
              label="Email ID"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <InputField
              label="Date of Birth (Login Password)"
              name="dob"
              type="date"
              value={formData.dob}
              onChange={handleChange}
              required
            />

            <TextareaField
              label="Residential Address"
              name="residentialAddress"
              value={formData.residentialAddress}
              onChange={handleChange}
              required
              className="md:col-span-2"
            />

            <InputField
              label="Contact Number"
              name="contactNumber"
              type="tel"
              value={formData.contactNumber}
              onChange={handleChange}
              maxLength={10}
              pattern="[0-9]{10}"
              title="Please enter a 10-digit phone number"
              required
            />
            <SelectField
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              options={GENDERS}
              required
            />
            <SelectField
              label="Blood Group"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              options={BLOOD_GROUPS}
              required
            />
            <SelectField
              label="Academic Year"
              name="academicYear"
              value={formData.academicYear}
              onChange={handleChange}
              options={ACADEMIC_YEARS}
              required
            />
            <SelectField
              label="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              options={DEPARTMENTS}
              required
              className="md:col-span-2"
            />

            <RadioGroup
              label="Student Status"
              name="studentStatus"
              options={["Day Scholar", "Hostel"]}
              selectedValue={formData.studentStatus}
              onChange={handleRadioChange}
            />
            <RadioGroup
              label="Admission Type"
              name="admissionType"
              options={["Management", "Counselling"]}
              selectedValue={formData.admissionType}
              onChange={handleRadioChange}
            />
          </FormSection>

          {formData.studentStatus === "Hostel" && (
            <FormSection title="Local Guardian's Details">
              <InputField
                label="Guardian Name"
                name="localGuardian.name"
                value={formData.localGuardian?.name || ""}
                onChange={handleChange}
                required
              />
              <InputField
                label="Guardian Contact Number"
                name="localGuardian.contactNumber"
                type="tel"
                value={formData.localGuardian?.contactNumber || ""}
                onChange={handleChange}
                maxLength={10}
                required
              />
              <TextareaField
                label="Guardian Address"
                name="localGuardian.address"
                value={formData.localGuardian?.address || ""}
                onChange={handleChange}
                required
                className="md:col-span-2"
              />
            </FormSection>
          )}

          {formData.admissionType === "Counselling" && (
            <FormSection title="Counselling Details">
              <InputField
                label="TNEA Application Number"
                name="counsellingDetails.tneaAppNo"
                value={formData.counsellingDetails?.tneaAppNo || ""}
                onChange={handleChange}
                required
                className="md:col-span-2"
              />
              <CheckboxGroup
                label="Additional Category (Optional)"
                name="counsellingDetails.additionalCategories"
                options={ADDITIONAL_CATEGORIES}
                selectedValues={
                  formData.counsellingDetails?.additionalCategories || []
                }
                onChange={handleCheckboxChange}
                className="md:col-span-2"
              />
            </FormSection>
          )}

          <FormSection title="Father's Details">
            <InputField
              label="Father's Name"
              name="father.name"
              value={formData.father.name}
              onChange={handleChange}
              required
            />
            <InputField
              label="Occupation"
              name="father.occupation"
              value={formData.father.occupation}
              onChange={handleChange}
            />
            <InputField
              label="Email ID"
              name="father.email"
              type="email"
              value={formData.father.email}
              onChange={handleChange}
            />
            <InputField
              label="Contact Number"
              name="father.contactNumber"
              type="tel"
              value={formData.father.contactNumber}
              onChange={handleChange}
              maxLength={10}
              required
            />
          </FormSection>

          <FormSection title="Mother's Details">
            <InputField
              label="Mother's Name"
              name="mother.name"
              value={formData.mother.name}
              onChange={handleChange}
              required
            />
            <InputField
              label="Occupation"
              name="mother.occupation"
              value={formData.mother.occupation}
              onChange={handleChange}
            />
            <InputField
              label="Email ID"
              name="mother.email"
              type="email"
              value={formData.mother.email}
              onChange={handleChange}
            />
            <InputField
              label="Contact Number"
              name="mother.contactNumber"
              type="tel"
              value={formData.mother.contactNumber}
              onChange={handleChange}
              maxLength={10}
              required
            />
          </FormSection>

          <div className="flex justify-center pt-6 pb-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="px-10 py-3.5 text-lg"
            >
              Enroll Student
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FacultyStudentEnrollmentPage;