import React, { useRef, useState, useCallback } from 'react';

interface CustomFileInputProps {
  id: string;
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
}

const CustomFileInput: React.FC<CustomFileInputProps> = ({ id, label, file, onChange }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onChange(e.target.files[0]);
    }
  };

  const handleClearFile = () => {
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  // FIX: Updated the event type to React.DragEvent<HTMLDivElement> to match the element it's attached to.
  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  // FIX: Updated the event type to React.DragEvent<HTMLDivElement> to match the element it's attached to.
  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  // FIX: Updated the event type to React.DragEvent<HTMLDivElement> to match the element it's attached to.
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  // FIX: Updated the event type to React.DragEvent<HTMLDivElement> to match the element it's attached to.
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onChange(e.dataTransfer.files[0]);
      if (inputRef.current) {
        inputRef.current.files = e.dataTransfer.files;
      }
    }
  }, [onChange]);

  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div
        className={`file-dropzone-container ${file ? 'has-file' : ''}`}
        onClick={() => !file && inputRef.current?.click()}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id={id}
          ref={inputRef}
          onChange={handleFileChange}
          className="file-input-hidden"
          accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        />
        {!file ? (
          <label htmlFor={id} className={`file-dropzone-label ${isDragging ? 'dragging' : ''}`}>
            <div className="file-dropzone-prompt">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33 3 3 0 013.758 3.848A3.752 3.752 0 0118 19.5H6.75z" />
              </svg>
              <p><span>Click to upload</span> or drag and drop</p>
              <p className="file-type-info">PDF, DOCX, PNG, JPG</p>
            </div>
          </label>
        ) : (
          <div className="file-display">
            <div className="file-info">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <span className="file-name">{file.name}</span>
            </div>
            <button type="button" onClick={handleClearFile} className="file-clear-button" aria-label="Remove file">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomFileInput;