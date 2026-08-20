import React from 'react';
import { PortalIcon } from './icons/PortalIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { useRouter } from 'next/navigation';
const Header: React.FC = () => {
  const router = useRouter();
  return (
    <header className="header">
      <button onClick={()=>{router.replace('/admin');}} className="header-button back-button" aria-label="Go back to Faculty Details">
        <ChevronLeftIcon />
        <span className="back-button__text">Faculty Details</span>
      </button>
      <button className="header-button portal-button" aria-label="Portal Options">
        <PortalIcon />
      </button>
    </header>
  );
};

export default Header;