const express = require('express');
const cors = require('cors');

const patientRoutes = require('./routes/patient.routes');
const psychologistRoutes = require('./routes/psychologist.routes');
const appointmentRoutes = require('./routes/appointment.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'NeuroZen Backend API is running successfully'
  });
});

app.use('/api/patients', patientRoutes);
app.use('/api/psychologists', psychologistRoutes);
app.use('/api/appointments', appointmentRoutes);

module.exports = app;