import Loader from "../../components/common/Loader";

function CandidateDashboard() {
  const isLoading = true;

  if (isLoading) {
    return <Loader fullScreen message="Loading your dashboard..." />;
  }

  return <h1>Candidate Dashboard</h1>;
}

export default CandidateDashboard;
