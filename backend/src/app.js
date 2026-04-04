const express = require('express');
const cors = require('cors');
const app = express();
const errorHandler = require('./middleware/error.middleware');


// global middlewares
app.use(cors());
app.use(express.json());


//routes
app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/user', require('./routes/user.routes'))
app.use('/api/record', require('./routes/record.routes'))
app.use('/api/dashboard', require('./routes/dashboard.routes'))

app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'API is healthy' });
}); 

app.use(errorHandler);
module.exports = app;