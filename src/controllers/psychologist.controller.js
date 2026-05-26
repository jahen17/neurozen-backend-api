const pool = require('../config/db');

const getPsychologists = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM psychologists ORDER BY id ASC'
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting psychologists',
      error: error.message
    });
  }
};

const getPsychologistById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM psychologists WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Psychologist not found'
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: 'Error getting psychologist',
      error: error.message
    });
  }
};

const createPsychologist = async (req, res) => {
  try {
    const { full_name, specialty, email } = req.body;

    if (!full_name || !specialty || !email) {
      return res.status(400).json({
        message: 'Full name, specialty and email are required'
      });
    }

    const result = await pool.query(
      `INSERT INTO psychologists (full_name, specialty, email)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [full_name, specialty, email]
    );

    res.status(201).json({
      message: 'Psychologist created successfully',
      psychologist: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error creating psychologist',
      error: error.message
    });
  }
};

const updatePsychologist = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, specialty, email } = req.body;

    if (!full_name || !specialty || !email) {
      return res.status(400).json({
        message: 'Full name, specialty and email are required'
      });
    }

    const result = await pool.query(
      `UPDATE psychologists
       SET full_name = $1,
           specialty = $2,
           email = $3
       WHERE id = $4
       RETURNING *`,
      [full_name, specialty, email, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Psychologist not found'
      });
    }

    res.json({
      message: 'Psychologist updated successfully',
      psychologist: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error updating psychologist',
      error: error.message
    });
  }
};

const deletePsychologist = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM psychologists WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: 'Psychologist not found'
      });
    }

    res.json({
      message: 'Psychologist deleted successfully',
      psychologist: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error deleting psychologist',
      error: error.message
    });
  }
};

module.exports = {
  getPsychologists,
  getPsychologistById,
  createPsychologist,
  updatePsychologist,
  deletePsychologist
};