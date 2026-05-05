const express = require('express');
const router = express.Router();
const {
  createDonation,
  getDonations,
  getDonationById,
  acceptPickup,
  completeDelivery
} = require('../controllers/donationController');
const { auth, requireRole } = require('../middleware/auth');

// GET /api/donations - Get all donations (filtered by role)
router.get('/', auth, getDonations);

// GET /api/donations/:id - Get specific donation
router.get('/:id', auth, getDonationById);

// POST /api/donations - Create new donation (donors only)
router.post('/', auth, requireRole(['donor']), createDonation);

// POST /api/donations/:id/accept - Accept pickup (volunteers only)
router.post('/:id/accept', auth, requireRole(['volunteer']), acceptPickup);

// POST /api/donations/:id/complete - Mark delivery completed (volunteers only)
router.post('/:id/complete', auth, requireRole(['volunteer']), completeDelivery);

module.exports = router;