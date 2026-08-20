"use client";

import React, { Suspense } from 'react';
import PortalLayout from '@/components/PortalLayout';
import PortalButton from '@/components/PortalButton';
import {
  UserIcon,
  SubjectAttendanceIcon,
  MonthAttendanceIcon,
  ExamScheduleIcon,
  AcademicScheduleIcon,
  AnnouncementsIcon,
  LogoutIcon,
} from '@/components/Icons';
import "@/components/global.css";
import { useSearchParams } from "next/navigation";

const ParentPortal: React.FC = () => {
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const queryParam = currentUID ? `?id=${currentUID}` : "";

  return (
    <PortalLayout title="Parent Portal">
      <PortalButton
        to={`/parent/Profile${queryParam}`}
        icon={<UserIcon className="w-12 h-12 text-blue-400" />}
        label="Profile"
      />
      <PortalButton
        to={`/parent/TimeTable${queryParam}`}
        icon={<SubjectAttendanceIcon className="w-12 h-12 text-red-400" />}
        label="Class Time Table"
      />
      <PortalButton
        to={`/parent/monthwise${queryParam}`}
        icon={<MonthAttendanceIcon className="w-12 h-12 text-sky-400" />}
        label="Month wise Attendance"
      />
      <PortalButton
        to={`/parent/ExamSchedule${queryParam}`}
        icon={<ExamScheduleIcon className="w-12 h-12 text-purple-400" />}
        label="Exam Schedule"
      />
      <PortalButton
        to={`/parent/TimeTable${queryParam}`}
        icon={<AcademicScheduleIcon className="w-12 h-12 text-teal-400" />}
        label="Academic Schedule"
      />
      <PortalButton
        to={`/parent/Announcements${queryParam}`}
        icon={<AnnouncementsIcon className="w-12 h-12 text-orange-400" />}
        label="Announcements"
      />
      <PortalButton
        icon={
          <div className="flex flex-col items-center">
            <span className="text-xs">END</span>
            <LogoutIcon className="w-8 h-8 text-gray-400 mt-1" />
          </div>
        }
        label="Logout"
        to="/"
        className="col-start-1 col-end-3 md:col-start-2 md:col-end-3"
      />
    </PortalLayout>
  );
};

const ParentPortalWrapper: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <ParentPortal />
    </Suspense>
  );
};

export default ParentPortalWrapper;
