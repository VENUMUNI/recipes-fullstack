import React, { useState } from "react";
import {
  Drawer, Typography, Divider, IconButton, Collapse, Table,
  TableBody, TableCell, TableRow
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";

const RecipeDrawer = ({ recipe, onClose }) => {
  const [expandTime, setExpandTime] = useState(false);

  let nutrition = {};
  try {
    nutrition = JSON.parse(recipe.nutrients); // stored as string in DB
  } catch (e) {
    nutrition = recipe.nutrients || {};
  }

  return (
    <Drawer anchor="right" open={!!recipe} onClose={onClose}>
      <div style={{ width: "400px", padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">{recipe.title} - {recipe.cuisine}</Typography>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </div>

        <Divider style={{ margin: "10px 0" }} />

        <Typography><b>Description:</b> {recipe.description}</Typography>
        <Typography>
          <b>Total Time:</b> {recipe.total_time} mins
          <IconButton onClick={() => setExpandTime(!expandTime)}>
            <ExpandMoreIcon />
          </IconButton>
        </Typography>
        <Collapse in={expandTime}>
          <Typography>Prep Time: {recipe.prep_time} mins</Typography>
          <Typography>Cook Time: {recipe.cook_time} mins</Typography>
        </Collapse>

        <Divider style={{ margin: "10px 0" }} />
        <Typography variant="h6">Nutrition</Typography>
        <Table size="small">
          <TableBody>
            {Object.entries(nutrition).map(([key, value]) => (
              <TableRow key={key}>
                <TableCell>{key}</TableCell>
                <TableCell>{value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Drawer>
  );
};

export default RecipeDrawer;
