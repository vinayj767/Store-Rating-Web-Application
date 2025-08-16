import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const RatingForm = ({ onSubmit, onCancel, initialRating = 0 }) => {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }
    onSubmit(rating);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center mb-4">
          <span className="mr-3 text-gray-700 font-medium">Rate this store:</span>
          {[...Array(5)].map((star, index) => {
            const ratingValue = index + 1;
            return (
              <label key={index}>
                <input
                  type="radio"
                  name="rating"
                  value={ratingValue}
                  onClick={() => setRating(ratingValue)}
                  className="hidden"
                />
                <FaStar
                  className="cursor-pointer transition-colors duration-200 mx-1"
                  color={ratingValue <= (hover || rating) ? "#ffc107" : "#e4e5e9"}
                  size={24}
                  onMouseEnter={() => setHover(ratingValue)}
                  onMouseLeave={() => setHover(0)}
                />
              </label>
            );
          })}
          <span className="ml-2 text-gray-600">
            {rating > 0 ? `${rating}/5` : 'Select rating'}
          </span>
        </div>
        <div className="flex space-x-3">
          <button
            type="submit"
            disabled={rating === 0}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Submit Rating
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RatingForm;