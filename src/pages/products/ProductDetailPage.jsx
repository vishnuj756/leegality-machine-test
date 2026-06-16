import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductContext } from '../../context/ProductContext';
import { fetchProductByIdAPI } from '../../services/productService';
import { DetailSkeleton } from '../../components/LoadingSkeleton';
import { Icon } from '@iconify/react';
import { toast } from 'react-toastify';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useProductContext();

  // Context Selectors
  const product = state.singleProduct;

  // Local Loading/Error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Local State
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Fetch product on mount or id change
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProductByIdAPI(id);
        dispatch({ type: 'FETCH_PRODUCT_BY_ID_SUCCESS', payload: data });
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();

    // Clear product details on unmount for clean re-loading
    return () => {
      dispatch({ type: 'CLEAR_SINGLE_PRODUCT' });
    };
  }, [dispatch, id]);

  // Set the main active image once product details load
  useEffect(() => {
    if (product) {
      setActiveImage(product.images?.[0] || product.thumbnail);
    }
  }, [product]);

  // Star Rating Helper
  const renderStars = (ratingVal) => {
    const stars = [];
    const fullStars = Math.floor(ratingVal);
    const hasHalfStar = ratingVal % 1 >= 0.4;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Icon key={`full-${i}`} icon="mdi:star" className="text-amber-400 text-lg" />
      );
    }
    if (hasHalfStar) {
      stars.push(
        <Icon key="half" icon="mdi:star-half-full" className="text-amber-400 text-lg" />
      );
    }
    const emptyLimit = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyLimit; i++) {
      stars.push(
        <Icon key={`empty-${i}`} icon="mdi:star-outline" className="text-slate-300 text-lg" />
      );
    }
    return stars;
  };

  const handleAddToCart = () => {
    toast.success(`Successfully added ${quantity}x "${product.title}" to your cart!`, {
      position: 'top-right',
      autoClose: 3000,
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <DetailSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-500">
          <Icon icon="mdi:alert-circle" className="text-3xl" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Failed to load product details</h2>
        <p className="text-slate-500">{error}</p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white rounded-xl text-sm font-bold shadow-sm cursor-pointer hover:bg-sky-700"
        >
          <Icon icon="mdi:arrow-left" />
          Back to Listings
        </button>
      </div>
    );
  }

  if (!product) return null;

  const {
    title,
    description,
    price,
    rating,
    brand,
    category,
    stock,
    discountPercentage,
    images,
    reviews,
  } = product;

  const availabilityStatus = stock > 0 ? 'In stock' : 'Out of stock';
  const originalPrice = discountPercentage
    ? Math.round(price * (1 + discountPercentage / 100))
    : null;

  return (
    <div className="min-h-screen bg-[#f7f9fa]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {/* Back Button — uses navigate(-1) to preserve Redux filter/search/pagination state */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 cursor-pointer"
        >
          <Icon icon="mdi:arrow-left" className="text-base" />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          {/* ═══════════════════════════════════════════
              LEFT: Image Gallery
          ═══════════════════════════════════════════ */}
          <div className="lg:col-span-5 space-y-4">
            {/* Main Image */}
            <div className="  p-6 flex items-center justify-center relative overflow-hidden">
              {/* Discount Badge */}

              <img
                src={activeImage || (images && images[0]) || product.thumbnail}
                alt={title}
                className="max-h-[520px] object-contain transition-all duration-300"
              />
            </div>

            {/* Image Thumbnails */}
            {images && images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`shrink-0 w-20 h-20 rounded-2xl border-2 overflow-hidden transition-all cursor-pointer bg-white ${activeImage === img
                      ? 'border-sky-500 shadow-md shadow-sky-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                      }`}
                  >
                    <img
                      src={img}
                      alt={`${title} - view ${idx + 1}`}
                      className="w-full h-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ═══════════════════════════════════════════
              RIGHT: Product Details
          ═══════════════════════════════════════════ */}
          <div className="lg:col-span-7 border-l border-slate-200 ps-7 space-y-6">
            <div className="space-y-3">
              {/* Category & Brand Tags */}


              {/* Title */}
              <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>

              {/* Price + Rating Row */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-extrabold text-slate-900">
                    ${price.toLocaleString()}
                  </p>

                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">{renderStars(rating)}</div>
                  <span className="text-sm font-semibold text-slate-500">
                    {rating.toFixed(1)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  {category.replace('-', ' ')}
                </span>
                {brand && (
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    {brand}
                  </span>
                )}
              </div>
            </div>

            {/* Description & Meta */}
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Description</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
              </div>

              {/* Info Cards: Brand, Category, Stock, Discount */}



            </div>
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Review</h2>

              </div>



              {
                reviews && reviews.length > 0 ? reviews.map((rev, idx) => (<>

                  <div>
                    <div className="flex gap-4">
                      <h2 className="text-lg font-bold text-slate-900">    {rev.reviewerName || 'Verified Buyer'}</h2>
                      <div className="flex items-center gap-1 mb-3">{renderStars(rev.rating)}</div>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
                  </div>
                </>)) : (
                  <p className="mt-5 text-sm text-slate-500">
                    No reviews available for this product yet.
                  </p>
                )

              }




            </div>
          </div>
        </div>



      </div>
    </div>
  );
};

export default ProductDetailPage;
