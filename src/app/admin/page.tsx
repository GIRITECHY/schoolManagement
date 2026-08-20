"use client";
import React from 'react';
import PortalLayout from '@/components/PortalLayout';
import PortalButton from '@/components/PortalButton';
import "@/components/global.css";
import { StudentDetailsIcon, FacultyDetailsIcon, AnnouncementsIcon, LogoutIcon } from '@/components/Icons';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const AdminPortal: React.FC = () => {
    const router = useRouter();
    const handleLogout = () => {
        localStorage.removeItem('adminLoggedIn');
        router.replace('/adminLogin');
    }
    
    useEffect(() => {
        const isLoggedIn = typeof window !== 'undefined' && localStorage.getItem('adminLoggedIn') === 'true';
        if (!isLoggedIn) {
            router.replace('/adminLogin');
        }
    }, []);
    return (
        <PortalLayout title="Administrator Portal" gridCols="grid-cols-1 md:grid-cols-3">
            <PortalButton to='/admin/ChooseStudent' icon={<StudentDetailsIcon className="w-12 h-12 text-yellow-400" />} label="Student Details" />
            <PortalButton to='/admin/ChooseFaculty' icon={<FacultyDetailsIcon className="w-12 h-12 text-teal-400" />} label="Faculty Details" />
            <PortalButton to='/admin/Announcements' icon={<AnnouncementsIcon className="w-12 h-12 text-orange-400" />} label="Announcements" />
            <div className="flex justify-center items-center col-span-full mt-4">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="bg-[#4fdee5] text-[#11222d] font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transform hover:-translate-y-1 transition-all duration-300 shadow-[0_5px_15px_rgba(79,222,229,0.3)]"
                >
                    LOGOUT
                </button>
            </div>
        </PortalLayout>
    );
};

export default AdminPortal;
