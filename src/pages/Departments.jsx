// src/pages/Departments.jsx

import React from "react";
import { Link } from "react-router-dom";

// Placeholder data for the departments. This can be moved to a JSON file later.
const departments = [
  {
    id: 1,
    name: "Rural Development",
    description:
      "Oversees the implementation of schemes aimed at improving rural infrastructure, sanitation, and overall quality of life.",
    icon: "🏗️", // Emoji as a placeholder for an icon
  },
  {
    id: 2,
    name: "Education Department",
    description:
      "Manages primary and secondary education, scholarship programs, and ensures the proper functioning of local schools.",
    icon: "📚",
  },
  {
    id: 3,
    name: "Health and Family Welfare",
    description:
      "Responsible for public health initiatives, managing primary health centers, and organizing health awareness camps.",
    icon: "⚕️",
  },
  {
    id: 4,
    name: "Agriculture Department",
    description:
      "Provides support to farmers, promotes modern agricultural practices, and implements government agricultural schemes.",
    icon: "🌾",
  },
  {
    id: 5,
    name: "Water Supply and Sanitation",
    description:
      "Ensures the availability of clean drinking water and manages sanitation projects under various national missions.",
    icon: "💧",
  },
  {
    id: 6,
    name: "Finance and Accounts",
    description:
      "Manages the Panchayat Samiti’s budget, financial planning, and audits to ensure fiscal transparency and discipline.",
    icon: "💰",
  },
];

const Departments = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Our Departments
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Discover the key departments working together for the progress and
            administration of Shirala Taluka.
          </p>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept) => (
            <div
              key={dept.id}
              className="bg-gray-50 p-8 rounded-lg shadow-md flex flex-col items-start hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{dept.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                {dept.name}
              </h2>
              <p className="text-gray-600 mb-6 flex-grow">{dept.description}</p>
              <Link
                to={`/departments/${dept.id}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                Learn More &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Departments;
