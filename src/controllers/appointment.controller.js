const pool = require('../config/db');

const getAppointments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        appointments.id,
        patients.full_name AS patient_name,
        psychologists.full_name AS psychologist_name,
        psychologists.specialty,
        appointments.appointment_date,
        appointments.status,
        appointments.notes,
        appointments.created_at
      FROM appointments
      INNER JOIN patients 
        ON appointments.patient_id = patients.id
      INNER JOIN psychologists 
        ON appointments.psychologist_id = psychologists.id
      ORDER BY appointments.appointment_date ASC
    `);

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting appointments',
      error: error.message
    });
  }
};

const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(`
      SELECT 
        appointments.id,
        patients.full_name AS patient_name,
        psychologists.full_name AS psychologist_name,
        psychologists.specialty,
        appointments.appointment_date,
        appointments.status,
        appointments.notes,
        appointments.created_at
      FROM appointments
      INNER JOIN patients 
        ON appointments.patient_id = patients.id
      INNER JOIN psychologists 
        ON appointments.psychologist_id = psychologists.id
      WHERE appointments.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Appointment not found'
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting appointment',
      error: error.message
    });
  }
};

const createAppointment = async (req, res) => {
  try {
    const {
      patient_id,
      psychologist_id,
      appointment_date,
      status,
      notes
    } = req.body;

    if (!patient_id || !psychologist_id || !appointment_date) {
      return res.status(400).json({
        message: 'Patient, psychologist and appointment date are required'
      });
    }

    const result = await pool.query(
      `INSERT INTO appointments 
       (patient_id, psychologist_id, appointment_date, status, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        patient_id,
        psychologist_id,
        appointment_date,
        status || 'pending',
        notes
      ]
    );

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating appointment',
      error: error.message
    });
  }
};

const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      patient_id,
      psychologist_id,
      appointment_date,
      status,
      notes
    } = req.body;

    if (!patient_id || !psychologist_id || !appointment_date || !status) {
      return res.status(400).json({
        message: 'Patient, psychologist, appointment date and status are required'
      });
    }

    const result = await pool.query(
      `UPDATE appointments
       SET patient_id = $1,
           psychologist_id = $2,
           appointment_date = $3,
           status = $4,
           notes = $5
       WHERE id = $6
       RETURNING *`,
      [
        patient_id,
        psychologist_id,
        appointment_date,
        status,
        notes,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Appointment not found'
      });
    }

    res.json({
      message: 'Appointment updated successfully',
      appointment: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating appointment',
      error: error.message
    });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid appointment status'
      });
    }

    const result = await pool.query(
      `UPDATE appointments
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Appointment not found'
      });
    }

    res.json({
      message: 'Appointment status updated successfully',
      appointment: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating appointment status',
      error: error.message
    });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM appointments WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Appointment not found'
      });
    }

    res.json({
      message: 'Appointment deleted successfully',
      appointment: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting appointment',
      error: error.message
    });
  }
};

module.exports = {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment
};