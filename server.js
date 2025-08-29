const express = require('express');
require('dotenv').config();
const app = express();


app.use(express.json());

const avisRoutes = require('./routes/avis.route');
app.use('/avis', avisRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`✅ Service Auth lancé sur le port ${PORT}`);
});
