import React from 'react';
import { FaUsers, FaStore, FaStar } from 'react-icons/fa';

const StatsCard = ({ title, value, icon }) => {
  const getIcon = () => {
    switch (icon) {
      case 'users':
        return <FaUsers className="text-2xl text-blue-500" />;
      case 'store':
        return <FaStore className="text-2xl text-green-500" />;
      case 'star':
        return <FaStar className="text-2xl text-yellow-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            {getIcon()}
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">
                {title}
              </dt>
              <dd className="flex items-baseline">
                <div className="text-2xl font-semibold text-gray-900">
                  {value}
                </div>
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;