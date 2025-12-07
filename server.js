const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const replicaAppName = process.env.APP_NAME || 'Could not fetch app name';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`${replicaAppName} is running on port ${PORT}`);
    console.log(`Replica App Name: ${replicaAppName}`);
});
