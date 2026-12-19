const express = require('express');
const index = express();

const connectDB = require('./Config/Database');
const userRoutes = require('./Routes/UserRoutes');
require('dotenv').config();

//connect to database
connectDB();

//middleware
index.use(express.json());

//routes
index.use('/api/users', userRoutes);


//start server
const PORT = process.env.PORT || 2345;
index.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
