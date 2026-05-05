const Donation = require('../models/Donation');

const createDonation = async (req, res) => {
  try {
    const { title, description, quantity, foodType, expiryDate, pickupAddress, pickupLocation } = req.body;

    const donation = new Donation({
      title,
      description,
      quantity,
      foodType,
      expiryDate,
      pickupAddress,
      pickupLocation: pickupLocation ? {
        type: 'Point',
        coordinates: [pickupLocation.longitude || 0, pickupLocation.latitude || 0]
      } : undefined,
      donor: req.user._id
    });

    await donation.save();
    await donation.populate('donor', 'name email');

    res.status(201).json({
      message: 'Donation created successfully',
      donation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getDonations = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'donor') {
      query.donor = req.user._id;
    }
    // Volunteers can see all pending donations

    const donations = await Donation.find(query)
      .populate('donor', 'name email phone')
      .populate('volunteer', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ donations });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getDonationById = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('donor', 'name email phone address')
      .populate('volunteer', 'name email phone');

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    res.json({ donation });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const acceptPickup = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    if (donation.status !== 'pending') {
      return res.status(400).json({ message: 'Donation is not available for pickup' });
    }

    donation.volunteer = req.user._id;
    donation.status = 'accepted';
    donation.acceptedAt = new Date();

    await donation.save();
    await donation.populate('donor', 'name email phone');
    await donation.populate('volunteer', 'name email phone');

    res.json({
      message: 'Pickup accepted successfully',
      donation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const completeDelivery = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    if (donation.status !== 'accepted') {
      return res.status(400).json({ message: 'Donation must be accepted before completion' });
    }

    if (donation.volunteer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the assigned volunteer can complete this delivery' });
    }

    donation.status = 'completed';
    donation.completedAt = new Date();

    await donation.save();
    await donation.populate('donor', 'name email phone');
    await donation.populate('volunteer', 'name email phone');

    res.json({
      message: 'Delivery completed successfully',
      donation
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createDonation,
  getDonations,
  getDonationById,
  acceptPickup,
  completeDelivery
};