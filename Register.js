import React, { useState } from 'react'; 
import axios from 'axios'; 
import { TextField, Button, Typography, Paper, Box, Link } from '@mui/material'; 
import { useNavigate } from 'react-router-dom'; 
 
const Register = () => { 
  const [name, setName] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState(''); 
  const [role] = useState('User');  
  const navigate = useNavigate(); 
 
  const handleRegister = async () => { 
    try { 
      await axios.post('http://localhost:5000/api/auth/register', { name, email, password, role }); 
      navigate('/'); 
      alert('Registration successful'); 
    } catch (error) { 
      alert(Registration failed: ${error.response ? error.response.data.message : error.message}); 
    } 
  }; 
 
  return ( 
    <Box  
      display="flex"  
      justifyContent="center"  
      alignItems="center"  
      height="100vh"  
      bgcolor="#f4f6f9" 
    > 
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 400, width: '100%' }}> 
        <Typography variant="h4" align="center" gutterBottom> 
          Registration 
        </Typography> 
        <TextField 
          label="Name" 
          onChange={(e) => setName(e.target.value)} 
          fullWidth 
          margin="normal" 
        /> 
        <TextField 
          label="Email" 
          onChange={(e) => setEmail(e.target.value)} 
          fullWidth 
          margin="normal" 
        /> 
        <TextField 
          label="Password" 
          type="password" 
          onChange={(e) => setPassword(e.target.value)} 
          fullWidth 
          margin="normal" 
        /> 
        <Box display="flex" justifyContent="center" mt={2}> 
          <Button variant="contained" color="secondary" onClick={handleRegister}> 
            Register 
          </Button> 
        </Box> 
        <Box mt={2} textAlign="center"> 
          <Typography variant="body2"> 
            Already registered?{' '} 
            <Link href="/" underline="hover"> 
              Login here 
            </Link> 
          </Typography> 
        </Box> 
      </Paper> 
    </Box> 
  ); 
}; 
 
export default Register;