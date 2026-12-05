import { createContext, useContext, useEffect, useState } from "react";

const SavedJobsContext = createContext(null);

const STORAGE_KEY = "hirehub-saved-jobs";

export function SavedJobsProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const storedJobs = localStorage.getItem(STORAGE_KEY);
      return storedJobs ? JSON.parse(storedJobs) : [];
    } catch (error) {
      console.error("Error loading saved jobs:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobs));
    } catch (error) {
      console.error("Error saving jobs:", error);
    }
  }, [savedJobs]);

  const toggleSavedJob = (job) => {
    setSavedJobs((previousJobs) => {
      const alreadySaved = previousJobs.some(
        (savedJob) => savedJob.id === job.id,
      );

      if (alreadySaved) {
        return previousJobs.filter((savedJob) => savedJob.id !== job.id);
      }

      return [
        ...previousJobs,
        {
          ...job,
          savedDate: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
        },
      ];
    });
  };

  const removeSavedJob = (jobId) => {
    setSavedJobs((previousJobs) =>
      previousJobs.filter((job) => job.id !== jobId),
    );
  };

  const isJobSaved = (jobId) => savedJobs.some((job) => job.id === jobId);

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobs,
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
