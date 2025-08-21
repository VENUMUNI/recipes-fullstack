import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/recipes";

// fetch all recipes with pagination & filters
export const fetchRecipes = (page = 0, size = 15, filters = {}) => {
  return axios.get(API_BASE_URL, {
    params: { page, size, ...filters }
  });
};

// fetch one recipe by id
export const fetchRecipeById = (id) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

// search recipes by filters
export const searchRecipes = (filters) => {
  return axios.get(`${API_BASE_URL}/search`, { params: filters });
};
