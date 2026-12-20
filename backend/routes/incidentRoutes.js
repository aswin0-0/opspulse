const express = require('express');
const Incident = require('../models/Incident');

const router = express.Router();

// GET /api/incidents?status=Open&severity=Critical
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.severity && req.query.severity !== 'All') {
      filter.severity = req.query.severity;
    }
    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    next(err);
  }
});

// POST /api/incidents
router.post('/', async (req, res, next) => {
  try {
    const incident = await Incident.create(req.body);
    res.status(201).json(incident);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/incidents/:id
router.patch('/:id', async (req, res, next) => {
  try {
    const allowed = {};
    if (req.body.status) allowed.status = req.body.status;
    if (req.body.severity) allowed.severity = req.body.severity;
    if (req.body.description) allowed.description = req.body.description;

    const updated = await Incident.findByIdAndUpdate(req.params.id, allowed, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/incidents/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Incident.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Incident not found' });
    }
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;