"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";

const ParentLoginPage: React.FC = () => {
  const [schoolMailId, setSchoolMailId] = useState<string>("");
  const [registerId, setRegisterId] = useState<string>("");
  const [dob, setDOB] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolMailId || !registerId || !dob) {
      alert("Please fill in College Mail, Register ID, and Date of Birth.");
      return;
    }
    setLoading(true);
    try {
      const student = await AuthService.loginParent(schoolMailId, registerId, dob);
      if (student && student.uid) {
        alert("Welcome, Parent of " + student.studentName);
        router.replace(`${ROUTES.PARENT.ROOT}?id=${student.uid}`);
      }
    } catch (err: any) {
      alert(err.message || "Failed to log in. Please check details.");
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
              PARENT PORTAL
            </h1>
            <h2 className="text-slate-300 text-lg font-semibold tracking-wider mt-1">
              LOGIN
            </h2>
          </div>

          <form onSubmit={handleLogin}>
            <div className="mb-5">
              <InputField
                label="COLLEGE MAIL"
                name="schoolMailId"
                value={schoolMailId}
                onChange={(e) => setSchoolMailId(e.target.value)}
                placeholder="e.g., admin@gmail.com"
                required
              />
            </div>

            <div className="mb-5">
              <InputField
                label="REGISTER ID"
                name="registerId"
                value={registerId}
                onChange={(e) => setRegisterId(e.target.value)}
                placeholder="Enter Student's Register ID / Reg No"
                required
              />
            </div>

            <div className="mb-8">
              <InputField
                label="D.O.B"
                name="dob"
                type="date"
                value={dob}
                onChange={(e) => setDOB(e.target.value)}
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

export default ParentLoginPage;
