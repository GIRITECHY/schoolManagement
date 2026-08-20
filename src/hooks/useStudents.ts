"use client";

import { useState, useEffect, useCallback } from "react";
import { StudentInfo } from "@/types/student.types";
import { StudentService } from "@/services/student.service";

export const useStudents = (
  schoolEmail: string | null,
  initialFilters?: { department?: string; studentYear?: string; section?: string }
) => {
  const [students, setStudents] = useState<StudentInfo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async () => {
    if (!schoolEmail) return;
    setLoading(true);
    setError(null);
    try {
      const data = await StudentService.getStudentList(schoolEmail, initialFilters);
      setStudents(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch students");
    } finally {
      setLoading(false);
    }
  }, [schoolEmail, initialFilters?.department, initialFilters?.studentYear, initialFilters?.section]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  return {
    students,
    loading,
    error,
    refetch: fetchStudents,
  };
};
