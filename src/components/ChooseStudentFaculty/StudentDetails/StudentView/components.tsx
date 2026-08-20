import React from 'react';
import { StudentFormData } from './types';

// --- Reusable Form Components ---

interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label: string;
    error?: string;
    isTextArea?: boolean;
}

export const FloatingLabelInput: React.FC<FloatingLabelInputProps> = ({ id, label, error, isTextArea, ...props }) => {
    const InputComponent = isTextArea ? 'textarea' : 'input';
    const finalProps = {
      id,
      ...props,
      placeholder: label,
      className: `form-input ${error ? 'error' : ''}`,
      rows: isTextArea ? 3 : undefined,
    };

    return (
        <div className="input-wrapper">
            <InputComponent {...finalProps} />
            <label htmlFor={id} className="form-label">{label}</label>
            <div className="error-message">{error || ''}</div>
        </div>
    );
};


interface FloatingLabelSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    error?: string;
    children: React.ReactNode;
}
export const FloatingLabelSelect: React.FC<FloatingLabelSelectProps> = ({ id, label, error, children, ...props }) => (
    <div className="input-wrapper">
        <select id={id} {...props} className={`form-input ${error ? 'error' : ''}`} data-filled={!!props.value}>
            {children}
        </select>
        <label htmlFor={id} className="form-label">{label}</label>
        <div className="error-message">{error || ''}</div>
    </div>
);


interface CustomRadioGroupProps {
    name: string;
    label: string;
    options: string[];
    selectedValue: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}

export const CustomRadioGroup: React.FC<CustomRadioGroupProps> = ({ name, label, options, selectedValue, onChange, required }) => (
    <div className="custom-control-group">
        <label className="custom-control-label">{label}{required && <span className="required-star">*</span>}</label>
        <div className="custom-controls-container">
            {options.map(option => (
                <label key={option} className="custom-control">
                    <input
                        type="radio"
                        name={name}
                        value={option}
                        checked={selectedValue === option}
                        onChange={onChange}
                        className="form-radio"
                        required={required}
                    />
                    {option}
                </label>
            ))}
        </div>
    </div>
);

interface CustomCheckboxGroupProps {
    label: string;
    options: string[];
    selectedValues: string[];
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export const CustomCheckboxGroup: React.FC<CustomCheckboxGroupProps> = ({ label, options, selectedValues, onChange }) => (
     <div className="custom-control-group">
        <label className="custom-control-label">{label}</label>
        <div className="custom-controls-container">
            {options.map(option => (
                <label key={option} className="custom-control">
                    <input
                        type="checkbox"
                        value={option}
                        checked={false}
                        onChange={onChange}
                        className="form-checkbox"
                    />
                    {option}
                </label>
            ))}
        </div>
    </div>
);


// --- Details Page Components ---
interface DetailItemProps {
    label: string;
    value?: string | string[];
}

const DetailItem: React.FC<DetailItemProps> = ({ label, value }) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return null;
    
    const displayValue = Array.isArray(value) && value.length > 0
        ? <ul className="detail-list">{value.filter(Boolean).map((item, index) => (
    <li key={index}>{item}</li>
  ))}</ul>
        : <p className="detail-value">{value || 'N/A'}</p>;

    return (
        <div className="detail-item">
            <h3 className="detail-label">{label}</h3>
            {displayValue}
        </div>
    );
};

interface StudentDetailsPageProps {
    data: StudentFormData;
    onEdit: () => void;
    onBack: () => void;
}

export const StudentDetailsPage: React.FC<StudentDetailsPageProps> = ({ data, onEdit, onBack }) => (
    <div className="w-full max-w-4xl mx-auto">
      <div className="form-container">
        <a href="/faculty/ChooseStudent/StudentDetails">
        <button onClick={onBack} className="back-arrow-button" aria-label="Go back">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
        </button></a>
        <header className="page-header">
            <h1>Student View</h1>
        </header>
        <main>
            <div className="details-section-container">
                <div className="details-section">
                    <h2>Student's Details</h2>
        
                    <div className="form-grid">
                        <DetailItem label="Reg No" value={data.regNo} />
                        <DetailItem label="EMIS No" value={data.emisNo} />
                        <DetailItem label="UMIS No" value={data.umisNo} />
                        <DetailItem label="Student's Name" value={data.studentName} />
                        <DetailItem label="Section" value={data.section} />
                        <DetailItem label="Email ID" value={data.email} />
                        <DetailItem label="Date of Birth" value={data.dob} />
                        <DetailItem label="Contact Number" value={data.contactNumber} />
                        <DetailItem label="Gender" value={data.gender} />
                        <DetailItem label="Blood Group" value={data.bloodGroup} />
                        <DetailItem label="Academic Year" value={data.academicYear} />
                        <DetailItem label="Year" value={data.year} />
                        <DetailItem label="Department" value={data.department} />
                        <div className="form-grid-full"><DetailItem label="Residential Address" value={data.address} /></div>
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
                            <DetailItem label="TNEA Application Number" value={data.tneaApplicationNo} />
                            <DetailItem label="Additional Category" value={data.additionalCategory} />
                        </div>
                    </div>
                </div>
            )}
            {data.studentStatus === 'Hostel' && (
                <div className="details-section-container">
                    <div className="details-section">
                        <h2>Local Guardian's Details</h2>
                        <div className="form-grid">
                            <DetailItem label="Guardian's Name" value={data.localGuardian.name} />
                            <DetailItem label="Guardian's Contact" value={data.localGuardian.contact} />
                            <div className="form-grid-full"><DetailItem label="Guardian's Address" value={data.localGuardian.address} /></div>
                        </div>
                    </div>
                </div>
            )}
            <div className="details-section-container">
                <div className="details-section">
                    <h2>Parents' Details</h2>
                    <div className="form-grid">
                        <DetailItem label="Father's Name" value={data.father.name} />
                        <DetailItem label="Father's Occupation" value={data.father.occupation} />
                        <DetailItem label="Father's Email ID" value={data.father.email} />
                        <DetailItem label="Father's Contact" value={data.father.contactNumber} />
                        <DetailItem label="Mother's Name" value={data.mother.name} />
                        <DetailItem label="Mother's Occupation" value={data.mother.occupation} />
                        <DetailItem label="Mother's Email ID" value={data.mother.email} />
                        <DetailItem label="Mother's Contact" value={data.mother.contactNumber} />
                    </div>
                </div>
            </div>

            <div className="mt-8 flex justify-center">
                <button onClick={onEdit} className="btn submit-button">
                    Edit Details
                </button>
            </div>
        </main>
      </div>
    </div>
);

// --- Student Enrollment Form Component ---
export const StudentEnrollmentForm: React.FC<{
    initialData: StudentFormData;
    onSubmit: (data: StudentFormData) => void;
    onCancel: () => void;
}> = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = React.useState(initialData);
    
    const academicYears = Array.from({ length: (2050 - 2020) + 1 }, (_, i) => {
        const startYear = 2020 + i;
        return `${startYear}-${startYear + 4}`;
    });
    
    const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  // Check for nested fields (like father.name, mother.email, etc.)
  if (name.includes(".")) {
    const [parent, child] = name.split(".");

    setFormData((prev) => ({
      ...prev,
      [parent]: {
         ...(prev as any)[parent], 
        [child]: value,
      },
    }));
  } else {
    // Normal flat fields
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};

   const handleGuardianChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    localGuardian: {
      ...(prev as any).localGuardian, // ✅ safe spread with cast
      [name]: value,
    },
  }));
};

const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const { value, checked } = e.target;

  setFormData((prev) => {
    const currentCategories = prev.additionalCategory || [];

    if (checked) {
      return {
        ...prev,
        additionalCategory: [...currentCategories, value],
      };
    } else {
      return {
        ...prev,
        additionalCategory: currentCategories.filter((cat) => cat !== value),
      };
    }
  });
};


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };
    
    return (
     <div className="w-full max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="form-container" noValidate>
             <button type="button" onClick={onCancel} className="back-arrow-button" aria-label="Go back">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
            </button>
            <header className="page-header">
                <h1>Edit Student Details</h1>
                <p>Update the student's information below and save the changes.</p>
            </header>
            <main>
    {/* Student Details */}
    <div className="form-section-container">
      <div className="form-section">
        <h2>Student's Details</h2>
        <div className="form-grid">
          <FloatingLabelInput label="Reg No" name="regNo" value={formData.regNo} onChange={handleChange} required />
          <FloatingLabelInput label="EMIS No" name="emisNo" value={formData.emisNo} onChange={handleChange} required />
          <FloatingLabelInput label="UMIS No" name="umisNo" value={formData.umisNo} onChange={handleChange} />
          <FloatingLabelInput label="Student's Name" name="studentName" value={formData.studentName} onChange={handleChange} required />
          <FloatingLabelInput label="Section" name="section" value={formData.section} onChange={handleChange} required />
          <FloatingLabelInput label="Email ID" name="email" value={formData.email} onChange={handleChange} type="email" required />
          <FloatingLabelInput label="Date of Birth" name="dob" value={formData.dob} onChange={handleChange} type="date" required />
          <FloatingLabelInput label="Contact Number" name="contactNumber" value={formData.contactNumber} onChange={handleChange} type="tel" maxLength={10} required />
          <FloatingLabelInput label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required />
          <FloatingLabelInput label="Department" name="department" value={formData.department} onChange={handleChange} required />

          <FloatingLabelSelect label="Academic Year" name="academicYear" value={formData.academicYear} onChange={handleChange} required>
            <option value="" disabled>Select Year</option>
            {academicYears.map(year => <option key={year} value={year}>{year}</option>)}
          </FloatingLabelSelect>

          <FloatingLabelSelect label="Year" name="year" value={formData.year} onChange={handleChange} required>
            <option value="" disabled>Select Year</option>
            <option value="I">I</option>
            <option value="II">II</option>
            <option value="III">III</option>
            <option value="IV">IV</option>
          </FloatingLabelSelect>

          <div className="form-grid-full">
            <FloatingLabelInput label="Residential Address" name="address" value={formData.address} onChange={handleChange} required isTextArea />
          </div>

          <div className="form-grid-full">
            <CustomRadioGroup label="Gender" name="gender" options={['Male', 'Female', 'Other']} selectedValue={formData.gender} onChange={handleChange} required />
          </div>

          <div className="form-grid-full">
            <CustomRadioGroup label="Student Status" name="studentStatus" options={['Hostel', 'Day Scholar']} selectedValue={formData.studentStatus} onChange={handleChange} required />
          </div>

          <div className="form-grid-full">
            <CustomRadioGroup label="Admission Type" name="admissionType" options={['Counselling', 'Management']} selectedValue={formData.admissionType} onChange={handleChange} required />
          </div>
        </div>
      </div>
    </div>

    {/* Counselling Details */}
    {formData.admissionType === 'Counselling' && (
      <div className="form-section-container">
        <div className="form-section">
          <h2>Counselling Details</h2>
          <div className="form-grid">
            <FloatingLabelInput label="TNEA Application Number" name="tneaApplicationNo" value={formData.tneaApplicationNo} onChange={handleChange} />
            <div className="form-grid-full">
              <CustomCheckboxGroup
                label="Additional Category"
                options={['First Graduate', '7.5% Reservation', 'Ex-Servicemen', 'Sports Quota']}
                selectedValues={formData.additionalCategory}
                onChange={handleCheckboxChange}
              />
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Local Guardian */}
    {formData.studentStatus === 'Hostel' && (
      <div className="form-section-container">
        <div className="form-section">
          <h2>Local Guardian's Details</h2>
          <div className="form-grid">
            <FloatingLabelInput label="Guardian's Name" name="localGuardian.name" value={formData.localGuardian.name} onChange={handleChange} />
            <FloatingLabelInput label="Guardian's Contact" name="localGuardian.contact" value={formData.localGuardian.contact} onChange={handleChange} type="tel" maxLength={10} />
            <div className="form-grid-full">
              <FloatingLabelInput label="Guardian's Address" name="localGuardian.address" value={formData.localGuardian.address} onChange={handleChange} isTextArea />
            </div>
          </div>
        </div>
      </div>
    )}

    {/* Parents */}
    <div className="form-section-container">
      <div className="form-section">
        <h2>Parents' Details</h2>
        <div className="form-grid">
          <FloatingLabelInput label="Father's Name" name="father.name" value={formData.father.name} onChange={handleChange} required />
          <FloatingLabelInput label="Father's Occupation" name="father.occupation" value={formData.father.occupation} onChange={handleChange} required />
          <FloatingLabelInput label="Father's Email ID" name="father.email" value={formData.father.email} onChange={handleChange} type="email" />
          <FloatingLabelInput label="Father's Contact" name="father.contactNumber" value={formData.father.contactNumber} onChange={handleChange} type="tel" maxLength={10} required />

          <FloatingLabelInput label="Mother's Name" name="mother.name" value={formData.mother.name} onChange={handleChange} required />
          <FloatingLabelInput label="Mother's Occupation" name="mother.occupation" value={formData.mother.occupation} onChange={handleChange} required />
          <FloatingLabelInput label="Mother's Email ID" name="mother.email" value={formData.mother.email} onChange={handleChange} type="email" />
          <FloatingLabelInput label="Mother's Contact" name="mother.contactNumber" value={formData.mother.contactNumber} onChange={handleChange} type="tel" maxLength={10} required />
        </div>
      </div>
    </div>

    {/* Submit */}
    <div className="mt-8 flex justify-center">
      <button type="submit" className="btn submit-button">Save Changes</button>
    </div>
  </main>
        </form>
     </div>
    );
};