"use client";

import { useState, useEffect, useCallback } from "react";
import { FacultyInfo, FacultyFilterQuery } from "@/types/faculty.types";
import { FacultyService } from "@/services/faculty.service";

export const useFaculty = (schoolEmail: string | null) => {
  const [faculties, setFaculties] = useState<FacultyInfo[]>([]);
  const [filteredFaculty, setFilteredFaculty] = useState<FacultyInfo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFaculty = useCallback(async () => {
    if (!schoolEmail) return;
    setLoading(true);
    setError(null);
    try {
      const data = await FacultyService.getFacultyList(schoolEmail);
      setFaculties(data);
      setFilteredFaculty(data);
    } catch (err: any) {
      setError(err.message || "Failed to fetch faculty");
    } finally {
      setLoading(false);
    }
  }, [schoolEmail]);

  useEffect(() => {
    fetchFaculty();
  }, [fetchFaculty]);

  const applyFilters = useCallback(
    (filters: FacultyFilterQuery) => {
      let result = [...faculties];
      if (filters.facultyId) {
        result = result.filter((f) =>
          (f.facultyId || f.employeeId)
            ?.toLowerCase()
            .includes(filters.facultyId!.toLowerCase())
        );
      }
      if (filters.name) {
        result = result.filter((f) =>
          f.fullName.toLowerCase().includes(filters.name!.toLowerCase())
        );
      }
      if (filters.department) {
        result = result.filter((f) => f.department === filters.department);
      }
      setFilteredFaculty(result);
    },
    [faculties]
  );

  return {
    faculties,
    filteredFaculty,
    loading,
    error,
    refetch: fetchFaculty,
    applyFilters,
  };
};
