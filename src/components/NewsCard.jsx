// src/components/NewsCard.jsx

import React from "react";
import { Link } from "react-router-dom"; // Make sure Link is imported

const NewsCard = ({ id, title, date, category, summary, imageUrl }) => {
  // Add 'id' to props
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full self-start">
          {category}
        </span>
        <h3 className="text-xl font-bold text-gray-800 mt-3 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">{summary}</p>
        <div className="flex justify-between items-center text-xs text-gray-500 mt-auto">
          <span>{date}</span>
          {/* Update this to a dynamic Link */}
          <Link
            to={`/news/${id}`}
            className="font-semibold text-blue-600 hover:underline"
          >
            Read More &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
