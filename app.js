const express =require('express');
const bodyParser =require('body-parser');
const dotenv =require('dotenv');
const authRoutes =require('./Router/authRouter');
const otpRoutes =require('./Router/otpRouter');


const path =require('path');
const cors =require('cors');
dotenv.config();
const app =express();
app.use(cors());
app.use('/uploads',express.static(path.join(__dirname,'uploads')));
app.use(bodyParser.json());
app.use('/api/auth',authRoutes);
app.use('/api/otp',otpRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`server running on http://localhost:${PORT}`);
});