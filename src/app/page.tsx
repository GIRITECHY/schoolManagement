import React from "react";
import { UserIcon, FacultyIcon, AdminIcon, ParentIcon, SubjectAttendanceIcon } from "@/components/common/Icons";
import { PortalCard } from "@/components/common/PortalCard";
import { ROUTES } from "@/constants/routes";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-[#4fdee5] selection:text-[#0b141a]">
      {/* Header */}
      <header className="py-12 bg-gradient-to-r from-slate-900 via-sky-950 to-indigo-950 text-white shadow-2xl border-b border-cyan-500/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto text-center px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
            Smart Education Platform
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent max-w-4xl mx-auto">
            Automated Student Attendance Monitoring & Analytics System
          </h1>
          <p className="mt-4 text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
            Enterprise multi-role campus management for Administrators, Faculty, Students, and Parents.
          </p>
        </div>
      </header>

      {/* Main Portals Grid */}
      <main className="container mx-auto px-4 py-12 flex-grow max-w-7xl">
        {/* Top Row: 4 Main Portals in a single row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <PortalCard
            icon={<UserIcon />}
            title="Students Portal"
            description="Access student profiles, subject attendance records, timetables, and academic reports."
            to={ROUTES.STUDENT.LOGIN}
            color="blue"
          />
          <PortalCard
            icon={<FacultyIcon />}
            title="Faculty Portal"
            description="Manage student records, mark daily attendance, and publish academic announcements."
            to={ROUTES.FACULTY.LOGIN}
            color="green"
          />
          <PortalCard
            icon={<AdminIcon />}
            title="Administrator Portal"
            description="Oversee faculty staff, manage departments, student directories, and institutional notices."
            to={ROUTES.ADMIN.LOGIN}
            color="purple"
          />
          <PortalCard
            icon={<ParentIcon />}
            title="Parents Access"
            description="Monitor child's live attendance progress, academic performance, and college updates."
            to={ROUTES.PARENT.LOGIN}
            color="pink"
          />
        </div>

        {/* Bottom Row: ID Card Scanner centered */}
        <div className="flex justify-center mt-8">
          <div className="w-full max-w-sm">
            <PortalCard
              icon={<SubjectAttendanceIcon />}
              title="ID Card Scanner"
              description="High-speed barcode scanner for automated real-time student attendance recording."
              to={ROUTES.SCAN}
              color="blue"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 border-t border-slate-800 text-slate-400 text-center">
        <div className="container mx-auto px-4">
          <p className="text-sm font-medium">
            &copy; {new Date().getFullYear()} School & Campus Management System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
