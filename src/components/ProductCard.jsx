import React from 'react';
import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const {
    id,
    title,
    price,
    rating,
    thumbnail,
  } = product;

  const renderStars = (ratingVal) => {
    const stars = [];
    const fullStars = Math.floor(ratingVal);
    const hasHalfStar = ratingVal % 1 >= 0.4;

    // Full Stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon
          key={`full-${i}`}
          icon="mdi:star"

          className="text-amber-400  text-[1.1rem]"
        />
      );
    }

    // Half Star
    if (hasHalfStar) {
      stars.push(
        <Icon
          key="half"
          icon="mdi:star-half-full"
          className="text-amber-400  text-[1.1rem]"
        />
      );
    }

    // Empty Stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Icon
          key={`empty-${i}`}
          icon="mdi:star-outline"
          className="text-amber-400 text-[1.2rem]"
        />
      );
    }

    return stars;
  };

  const handleCardClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="
        group
    w-full
    bg-white
    border
    border-gray-200
    rounded-xl
    overflow-hidden
    shadow-sm
    cursor-pointer
    transition-all
    duration-300
    hover:shadow-md
      "
    >
      {/* Product Image */}
      <div className="h-44 flex items-center justify-center p-4 bg-white">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="max-h-full object-contain"
        />
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100"></div>

      {/* Content */}
      <div className="p-4">
        {/* Product Title */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 line-clamp-1">
          {title}
        </h3>

        {/* Price + Rating */}
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-gray-900">
            ${price}
          </span>

          <div className="flex items-center gap-1">
            <div className="flex items-center">
              {renderStars(rating)}
            </div>

            <span className="text-sm text-gray-500">
              ({rating.toFixed(1)})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);