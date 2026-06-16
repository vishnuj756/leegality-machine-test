import api from './index';
import { APIURL } from './apiConstant';

export const fetchProductsAPI = async (category) => {
  let data;
  if (!category || category === 'all') {
    data = await api.get(`${APIURL.products}?limit=250`);
  } else {
    data = await api.get(`${APIURL.products}/category/${category}?limit=100`);
  }
  return data.products;
};

export const fetchCategoriesAPI = async () => {
  const data = await api.get(APIURL.categories);

  const categories = Array.isArray(data)
    ? data.map((item) => {
      if (typeof item === 'string') {
        return {
          slug: item,
          name:
            item.charAt(0).toUpperCase() +
            item.slice(1).replace('-', ' '),
        };
      }
      return {
        slug: item.slug,
        name: item.name,
      };
    })
    : [];
  return categories;
};

export const fetchProductByIdAPI = async (id) => {
  const data = await api.get(`${APIURL.productById}/${id}`);
  return data;
};
