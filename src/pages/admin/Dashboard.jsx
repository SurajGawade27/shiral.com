// src/pages/admin/Dashboard.jsx

import React from "react";
import { Link } from "react-router-dom";
import newsData from "../../data/news.json"; // We use mock data for stats

const Dashboard = () => {
  // In a real app, these stats would come from an API call
  const totalArticles = newsData.length;
  const totalDepartments = 6; // Hardcoded for now

  // Get the 3 most recent articles for the activity feed
  const recentArticles = newsData.slice(0, 3);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-gray-600 text-lg font-semibold">
            Total Articles
          </h2>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {totalArticles}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-gray-600 text-lg font-semibold">
            Total Departments
          </h2>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {totalDepartments}
          </p>
        </div>
        {/* Add more stat cards here as you add more content types */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Quick Actions
          </h2>
          <div className="flex flex-col space-y-3">
            <Link
              to="/admin/news"
              className="bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 text-center transition-colors"
            >
              Manage News
            </Link>
            <button
              className="bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 text-center transition-colors disabled:opacity-50"
              disabled
            >
              Manage Departments (Coming Soon)
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Activity
          </h2>
          <ul>
            {recentArticles.map((article) => (
              <li key={article.id} className="border-b last:border-b-0 py-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-700">
                      {article.title}
                    </p>
                    <p className="text-sm text-gray-500">{article.category}</p>
                  </div>
                  <Link
                    to={`/admin/news`}
                    className="text-sm text-blue-500 hover:underline"
                  >
                    View
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
