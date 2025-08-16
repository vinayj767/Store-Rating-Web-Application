import React from 'react';
import { FaStar } from 'react-icons/fa';

const RatingList = ({ ratings }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <ul className="divide-y divide-gray-200">
        {ratings.map((rating) => (
          <li key={rating.id} className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {rating.user_name}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(rating.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center">
                {[...Array(5)].map((star, index) => (
                  <FaStar
                    key={index}
                    className="text-lg"
                    color={index < rating.score ? "#ffc107" : "#e4e5e9"}
                  />
                ))}
                <span className="ml-2 text-sm font-medium text-gray-900">
                  {rating.score}
                </span>
              </div>
            </div>
            {rating.comment && (
              <p className="mt-2 text-sm text-gray-600">
                {rating.comment}
              </p>
            )}
          </li>
        ))}
        {ratings.length === 0 && (
          <li className="px-6 py-4 text-center text-gray-500">
            No ratings yet
          </li>
        )}
      </ul>
    </div>
  );
};

export default RatingList;