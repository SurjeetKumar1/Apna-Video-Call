import React, { useContext, useState } from "react";
import Avatar from "@mui/material/Avatar";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "../App.css";
import Checkbox from '@mui/material/Checkbox';
import { Snackbar } from '@mui/material';
import { AuthContext } from "../contexts/AuthContext";

function Authentication() {
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [name,setName]=useState("");
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const [open,setOpen]=useState(false);
  
  const [formState,setFormState]=useState(0);

  const {handleRegister,handleLogin}=useContext(AuthContext);

  const handleAuth=async (e)=>{
    e.preventDefault();
    try{
      if(formState===0){      //sign in
      let result=await handleLogin(username,password);
      }
      if(formState===1){     //sign up
    let result =await handleRegister(name,username,password);
    console.log(result);
    setMessage(result);
    setOpen(true);
    setError("");
    setFormState(0);
    setPassword("");
    setUsername("");
      }
    }catch(err){
      if(err){
        let message=(err.response.data.message);
        setError(message);
      }
    }

  
  }
  return (
    <>
    <div className="auth-grid-container">
      <div className="grid-item1">
        <img
          src="public/images/logo3.png"
          alt="Logo"
        />
      </div>
      <div className="grid-item2">
        <Box
          sx={{
            my: { xs: 0, sm: 8 },
            mx: { xs: 2, sm: 8 }, 
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Avatar sx={{ m: 2, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <div>
          <Button 
          variant={formState===0?"contained":""} 
          onClick={(e)=>{setFormState(0)}}
          >Sign In</Button>
          <Button
           variant={formState===1?"contained":""}
           onClick={(e)=>{setFormState(1)}}
           >Sign Up</Button>
          </div>
          <Box component="form" noValidate sx={{ mt: 1 ,width: '100%'}}>
            {formState===1?<TextField
              margin="normal"
              required
              fullWidth
              id="fullname"
              label="Full Name"
              name="fullname"
              value={name}
              autoFocus
              onChange={(e)=>{setName(e.target.value)}}
            />:""}
            
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              value={username}
              onChange={(e)=>{setUsername(e.target.value)}}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              value={password}
              onChange={(e)=>{setPassword(e.target.value)}}
            />
            {/* <div>
            <Checkbox /> Remember me
            </div> */}
            <p style={{ color: "red" }}>{error}</p>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              onClick={handleAuth}
            >
             {formState===0?"Login":"Register"} 
            </Button>
          </Box>
        </Box>
      </div>
    </div>
    <Snackbar

open={open}
autoHideDuration={4000}
message={message}
/>
</>
  );
}

export default Authentication;
