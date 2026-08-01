const express = require('express');
const app = express();
const cors = require('cors');
const api = require('./api');
app.use(cors());
app.use(express.json());
const bodyParser = require('body-parser');
app.use('/member-api' , api);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extend : true }));
const PORT = process.env.PORT || 5000
app.listen(PORT , () => {
    console.log(`Server Running on Port ${PORT}`)
});
