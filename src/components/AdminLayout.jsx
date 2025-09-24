// src/components/AdminLayout.jsx

import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const activeLinkClass = "bg-blue-600 text-white";
  const defaultLinkClass = "hover:bg-gray-700 hover:text-white";

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex-shrink-0">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="mt-6">
          <ul>
            <li>
              <NavLink
                to="/admin/dashboard"
                className={({ isActive }) =>
                  `${
                    isActive ? activeLinkClass : defaultLinkClass
                  } block py-3 px-4 transition-colors duration-200`
                }
              >
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/admin/news"
                className={({ isActive }) =>
                  `${
                    isActive ? activeLinkClass : defaultLinkClass
                  } block py-3 px-4 transition-colors duration-200`
                }
              >
                Manage News
              </NavLink>
            </li>
            {/* Add more links for departments, officials, etc. later */}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet /> {/* This will render the specific admin page */}
      </main>
    </div>
  );
};

export default AdminLayout;
