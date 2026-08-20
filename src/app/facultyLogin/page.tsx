"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";

const FacultyLoginPage: React.FC = () => {
  const [schoolEmail, setSchoolEmail] = useState<string>("");
  const [employeeId, setEmployeeId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolEmail || !employeeId || !password) {
      alert("Please fill in all fields (College Email, Employee ID, and Password).");
      return;
    }
    setLoading(true);
    try {
      const faculty = await AuthService.loginFaculty(schoolEmail, employeeId, password);
      if (faculty) {
        alert("Welcome, " + faculty.fullName);
        router.replace(ROUTES.FACULTY.ROOT);
      }
    } catch (err: any) {
      alert(err.message || "Failed to log in. Please check your credentials.");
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
              FACULTY PORTAL
            </h1>
            <h2 className="text-slate-300 text-lg font-semibold tracking-wider mt-1">
              LOGIN
            </h2>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <InputField
                label="College Email"
                name="schoolEmail"
                value={schoolEmail}
                onChange={(e) => setSchoolEmail(e.target.value)}
                placeholder="e.g., admin@gmail.com"
                required
              />
            </div>

            <div className="mb-5">
              <InputField
                label="Employee ID"
                name="employeeId"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="Enter your Employee / Faculty ID"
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
                type="submit"
                variant="primary"
                isLoading={loading}
                className="w-full py-3"
              >
                LOGIN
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

export default FacultyLoginPage;
