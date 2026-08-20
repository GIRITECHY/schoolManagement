"use client";

export const dynamic = "force-dynamic";

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import './Announcements.css';

interface DisplayFieldProps {
  label: string;
  children: React.ReactNode;
}

const DisplayField: React.FC<DisplayFieldProps> = ({ label, children }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-teal-200/70 mb-2">{label}</label>
      <div className="bg-[#0D1A26] border border-teal-400/30 rounded-lg">
        {children}
      </div>
    </div>
  );
};

interface AnnouncementData {
  title: string;
  message: string;
  receivedFrom: string;
  attachment: string;
}

const announcementsData: AnnouncementData[] = [
  {
    title: 'Scheduled System Maintenance',
    message: 'Please be advised that our online student portal will be temporarily unavailable this Friday from 10 PM to 11 PM for scheduled maintenance.',
    receivedFrom: 'Administrator',
    attachment: 'INTERFACE FOR APP.jpg',
  },
  {
    title: 'New Library Books Available',
    message: 'Explore our latest collection of academic journals and fictional works, now available in the central library. See attached list for details.',
    receivedFrom: 'Faculty',
    attachment: 'New_Arrivals_List.pdf',
  }
];

const Announcement: React.FC<{ data: AnnouncementData }> = ({ data }) => {
  return (
    <div className="w-full max-w-2xl bg-[#172A3A] rounded-2xl border border-teal-500/30 shadow-[0_0_25px_rgba(20,184,166,0.25)] p-8 sm:p-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-teal-300 text-center tracking-widest mb-10">
        ANNOUNCEMENT
      </h1>
      
      <div className="flex flex-col items-center space-y-6">
        <DisplayField label="Title">
          <p className="text-gray-200 p-3 truncate">{data.title}</p>
        </DisplayField>

        <DisplayField label="Message">
          <p className="text-gray-200 p-3 min-h-[96px] leading-relaxed">{data.message}</p>
        </DisplayField>
        
        <DisplayField label="Received From">
          <p className="text-gray-200 p-3 font-semibold text-teal-300">{data.receivedFrom}</p>
        </DisplayField>

        <DisplayField label="Attachment">
          <div className="flex justify-between items-center p-3">
            <span className="text-gray-200 truncate pr-4">{data.attachment}</span>
            <button 
              type="button"
              onClick={() => alert(`Opening attachment: ${data.attachment}`)}
              className="flex-shrink-0 text-sm bg-transparent border border-teal-400 text-teal-400 px-4 py-1 rounded-md hover:bg-teal-400/10 hover:text-teal-300 transition-colors duration-200"
            >
              View
            </button>
          </div>
        </DisplayField>
      </div>
    </div>
  );
};

const StudentAnnouncementsContent: React.FC = () => {
  const searchParams = useSearchParams();
  const currentUID = searchParams.get("id");
  const backHref = currentUID ? `/student?id=${currentUID}` : "/student";

  return (
    <div className="bg-[#0D1A26] min-h-screen flex flex-col items-center justify-start p-4 sm:p-8 pt-12 font-sans">
      <div className="w-full max-w-2xl">
        <div className="mb-6">
          <a href={backHref}>
            <button
              type="button"
              className="bg-slate-800 hover:bg-slate-700 text-teal-300 font-semibold py-2 px-5 rounded-lg border border-teal-500/30 transition-colors duration-200 shadow-md flex items-center gap-2 text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Student Portal
            </button>
          </a>
        </div>

        <div className="space-y-8">
          {announcementsData.map((announcement, index) => (
            <Announcement key={index} data={announcement} />
          ))}
        </div>
      </div>
    </div>
  );
};

const StudentAnnouncementsPage: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <StudentAnnouncementsContent />
    </Suspense>
  );
};

export default StudentAnnouncementsPage;
