const express = require('express');

const {
  getPsychologists,
  getPsychologistById,
  createPsychologist,
  updatePsychologist,
  deletePsychologist
} = require('../controllers/psychologist.controller');

const router = express.Router();

router.get('/', getPsychologists);
router.get('/:id', getPsychologistById);
router.post('/', createPsychologist);
router.put('/:id', updatePsychologist);
router.delete('/:id', deletePsychologist);

module.exports = router;