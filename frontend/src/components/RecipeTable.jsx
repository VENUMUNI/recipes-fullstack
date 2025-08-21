import React, { useEffect, useState } from "react";
import { fetchRecipes } from "../api/recipesApi";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TablePagination, TextField, Rating, Typography
} from "@mui/material";
import RecipeDrawer from "./RecipeDrawer";

const RecipeTable = () => {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(15);
  const [filters, setFilters] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);

  const loadData = async () => {
    try {
      const response = await fetchRecipes(page, rowsPerPage, filters);
      // if backend returns Page object
      if (response.data.content) {
        setRecipes(response.data.content);
        setTotalRecords(response.data.totalElements);
      } else {
        setRecipes(response.data);
        setTotalRecords(response.data.length);
      }
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setRecipes([]);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, rowsPerPage, filters]);

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TextField
                  label="Title"
                  variant="outlined"
                  size="small"
                  onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                />
              </TableCell>
              <TableCell>
                <TextField
                  label="Cuisine"
                  variant="outlined"
                  size="small"
                  onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
                />
              </TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Total Time</TableCell>
              <TableCell>Serves</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recipes.length > 0 ? (
              recipes.map((recipe) => (
                <TableRow
                  key={recipe.id}
                  hover
                  onClick={() => setSelectedRecipe(recipe)}
                  style={{ cursor: "pointer" }}
                >
                  <TableCell style={{ maxWidth: 150, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {recipe.title}
                  </TableCell>
                  <TableCell>{recipe.cuisine}</TableCell>
                  <TableCell>
                    <Rating value={recipe.rating || 0} precision={0.5} readOnly />
                  </TableCell>
                  <TableCell>{recipe.total_time} mins</TableCell>
                  <TableCell>{recipe.serves}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5}>
                  <Typography align="center" color="textSecondary">
                    No results found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={totalRecords}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value))}
          rowsPerPageOptions={[15, 25, 50]}
        />
      </TableContainer>

      {selectedRecipe && (
        <RecipeDrawer
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </>
  );
};

export default RecipeTable;
