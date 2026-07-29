import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const getCategories = () =>
  axios.get(`${BASE_URL}/categories.php`);

export const getMealsByCategory = (category) =>
  axios.get(`${BASE_URL}/filter.php?c=${category}`);

export const getMealDetails = (id) =>
  axios.get(`${BASE_URL}/lookup.php?i=${id}`);