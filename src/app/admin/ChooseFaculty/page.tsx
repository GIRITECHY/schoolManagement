"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/ChooseFaculty/Header';
import ActionCard from '@/components/ChooseFaculty/ActionCard';

import './choose.css';
const App: React.FC = () => {
  const router = useRouter();
  useEffect(() => {
          const isLoggedIn = typeof window !== 'undefined' && localStorage.getItem('adminLoggedIn') === 'true';
          if (!isLoggedIn) {
              router.replace('/adminLogin');
          }
      }, []);
  return (
    <div className="app-container">
      <div className="content-wrapper">
        <Header />
        <main className="main-content">
          <div className="title-container">
            <h1 className="main-title">
              Faculty Portal
            </h1>
          </div>

          <div className="cards-grid">
            <a href='/admin/ChooseFaculty/FacultyDetails'>
            <ActionCard 
              icon="🔎"
              title=" View (or) Edit faculty"
              description="Browse the directory of all current faculty members."
            /></a>
            <a href='/admin/ChooseFaculty/FacultyForm'><ActionCard 
              icon="✍️"
              title=" Add Faculty"
              description="Add a new faculty member to the directory."
            /></a>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;