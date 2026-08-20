"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";

const AdminLoginPage: React.FC = () => {
  const [registerId, setRegisterId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!registerId || !password) {
      alert("Please enter both Mail ID and Password.");
      return;
    }
    setLoading(true);
    try {
      await AuthService.loginAdmin(registerId, password);
      router.replace(ROUTES.ADMIN.ROOT);
    } catch (error: any) {
      alert("Login error: " + (error.message || error));
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    if (!registerId || !password) {
      alert("Please enter both Mail ID and Password.");
      return;
    }
    setLoading(true);
    try {
      await AuthService.signUpAdmin(registerId, password);
      router.replace(ROUTES.ADMIN.ROOT);
    } catch (error: any) {
      alert("Sign-up error: " + (error.message || error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0b141a] min-h-screen flex items-center justify-center p-4 selection:bg-[#4fdee5] selection:text-[#0b141a]">
      <div className="relative w-full max-w-md">
        <div className="relative w-full bg-[#11222d] border border-[#4fdee5]/20 rounded-[16px] p-8 md:p-12 shadow-2xl shadow-cyan-950/40">
          <div className="text-center mb-8">
            <h1 className="text-white text-3xl font-extrabold tracking-wider bg-gradient-to-r from-sky-400 to-[#4fdee5] bg-clip-text text-transparent">
              ADMINISTRATOR PORTAL
            </h1>
            <h2 className="text-slate-300 text-lg font-semibold tracking-wider mt-1">
              LOGIN
            </h2>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <div className="mb-5">
              <InputField
                label="MAIL ID"
                name="registerId"
                value={registerId}
                onChange={(e) => setRegisterId(e.target.value)}
                placeholder="Enter your admin email ID"
                required
              />
            </div>

            <div className="mb-8">
              <InputField
                label="PASSWORD"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="flex flex-col gap-3.5">
              <Button
                type="button"
                onClick={handleSignIn}
                variant="primary"
                isLoading={loading}
                className="w-full py-3"
              >
                SIGN UP
              </Button>
              <Button
                type="button"
                onClick={handleLogin}
                variant="primary"
                isLoading={loading}
                className="w-full py-3"
              >
                SIGN IN (LOGIN)
              </Button>
              <Button
                type="button"
                onClick={() => router.replace(ROUTES.HOME)}
                variant="secondary"
                className="w-full py-3"
              >
                BACK
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;
