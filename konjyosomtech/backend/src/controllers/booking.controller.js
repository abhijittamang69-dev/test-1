import Booking from '../models/Booking.js';
import Service from '../models/Service.js';
import { sendBookingConfirmation } from '../utils/sendEmail.js';

// @desc    Create booking
// @route   POST /api/bookings
export const createBooking = async (req, res) => {
  try {
    const { serviceId, scheduledDate, scheduledTime, location, description, priority } = req.body;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const booking = await Booking.create({
      customer: req.user._id,
      service: serviceId,
      scheduledDate,
      scheduledTime,
      location,
      description,
      priority: priority || 'medium',
      estimatedCost: service.price
    });

    await booking.populate('service customer');

    // Send confirmation email
    try {
      await sendBookingConfirmation(booking, req.user);
    } catch (emailError) {
      console.error('Email send failed:', emailError);
    }

    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all bookings (admin/technician)
// @route   GET /api/bookings
export const getBookings = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'customer') {
      query.customer = req.user._id;
    } else if (req.user.role === 'technician') {
      query.technician = req.user._id;
    }
    // Admin sees all

    const { status, priority, page = 1, limit = 10 } = req.query;
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const bookings = await Booking.find(query)
      .populate('customer', 'name email phone')
      .populate('service', 'title category price')
      .populate('technician', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Booking.countDocuments(query);

    res.json({
      success: true,
      bookings,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
export const getBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customer', 'name email phone address')
      .populate('service', 'title description price')
      .populate('technician', 'name email phone');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Authorization check
    if (req.user.role === 'customer' && booking.customer._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }
    if (req.user.role === 'technician' && booking.technician?._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
export const updateStatus = async (req, res) => {
  try {
    const { status, notes, finalCost } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Role-based status change rules
    if (req.user.role === 'technician') {
      // Technician can only update their assigned bookings to 'completed'
      if (booking.technician?.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not assigned to this booking' });
      }
      if (status !== 'completed') {
        return res.status(403).json({ success: false, message: 'Technician can only mark as completed' });
      }
    }

    booking.status = status;
    if (notes) booking.completionNotes = notes;
    if (finalCost) booking.finalCost = finalCost;
    if (status === 'completed') booking.completionDate = new Date();

    await booking.save();
    await booking.populate('customer service technician');

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Assign technician
// @route   PUT /api/bookings/:id/assign
export const assignTechnician = async (req, res) => {
  try {
    const { technicianId } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { technician: technicianId, status: 'confirmed' },
      { new: true }
    ).populate('customer service technician');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add review
// @route   PUT /api/bookings/:id/review
export const addReview = async (req, res) => {
  try {
    const { rating, review } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ success: false, message: 'Can only review completed bookings' });
    }

    booking.rating = rating;
    booking.review = review;
    await booking.save();

    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
