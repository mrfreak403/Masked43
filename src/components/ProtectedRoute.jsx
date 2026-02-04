import { useNavigate, Outlet } from "react-router";
import { useUser } from "../hooks/useUser";
import { useEffect } from "react";
import Spinner from "./ui/Spinner";

function ProtectedRoute() {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated } = useUser();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      navigate("/login");
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="h-screen bg-zinc-200 flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isAuthenticated) return <Outlet />;
}

export default ProtectedRoute;
