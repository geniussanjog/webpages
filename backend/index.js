
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use('/api/auth', require('./routes/auth'));
app.use('/api/publications', require('./routes/publications'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/public', require('./routes/public'));
app.use('/api/conferences', require('./routes/conferences'));
app.use('/api/workshops', require('./routes/workshops'));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
