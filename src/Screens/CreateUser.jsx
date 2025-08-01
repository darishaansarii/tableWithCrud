import { Typography, Paper, TextField, Button } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const CreateUser= () => {
    let [createUserData, setCreateUserData] = useState({
        name: "",
        username: "",
        email: "",
        phone: ""
       }); 
    const navigate = useNavigate();
    const createUser = () => {
       axios.post("http://localhost:3000/users", createUserData)
       .then((res) => {
        alert("Added user successfully!"); 
        console.log("User Added: ", res.data);
        navigate("/");
       }) 
       .catch((err) => console.log(err))
    }
    return (
        <>
        <form style={{textAlign: 'center'}} action="">
            <Paper sx={{margin: 3, padding: 3}}>
            <Typography style={{backgroundColor: '#496786', color: 'white', padding: 10}} variant="h3">
                Create User
            </Typography>

            <TextField variant="outlined" onChange={(e) => setCreateUserData({...createUserData ,name: e.target.value})} sx={{ marginTop: 5}} label="Enter Name" fullWidth />
            <TextField variant="outlined" onChange={(e) => setCreateUserData({...createUserData, username: e.target.value})} sx={{ marginTop: 3}} label="Enter Username" fullWidth />
            <TextField variant="outlined" onChange={(e) => setCreateUserData({...createUserData, email: e.target.value})}  sx={{ marginTop: 3}} label="Enter Email" fullWidth />
            <TextField variant="outlined" onChange={(e) => setCreateUserData({...createUserData, phone: e.target.value})} sx={{ marginTop: 3}} label="Enter Phone" fullWidth />

            <Button onClick={createUser} sx={{marginTop: 5, backgroundColor: "#496786"}} variant="contained" fullWidth>Create User</Button>
            </Paper>
        </form>
        </>
    )
}