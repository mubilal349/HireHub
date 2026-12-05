import { createContext, useContext, useEffect, useState } from "react";

import {
  getMySavedJobs,
  saveJob as saveJobToSupabase,
  removeSavedJob as removeJobFromSupabase,
} from "../services/savedJobService";

import { supabase } from "../lib/supabase";

const SavedJobsContext = createContext(null);

export function SavedJobsProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load saved jobs from Supabase
  const loadSavedJobs = async () => {
    try {
      setLoading(true);

      const data = await getMySavedJobs();

      const formattedJobs = data
        .filter((item) => item.jobs)
        .map((item) => ({
          ...item.jobs,
          savedDate: new Date(item.saved_at).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
        }));

      setSavedJobs(formattedJobs);
    } catch (error) {
      console.error("Error loading saved jobs:", error.message);
      setSavedJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // Load jobs when the provider mounts and when auth changes
  useEffect(() => {
    loadSavedJobs();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      setTimeout(() => {
        loadSavedJobs();
      }, 0);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Save or remove a job
  const toggleSavedJob = async (job) => {
    try {
      const alreadySaved = savedJobs.some((savedJob) => savedJob.id === job.id);

      if (alreadySaved) {
        await removeJobFromSupabase(job.id);

        setSavedJobs((previousJobs) =>
          previousJobs.filter((savedJob) => savedJob.id !== job.id),
        );
      } else {
        await saveJobToSupabase(job.id);

        setSavedJobs((previousJobs) => [
          ...previousJobs,
          {
            ...job,
            savedDate: new Date().toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            }),
          },
        ]);
      }
    } catch (error) {
      console.error("Error updating saved job:", error.message);
      throw error;
    }
  };

  // Remove a saved job
  const removeSavedJob = async (jobId) => {
    try {
      await removeJobFromSupabase(jobId);

      setSavedJobs((previousJobs) =>
        previousJobs.filter((job) => job.id !== jobId),
      );
    } catch (error) {
      console.error("Error removing saved job:", error.message);
      throw error;
    }
  };

  // Check whether a job is saved
  const isJobSaved = (jobId) => savedJobs.some((job) => job.id === jobId);

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobs,
        loading,
        toggleSavedJob,
        removeSavedJob,
        isJobSaved,
      }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
}

export function useSavedJobs() {
  const context = useContext(SavedJobsContext);

  if (!context) {
    throw new Error("useSavedJobs must be used inside a SavedJobsProvider");
  }

  return context;
}
