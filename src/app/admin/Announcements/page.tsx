"use client";

import React, { useState } from 'react';
import './Announcements.css';

const AdminAnnouncementsPage: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [sendTo, setSendTo] = useState<string>('all');
  const [fileName, setFileName] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log({
      title,
      message,
      sendTo,
      fileName,
    });
    alert('Announcement Published Successfully!');
    setTitle('');
    setMessage('');
    setFileName('');
  };

  return (
    <div className="min-h-screen bg-[#0D1A26] flex flex-col items-center justify-center p-4 font-sans text-[#E0F2F1]">
      <header className="w-full max-w-2xl mb-8">
        <div className="bg-[#1D2D3D]/50 border border-[#4FF9D8]/30 rounded-lg p-4 shadow-[0_0_20px_rgba(79,249,216,0.2)]">
          <h1 className="text-2xl font-bold text-center tracking-widest uppercase text-cyan-300">
            Administrator Portal
          </h1>
        </div>
      </header>

      <main className="w-full max-w-2xl bg-[#1D2D3D]/50 border border-[#4FF9D8]/30 rounded-xl p-8 shadow-[0_0_30px_rgba(79,249,216,0.3)]">
        <h2 className="text-xl font-bold text-center mb-8 tracking-wider uppercase">
          Create Announcement
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2 text-[#a7cce0]">
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#0D1A26] border border-[#4FF9D8]/50 rounded-md p-3 text-[#E0F2F1] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4FF9D8] focus:border-transparent transition-shadow"
              placeholder="Enter announcement headline..."
              required
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2 text-[#a7cce0]">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-[#0D1A26] border border-[#4FF9D8]/50 rounded-md p-3 text-[#E0F2F1] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4FF9D8] focus:border-transparent transition-shadow"
              placeholder="Write the full announcement message..."
              required
            />
          </div>

          <div>
            <label htmlFor="send-to" className="block text-sm font-medium mb-2 text-[#a7cce0]">
              Send to
            </label>
            <div className="relative">
              <select
                id="send-to"
                value={sendTo}
                onChange={(e) => setSendTo(e.target.value)}
                className="w-full appearance-none bg-[#0D1A26] border border-[#4FF9D8]/50 rounded-md p-3 text-[#E0F2F1] focus:outline-none focus:ring-2 focus:ring-[#4FF9D8] focus:border-transparent transition-shadow"
                required
              >
                <option value="all">All (Students, Faculty & Parents)</option>
                <option value="students">Students Only</option>
                <option value="faculty">Faculty Only</option>
                <option value="parents">Parents Only</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#4FF9D8]">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/>
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-[#a7cce0]">
              Attach File (Optional)
            </label>
            <div className="flex items-center space-x-4">
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-[#37474F] text-[#E0F2F1] py-2 px-4 rounded-lg hover:bg-[#455A64] transition-colors font-medium text-sm"
              >
                Choose file
              </label>
              <input
                id="file-upload"
                name="file-upload"
                type="file"
                className="sr-only"
                onChange={handleFileChange}
              />
              <span className="text-sm text-gray-400">
                {fileName || 'No file chosen'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end space-x-4 pt-4">
            <a href="/admin">
              <button
                type="button"
                className="px-8 py-3 bg-[#37474F] text-[#E0F2F1] font-bold rounded-lg hover:bg-[#455A64] transition-colors focus:outline-none"
              >
                BACK
              </button>
            </a>
            <button
              type="submit"
              className="px-8 py-3 bg-[#4FF9D8] text-[#0D1A26] font-bold rounded-lg hover:bg-opacity-90 transition-opacity focus:outline-none shadow-[0_0_15px_rgba(79,249,216,0.5)]"
            >
              SEND ANNOUNCEMENT
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AdminAnnouncementsPage;
