// src/pages/admin/ManageNews.jsx

import React, { useState } from "react";
import newsData from "../../data/news.json"; // Using mock data
import Modal from "../../components/Modal"; // Import the Modal component

const ManageNews = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentArticle, setCurrentArticle] = useState(null);

  // Open the modal to add a new article
  const handleAdd = () => {
    setCurrentArticle(null); // Clear any existing article data
    setIsModalOpen(true);
  };

  // Open the modal to edit an existing article
  const handleEdit = (article) => {
    setCurrentArticle(article);
    setIsModalOpen(true);
  };

  // Handle form submission (for now, just log the data)
  const handleSave = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const articleData = Object.fromEntries(formData.entries());

    if (currentArticle) {
      console.log("Updating article:", {
        ...articleData,
        id: currentArticle.id,
      });
    } else {
      console.log("Adding new article:", articleData);
    }

    setIsModalOpen(false); // Close the modal
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage News Articles
        </h1>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Add New Article
        </button>
      </div>

      {/* News Table */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <table className="w-full text-left">
          {/* ... table head ... */}
          <thead>
            <tr className="border-b">
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {newsData.map((article) => (
              <tr key={article.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{article.title}</td>
                <td className="p-3">{article.category}</td>
                <td className="p-3">{article.date}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleEdit(article)}
                    className="text-blue-500 hover:underline mr-4"
                  >
                    Edit
                  </button>
                  <button className="text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentArticle ? "Edit Article" : "Add New Article"}
      >
        <form onSubmit={handleSave}>
          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700"
              >
                Title
              </label>
              <input
                type="text"
                name="title"
                id="title"
                defaultValue={currentArticle?.title || ""}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700"
              >
                Category
              </label>
              <input
                type="text"
                name="category"
                id="category"
                defaultValue={currentArticle?.category || ""}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label
                htmlFor="imageUrl"
                className="block text-sm font-medium text-gray-700"
              >
                Image URL
              </label>
              <input
                type="text"
                name="imageUrl"
                id="imageUrl"
                defaultValue={currentArticle?.imageUrl || ""}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label
                htmlFor="summary"
                className="block text-sm font-medium text-gray-700"
              >
                Summary
              </label>
              <textarea
                name="summary"
                id="summary"
                rows="4"
                defaultValue={currentArticle?.summary || ""}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              ></textarea>
            </div>
          </div>
          {/* Form Actions */}
          <div className="flex justify-end mt-6">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageNews;
