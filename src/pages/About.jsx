// src/pages/About.jsx

import React from "react";

// You can move this to a separate data file later if needed
const officials = [
  {
    name: "Shri. Rajendra Patil",
    title: "Block Development Officer",
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    name: "Smt. Sunita Sharma",
    title: "Chairman (Sabhapati)",
    imageUrl: "https://via.placeholder.com/150",
  },
  {
    name: "Shri. Vikram Singh",
    title: "Deputy Chairman (Upasabhapati)",
    imageUrl: "https://via.placeholder.com/150",
  },
];

const About = () => {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900">
            About Panchayat Samiti Shirala
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            A commitment to the progress and welfare of the people of Shirala
            Taluka through dedicated governance and community participation.
          </p>
        </div>
      </div>

      {/* Mission and History Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 mb-4">
              To effectively implement government schemes, promote rural
              development, and ensure transparent and accountable
              administration. We strive to improve the quality of life for all
              citizens by focusing on education, health, infrastructure, and
              agriculture.
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mt-8 mb-4">
              Our History
            </h2>
            <p className="text-gray-700">
              Established to decentralize power and bring governance closer to
              the people, the Panchayat Samiti Shirala has been instrumental in
              the socio-economic development of the region for decades.
            </p>
          </div>
          <div>
            <img
              src="https://via.placeholder.com/500x350"
              alt="Panchayat Office Building"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>

      {/* Key Officials Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Meet Our Key Officials
            </h2>
            <p className="text-gray-600 mt-2">
              The dedicated team leading our development initiatives.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {officials.map((official) => (
              <div
                key={official.name}
                className="text-center bg-white p-6 rounded-lg shadow-md"
              >
                <img
                  src={official.imageUrl}
                  alt={official.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-gray-200"
                />
                <h3 className="text-xl font-bold text-gray-800">
                  {official.name}
                </h3>
                <p className="text-blue-600 font-semibold">{official.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
