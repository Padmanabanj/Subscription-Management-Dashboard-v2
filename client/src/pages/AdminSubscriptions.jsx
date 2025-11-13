import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

// Utility function for safe date formatting
const formatDateSafe = (dateString) => {
  const date = new Date(dateString);
  return isNaN(date) ? 'Invalid Date' : date.toLocaleDateString();
};

const AdminSubscriptions = () => {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/admin/subscriptions")
      .then((res) => {
        setSubs(res.data);
        setError(null);
      })
      .catch((err) => {
        setError("Failed to load subscriptions");
        console.error("Admin subscriptions error:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  // Calculate stats
  const totalSubscriptions = subs.length;
  const activeSubscriptions = subs.filter(s => s.status === "active").length;
  const expiredSubscriptions = subs.filter(s => s.status !== "active").length;
  const thisMonthSubscriptions = subs.filter(s => {
    const startDate = new Date(s.start_date);
    const now = new Date();
    return startDate.getMonth() === now.getMonth() && 
           startDate.getFullYear() === now.getFullYear();
  }).length;

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading subscriptions...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-3">
              Admin — All Subscriptions
            </h1>
            <p className="text-gray-600 text-sm md:text-base">
              Manage and monitor all user subscriptions
            </p>
          </div>

          {/* Error State */}
          {error && (
            <div className="mb-8 bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Data</h3>
              <p className="text-red-600">{error}</p>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-blue-500">
              <p className="text-sm text-gray-600">Total Subscriptions</p>
              <p className="text-2xl font-bold text-gray-800">{totalSubscriptions}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-green-500">
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-800">{activeSubscriptions}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-red-500">
              <p className="text-sm text-gray-600">Inactive</p>
              <p className="text-2xl font-bold text-gray-800">{expiredSubscriptions}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-purple-500">
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-800">{thisMonthSubscriptions}</p>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gradient-to-r from-gray-100 to-gray-200">
                  <tr>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider hidden sm:table-cell">
                      Email
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider hidden md:table-cell">
                      Start
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider hidden lg:table-cell">
                      End
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {subs.length > 0 ? (
                    subs.map((s) => (
                      <tr
                        key={s._id}
                        className="hover:bg-blue-50 transition-all duration-200 group"
                      >
                        <td className="px-4 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{s.user_id?.name || "N/A"}</p>
                            <p className="text-gray-500 text-xs sm:hidden">{s.user_id?.email || "N/A"}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-gray-600 hidden sm:table-cell">
                          {s.user_id?.email || "N/A"}
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {s.plan_id?.name || "N/A"}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-gray-600 hidden md:table-cell">
                          {formatDateSafe(s.start_date)}
                        </td>
                        <td className="px-4 py-4 text-gray-600 hidden lg:table-cell">
                          {formatDateSafe(s.end_date)}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                              s.status === "active"
                                ? "bg-green-100 text-green-800 border border-green-200"
                                : "bg-red-100 text-red-800 border border-red-200"
                            }`}
                          >
                            {s.status || "unknown"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-4 py-12 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </div>
                          <p className="text-gray-500 text-lg font-medium">No subscriptions found</p>
                          <p className="text-gray-400 text-sm mt-1">When subscriptions are created, they'll appear here</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="sm:hidden mt-6 space-y-4">
            {subs.length > 0 && subs.map((s) => (
              <div key={s._id} className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{s.user_id?.name || "N/A"}</h3>
                    <p className="text-gray-500 text-sm">{s.user_id?.email || "N/A"}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      s.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {s.status || "unknown"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-600">Plan</p>
                    <p className="font-medium">{s.plan_id?.name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Start Date</p>
                    <p className="font-medium">{formatDateSafe(s.start_date)}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">End Date</p>
                    <p className="font-medium">{formatDateSafe(s.end_date)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSubscriptions;