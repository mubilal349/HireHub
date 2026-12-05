import { AuthProvider } from "./context/AuthContext";
import { SavedJobsProvider } from "./context/SavedJobsContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <AuthProvider>
      <SavedJobsProvider>
        <AppRoutes />
      </SavedJobsProvider>
    </AuthProvider>
  );
}

export default App;
