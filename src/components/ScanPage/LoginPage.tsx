import React, { useState } from 'react';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {auth} from "@/utils/firebase/firebaseconfig";
// --- Component: LoginPage ---
interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [mailId, setMailId] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setMailId(newEmail);
    if (newEmail && !newEmail.endsWith('@gmail.com')) {
      setEmailError('Please use a valid @gmail.com address.');
    } else {
      setEmailError('');
    }
  };

  const handleLoginClick = async(e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!emailError && password) {
      try {
            const userCredential = await signInWithEmailAndPassword(
              auth,
              mailId,
              password
            );
            const user = userCredential.user;
            localStorage.setItem("schoolEmail", mailId);
            onLogin();
          } catch (error: any) {
            alert("Login error: " + error);
          }
    }
  };
  const handleSignIn = async () => {
      try {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          mailId,
          password
        );
        const user = userCredential.user;
        localStorage.setItem("schoolEmail", mailId);
        onLogin();
      } catch (error: any) {
        alert("Login error: " + error);
      }
    };
  const isSignInDisabled = !mailId.endsWith('@gmail.com') || !password;

  return (
    <div className="flex items-center justify-center w-full h-full relative">
      <Link
        href="/"
        className="absolute top-6 left-6 px-4 py-2 rounded-xl font-semibold text-slate-300 hover:text-white text-xs bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 backdrop-blur-md shadow-lg transition-all"
      >
        ← Back to Home
      </Link>
      <div className="w-full max-w-md p-0.5 bg-gradient-to-br from-cyan-500/50 to-gray-800 rounded-2xl shadow-2xl">
        <div className="w-full h-full p-8 space-y-8 bg-[#1a202c] rounded-[14px]">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white tracking-wider">
              SCANNER LOGIN
            </h2>
            <p className="text-slate-400 text-xs mt-1">Sign in with your institution email</p>
          </div>
          <form className="mt-8 space-y-6">
            <div>
              <label htmlFor="mail-id" className="text-sm font-bold text-cyan-400 tracking-wide">
                COLLEGE MAIL ID
              </label>
              <input
                id="mail-id"
                name="mail-id"
                type="email"
                autoComplete="email"
                required
                value={mailId}
                onChange={handleEmailChange}
                className={`mt-2 appearance-none rounded-md relative block w-full px-3 py-3 border bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent focus:z-10 sm:text-sm transition-all duration-300 ${emailError ? 'border-red-500 focus:ring-red-500' : 'border-gray-700 focus:ring-cyan-500'}`}
                placeholder="Enter your mail ID"
              />
              {emailError && <p className="mt-2 text-sm text-red-500 animate-fade-in">{emailError}</p>}
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-bold text-cyan-400 tracking-wide">
                PASSWORD
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-700 bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent focus:z-10 sm:text-sm transition-all duration-300"
                placeholder="Enter your password"
              />
            </div>
            <div className="space-y-4 pt-4">
              <button
                type="button"
                onClick={handleSignIn}
                className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-gray-500 transition-all duration-300 transform hover:scale-105 active:scale-100"
              >
                SIGN UP
              </button>
              <button
                type="submit"
                onClick={handleLoginClick}
                disabled={isSignInDisabled}
                className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-gray-900 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105 active:scale-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                SIGN IN (LOGIN)
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
