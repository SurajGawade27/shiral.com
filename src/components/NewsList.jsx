// src/components/NewsList.jsx

import React from 'react';
import NewsCard from './NewsCard';
import newsData from '../data/news.json'; // Import the mock data

const NewsList = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Latest News & Announcements
          </h2>
          <p className="text-gray-600 mt-2">
            Stay updated with the latest happenings in our community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((newsItem) => (
            <NewsCard
              key={newsItem.id}
              title={newsItem.title}
              date={newsItem.date}
              category={newsItem.category}
              summary={newsItem.summary}
              imageUrl={newsItem.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsList;