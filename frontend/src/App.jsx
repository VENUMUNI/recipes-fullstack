import React, { useEffect, useState } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>🍲 Recipes List</h1>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Cuisine</th>
            <th>Rating</th>
            <th>Total Time</th>
            <th>Serves</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((r) => (
            <tr key={r.id}>
              <td>{r.title}</td>
              <td>{r.cuisine}</td>
              <td>{r.rating}</td>
              <td>{r.total_time} mins</td>
              <td>{r.serves}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
