import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children, role, requiredSubscription = false }) => {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  // Show loading state while checking authentication
  if (user === undefined) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <Navigate 
        to="/login" 
        replace 
        state={{ 
          from: location.pathname,
          message: "Please log in to access this page"
        }} 
      />
    );
  }

  // Check role-based access
  if (role && user.role !== role) {
    return (
      <Navigate 
        to="/dashboard" 
        replace 
        state={{ 
          error: "Access Denied",
          message: "You don't have permission to access this page"
        }} 
      />
    );
  }

  // Check subscription requirement
  if (requiredSubscription && (!user.subscription || user.subscription.status !== 'active')) {
    return (
      <Navigate 
        to="/plans" 
        replace 
        state={{ 
          error: "Subscription Required",
          message: "You need an active subscription to access this content"
        }} 
      />
    );
  }

  return children;
};

export default ProtectedRoute;