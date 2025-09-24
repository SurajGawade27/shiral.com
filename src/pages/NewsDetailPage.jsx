// src/pages/NewsDetailPage.jsx

import React from "react";
import { useParams, Link } from "react-router-dom";
import newsData from "../data/news.json"; // We'll use the same mock data

const NewsDetailPage = () => {
  const { id } = useParams(); // Gets the 'id' from the URL (e.g., '/news/1')
  const article = newsData.find((item) => item.id === parseInt(id));

  // Handle case where article is not found
  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Article not found</h1>
        <Link
          to="/news"
          className="text-blue-600 hover:underline mt-4 inline-block"
        >
          &larr; Back to all news
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-96 object-cover rounded-lg shadow-lg mb-8"
        />
        <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
          <span className="font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
            {article.category}
          </span>
          <span>{article.date}</span>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
          {article.title}
        </h1>
        <div className="prose lg:prose-xl max-w-none text-gray-700">
          <p>{article.summary}</p>
          <p>
            This is where the full content of the news article would go. For
            now, we are just adding some placeholder text. In a real
            application, this content would be fetched from a database or a CMS.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>
        <div className="mt-12 border-t pt-6">
          <Link
            to="/news"
            className="font-semibold text-blue-600 hover:underline"
          >
            &larr; Back to all news
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
