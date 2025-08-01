import React, { useState } from "react";
import { Typography, Paper, TextField, Button } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";


export const EditUser= () => {
    const navigate = useNavigate();
    const {id} = useParams();
    console.log(id);

    const [singleUserData, setSingleUserData] = useState({});
    
    const editUser = () => {
        axios.put(`http://localhost:3000/users/${id}`, singleUserData)
        .then((res) => {
            setSingleUserData(res.data);
            alert("Edit successfully!");
            navigate("/")
        }
        )
        .catch((err) => console.log(err)
        )
    }
    return (
        <>
        <form style={{textAlign: 'center'}} action="">
            <Paper sx={{margin: 3, padding: 3}}>
            <Typography style={{backgroundColor: '#496786', color: 'white', padding: 10}} variant="h3">
                Edit User
            </Typography>

            <TextField variant="outlined" onChange={(e) => setSingleUserData({...singleUserData ,name: e.target.value})} sx={{ marginTop: 5}} label="Enter Name" fullWidth />
            <TextField variant="outlined" onChange={(e) => setSingleUserData({...singleUserData, username: e.target.value})} sx={{ marginTop: 3}} label="Enter Username" fullWidth />
            <TextField variant="outlined" onChange={(e) => setSingleUserData({...singleUserData, email: e.target.value})}  sx={{ marginTop: 3}} label="Enter Email" fullWidth />
            <TextField variant="outlined" onChange={(e) => setSingleUserData({...singleUserData, phone: e.target.value})} sx={{ marginTop: 3}} label="Enter Phone" fullWidth />

            <Button onClick={editUser} sx={{marginTop: 5, backgroundColor: "#496786"}} variant="contained" fullWidth>Edit User</Button>
            </Paper>
        </form>
        </>
    )
}

