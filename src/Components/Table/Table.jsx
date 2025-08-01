import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Stack, Box, useMediaQuery, useTheme } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function DataTable({ rows, deleteUser }) {
  console.log(rows);
  

  const navigate = useNavigate();
  
  const theme = useTheme();
  const isWide = useMediaQuery("(min-width:1300px)");
  const isSmall = useMediaQuery("(max-width:600px)");

  const columns = [
    {
      field: "name",
      headerName: "Name",
      minWidth: isWide ? 250 : 150,
      flex: isWide ? undefined : 1,
    },
    {
      field: "username",
      headerName: "Username",
      minWidth: isWide ? 250 : 150,
      flex: isWide ? undefined : 1,
    },
    {
      field: "email",
      headerName: "Email",
      minWidth: isWide ? 300 : 200,
      flex: isWide ? undefined : 1,
    },
    {
      field: "phone",
      headerName: "Phone",
      minWidth: isWide ? 250 : 150,
      flex: isWide ? undefined : 1,
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: isWide ? 250 : 200,
      flex: isWide ? undefined : 1,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <EditIcon onClick={() => navigate(`/editUser/${params.row.id}`)} style={{ color: "orange", cursor: "pointer" }} />
          <DeleteIcon onClick={() => deleteUser(params.row.id)} style={{ color: "red", cursor: "pointer" }} />
        </Stack>
      ),
    },
  ];

  const paginationModel = { page: 0, pageSize: 5 };

  return (
    <Paper sx={{ width: "100%", overflowX: "auto" }}>
      <Box sx={{ minWidth: isSmall ? "800px" : "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[5, 10]}
          checkboxSelection
          sx={{
            border: 0,
            "& .MuiDataGrid-columnHeaderTitle": {
              fontWeight: "bold",
            },
          }}
        />
      </Box>
    </Paper>
  );
}
