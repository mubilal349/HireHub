import { LoaderCircle } from "lucide-react";

function Loader({ size = 32, message = "Loading...", fullScreen = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "py-10"
      }`}
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        size={size}
        className="animate-spin text-blue-600 dark:text-blue-400"
      />

      {message && (
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {message}
        </p>
      )}
    </div>
  );
}

export default Loader;
