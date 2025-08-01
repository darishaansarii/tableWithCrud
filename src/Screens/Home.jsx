import DataTable from "../Components/Table/Table.jsx";
import { Box, Typography, Button, Stack } from "@mui/material";
import DeleteIcon from "@mui/icons-material/RemoveCircle";
import AddIcon from "@mui/icons-material/AddCircle";
import styles from "../App.module.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

function Home() {
  const [rows, setRows] = useState([]);  
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3000/users")
      .then((res) => {
        const data = res.data;
        setRows(data);
        console.log(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const deleteUser = (userId) => {
    axios.delete(`http://localhost:3000/users/${userId}`)
      .then(() => {
        alert("User deleted successfully!");
        window.location.reload();
      })
      .catch((err) => {
        console.log("Error deleting user:", err);
      });
  };

  const deleteAll = async () => {
    try {
      const res = await axios.get("http://localhost:3000/users"); 
      const users = res.data;
  
      await Promise.all(
        users.map((user) =>
          axios.delete(`http://localhost:3000/users/${user.id}`)
        )
      );
  
      alert("All users deleted successfully!");
      window.location.reload(); 
    } catch (error) {
      console.error("Failed to delete all users:", error);
    }
  };
  
  

  return (
    <>
      <Box
        className={styles.header}
        sx={{
          backgroundColor: "#496786",
          color: "white",
          px: { xs: 2, sm: 3 },
          py: 2,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: 2,
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: "bold" }}>
          Manage{" "}
          <span style={{ color: "white", fontWeight: "bolder" }}>
            Employees
          </span>
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button onClick={deleteAll} variant="contained" color="error" startIcon={<DeleteIcon />}>
            Delete All
          </Button>

          <Button onClick={() => navigate("/createUser")} variant="contained" color="success" startIcon={<AddIcon />}>
            Add New Employee
          </Button>
        </Stack>
      </Box>
      <DataTable rows={rows} deleteUser={deleteUser} />
    </>
  );
}

export default Home;
