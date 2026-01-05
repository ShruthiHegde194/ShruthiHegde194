import { Box, Button, Link, Paper, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const Login = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();
const handleLogin = async () => {
try {
        const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
        const role = response.data.role;
        // Redirect based on role
        if (role === 'admin') {
        navigate('/AdminDash');
    } else if (role === 'user') {
        navigate('/UserDash');
    } else {
        alert('Role not recognized');
    }
    } catch (error) {
    alert('Invalid credentials');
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
    Login
    </Typography>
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
    <Button variant="contained" color="primary" onClick={handleLogin}>
    Login
    </Button>
    </Box>
    <Box mt={2} textAlign="center">
    <Typography variant="body2">
    Don't have an account?{' '}
    <Link href="/register" underline="hover">
    Register here
    </Link>
    </Typography>
    <Typography variant="body2" mt={1}>
    <Link href="/Forgotpassword" underline="hover">
    Forgot Password?
    </Link>
    </Typography>
    </Box>
    </Paper>
    </Box>
    );
    };
    export default Login;