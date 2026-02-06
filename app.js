const express = require('express');
const clinicaRoutes = require('./routes/clinica.routes');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', clinicaRoutes);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

module.exports = app;