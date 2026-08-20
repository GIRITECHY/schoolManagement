"use client";

import React from 'react';
import PortalLayout from '@/components/PortalLayout';
import PortalButton from '@/components/PortalButton';
import {
  UserIcon,
  MonthAttendanceIcon,
  FeeDetailsIcon,
  ExamScheduleIcon,
  AcademicScheduleIcon,
  AnnouncementsIcon,
  LogoutIcon,
} from '@/components/Icons';
import "@/components/global.css";

const FacultyPortal: React.FC = () => {
  return (
    <PortalLayout title="Faculty Portal">
      <PortalButton
        to="/faculty/ChooseStudent"
        icon={<UserIcon className="w-12 h-12 text-blue-400" />}
        label="Student Details"
      />
      <PortalButton
        to="/faculty/ChooseDay"
        icon={<MonthAttendanceIcon className="w-12 h-12 text-red-400" />}
        label="Students Today Attendance"
      />
      <PortalButton
        to="/faculty/ChooseMonth"
        icon={<FeeDetailsIcon className="w-12 h-12 text-yellow-400" />}
        label="Student Month Wise Attendance"
      />
      <PortalButton
        to="/faculty/ExamSchedule"
        icon={<ExamScheduleIcon className="w-12 h-12 text-purple-400" />}
        label="Exam Schedule"
      />
      <PortalButton
        to="/faculty/ChooseTable"
        icon={<AcademicScheduleIcon className="w-12 h-12 text-teal-400" />}
        label="Academic Schedule & Time Table"
      />
      <PortalButton
        to="/faculty/Announcement"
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

export default FacultyPortal;
