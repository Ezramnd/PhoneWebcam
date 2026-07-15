const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());

app.use(
    "/phone",
    express.static(
        path.join(__dirname, "../client-phone")
    )
);

app.use(
    "/pc",
    express.static(
        path.join(__dirname, "../client-pc")
    )
);

module.exports = app;