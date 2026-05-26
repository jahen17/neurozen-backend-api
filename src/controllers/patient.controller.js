const pool = require('../config/db');

const getPatients = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM patients ORDER BY id ASC'
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting patients',
      error: error.message
    });
  }
};

const getPatientById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM patients WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting patient',
      error: error.message
    });
  }
};

const createPatient = async (req, res) => {
  try {
    const { full_name, email, phone } = req.body;

    if (!full_name || !email) {
      return res.status(400).json({
        message: 'Full name and email are required'
      });
    }

    const result = await pool.query(
      `INSERT INTO patients (full_name, email, phone)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [full_name, email, phone]
    );

    res.status(201).json({
      message: 'Patient created successfully',
      patient: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating patient',
      error: error.message
    });
  }
};

const updatePatient = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, phone } = req.body;

    if (!full_name || !email) {
      return res.status(400).json({
        message: 'Full name and email are required'
      });
    }

    const result = await pool.query(
      `UPDATE patients
       SET full_name = $1,
           email = $2,
           phone = $3
       WHERE id = $4
       RETURNING *`,
      [full_name, email, phone, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json({
      message: 'Patient updated successfully',
      patient: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating patient',
      error: error.message
    });
  }
};

const deletePatient = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM patients WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Patient not found'
      });
    }

    res.json({
      message: 'Patient deleted successfully',
      patient: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting patient',
      error: error.message
    });
  }
};

module.exports = {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient
};