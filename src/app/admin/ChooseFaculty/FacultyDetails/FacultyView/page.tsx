"use client";
export const dynamic = "force-dynamic";
import { useState, useEffect } from "react";
import { FacultyInfo, Gender } from "./types";
import "./FacultyView.css";
import FacultyDetailsView from "@/components/FacultyDetails/FacultyView/FacultyDetailsView";
import FacultyDetailsForm from "@/components/FacultyDetails/FacultyView/FacultyDetailsForm";
import { useSearchParams } from "next/navigation";
import {
  getDoc,
  doc,
} from "firebase/firestore";
import { db, currentUser } from "@/utils/firebase/firebaseconfig";
const staticFacultyData: FacultyInfo = {
  role:"",
  schoolEmail:"",
  fullName: "",
  dob: "",
  gender: "",
  email: "",
  password: "",
  phone: "",
  permanentAddress: "",
  currentAddress: "",
  department: "",
  designation: "",
  dateOfJoining: "",
  employeeId: "",
  subjectsHandling: [""],
  educationalQualifications: [""],
  teachingExperience: "",
  industryExperience: "",
  previousInstitutions: "",
  aadhaarNumber: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  emergencyContactName: "",
  emergencyContactPhone: "",
  bloodGroup: "",
  specialSkills: [""],
};

const App: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [facultyData, setFacultyData] = useState<FacultyInfo | undefined>(
    undefined
  );
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const [collecEmail, setCollecEmail] = useState<string | null>(null);
  const currentUserHere = currentUser();
useEffect(() => {
  if (currentUserHere) {
    setCollecEmail(currentUserHere.email);
  }
}, [currentUserHere]);
  useEffect(() => {
    if (!currentUID) {
      setFacultyData(staticFacultyData);
    }
    const fetchItems = async () => {
      try {
        const docRef = doc(db, String(collecEmail), String(currentUID));
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const fullData: FacultyInfo = {
            role: "faculty",
            schoolEmail:String(collecEmail),
            fullName: docSnap.data().fullName as string,
            dob: docSnap.data().dob as string,
            gender: docSnap.data().gender,
            email: docSnap.data().email as string,
            password: docSnap.data().password as string,
            phone: docSnap.data().phone as string,
            permanentAddress: docSnap.data().permanentAddress as string,
            currentAddress: docSnap.data().currentAddress as string,
            department: docSnap.data().department,
            designation: docSnap.data().designation as string,
            dateOfJoining: docSnap.data().dateOfJoining as string,
            employeeId: docSnap.data().employeeId as string,
            subjectsHandling: docSnap.data().subjectsHandling as string[],
            educationalQualifications: docSnap.data()
              .educationalQualifications as string[],
            teachingExperience: docSnap.data().teachingExperience as string,
            industryExperience: docSnap.data().industryExperience as string,
            previousInstitutions: docSnap.data().previousInstitutions as string,
            aadhaarNumber: docSnap.data().aadhaarNumber as string,
            bankName: docSnap.data().bankName as string,
            accountNumber: docSnap.data().accountNumber as string,
            ifscCode: docSnap.data().ifscCode as string,
            emergencyContactName: docSnap.data().emergencyContactName as string,
            emergencyContactPhone: docSnap.data()
              .emergencyContactPhone as string,
            bloodGroup: docSnap.data().bloodGroup as string,
            specialSkills: docSnap.data().specialSkills as string[],
          };
          setFacultyData(fullData);
          return docSnap.data();
        } else {
          return null;
        }
      } catch (error) {
        console.error("Error fetching faculty:", error);
      }
    };
    fetchItems();
  },[collecEmail]);
  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async(updatedData: FacultyInfo) => {
    setFacultyData(updatedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 form-container">
      <a href="/admin/ChooseFaculty/FacultyDetails"><button
        onClick={isEditing ? handleCancel : () => {}}
        className="back-arrow-button"
        aria-label="Go back"
        title={isEditing ? "Cancel editing" : "Back"}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
      </button></a>

      {facultyData ? (
        isEditing ? (
          <FacultyDetailsForm
            initialData={facultyData}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <FacultyDetailsView data={facultyData} onEdit={handleEdit} />
        )
      ) : (
        <div className="text-center text-lg text-gray-500">
          Loading faculty details...
        </div>
      )}
    </div>
  );
};

import { Suspense } from "react";

const FacultyViewWrapper: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <App />
    </Suspense>
  );
};

export default FacultyViewWrapper;

