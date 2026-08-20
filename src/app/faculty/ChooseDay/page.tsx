"use client";

import React, { useState, useMemo, useCallback } from "react";
import { YEARS, DEPARTMENTS, SECTIONS } from "./constants";
import { useRouter } from "next/navigation";
import CustomSelect from "@/components/Faculty/ChooseMonth/ChooseMonth";
import "./ChooseDay.css";

const BackArrowIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className || "w-5 h-5"}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
    />
  </svg>
);

const ChooseDayPage: React.FC = () => {
  const [year, setYear] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [section, setSection] = useState<string>("");
  const router = useRouter();

  const departmentOptions = useMemo(() => {
    return DEPARTMENTS.map((dep) => ({
      value: dep,
      label: `${dep}`,
    }));
  }, []);

  const yearOptions = useMemo(() => {
    return YEARS.map((y) => ({ value: y, label: `Year ${y}` }));
  }, []);

  const sectionOptions = useMemo(() => {
    return SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }));
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      router.push(
        `/faculty/ChooseDay/TodayAttendance?year=${encodeURIComponent(
          year
        )}&department=${encodeURIComponent(
          department
        )}&section=${encodeURIComponent(section)}`
      );
    },
    [year, department, section, router]
  );

  const isFormValid = useMemo(
    () => year && department && section,
    [year, department, section]
  );

  return (
    <div className="app-container">
      <div className="card-wrapper">
        <div className="card">
          <div className="mb-6">
            <a
              href="/faculty"
              className="inline-flex items-center gap-2 text-cyan-400 hover:text-white mb-4 px-3 py-1.5 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 border border-slate-700/80 transition-all text-sm font-semibold shadow-sm"
              aria-label="Back to Faculty Portal"
            >
              <BackArrowIcon />
              <span>Back to Faculty</span>
            </a>
            <div className="text-center">
              <h1 className="card-title text-2xl md:text-3xl font-bold">
                CHOOSE INFORMATIONS
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                Select academic parameters to mark or view attendance
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="form">
            <CustomSelect
              id="year-select"
              label="Choose Year"
              value={year}
              onChange={setYear}
              options={yearOptions}
              placeholder="Select a Year"
            />

            <CustomSelect
              id="department-select"
              label="Choose Department"
              value={department}
              onChange={setDepartment}
              options={departmentOptions}
              placeholder="Select a Department"
            />

            <CustomSelect
              id="section-select"
              label="Choose Section"
              value={section}
              onChange={setSection}
              options={sectionOptions}
              placeholder="Select a Section"
            />

            <div className="submit-button-container">
              <button
                type="submit"
                disabled={!isFormValid}
                className="submit-button"
              >
                Confirm Selection
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChooseDayPage;