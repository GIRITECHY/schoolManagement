"use client";
import React, { useState, useMemo, useCallback } from 'react';
import { YEARS, DEPARTMENTS } from './constants';
import CustomSelect from '@/components/Faculty/ChooseTable/TimeTable/ViewTable/CustomSelect';
import './ViewTable.css';

const App: React.FC = () => {
  const [year, setYear] = useState<string>('');
  const [department, setDepartment] = useState<string>('');

  const departmentOptions = useMemo(() => {
    return DEPARTMENTS.map(dep => ({
      value: dep.short,
      label: `${dep.short} - ${dep.full}`
    }));
  }, []);

  const yearOptions = useMemo(() => {
    return YEARS.map(y => ({ value: y, label: `Year ${y}`}));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    // Submission logic can be added here in the future
  }, []);

  const isFormValid = useMemo(() => year && department, [year, department]);

  return (
    <div className="app-container">
      <div className="card-wrapper animate-slide-in-up">
        <div className="card">
          <div className="card-header">
            <h1 className="card-title">
              Time Table
            </h1>
            <p className="card-subtitle">
              Select your year and department to view the time table.
            </p>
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
            
            <div className="submit-button-container">
              <button
                type="submit"
                disabled={!isFormValid}
                className="submit-button"
              >
                View
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default App;