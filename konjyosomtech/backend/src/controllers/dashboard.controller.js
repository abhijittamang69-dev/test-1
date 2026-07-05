import Booking from '../models/Booking.js';
import User from '../models/User.js';
import Enquiry from '../models/Enquiry.js';
import Survey from '../models/Survey.js';
import Project from '../models/Project.js';

export const getStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      totalBookings,
      totalUsers,
      totalEnquiries,
      totalSurveys,
      totalProjects,
      pendingBookings,
      completedBookings,
      monthlyBookings,
      recentBookings,
      recentEnquiries
    ] = await Promise.all([
      Booking.countDocuments(),
      User.countDocuments(),
      Enquiry.countDocuments(),
      Survey.countDocuments(),
      Project.countDocuments(),
      Booking.countDocuments({ status: 'pending' }),
      Booking.countDocuments({ status: 'completed' }),
      Booking.countDocuments({ createdAt: { $gte: startOfMonth } }),
      Booking.find().populate('customer service').sort({ createdAt: -1 }).limit(5),
      Enquiry.find().sort({ createdAt: -1 }).limit(5)
    ]);

    // Revenue calculation
    const revenue = await Booking.aggregate([
      { $match: { status: 'completed', finalCost: { $exists: true } } },
      { $group: { _id: null, total: { $sum: '$finalCost' } } }
    ]);

    // Bookings by status for chart
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Bookings by month for chart
    const bookingsByMonth = await Booking.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } },
      { $limit: 12 }
    ]);

    res.json({
      success: true,
      stats: {
        totalBookings,
        totalUsers,
        totalEnquiries,
        totalSurveys,
        totalProjects,
        pendingBookings,
        completedBookings,
        monthlyBookings,
        totalRevenue: revenue[0]?.total || 0,
        bookingsByStatus,
        bookingsByMonth
      },
      recentBookings,
      recentEnquiries
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTechnicianStats = async (req, res) => {
  try {
    const technicianId = req.user._id;

    const [
      assignedBookings,
      completedBookings,
      inProgressBookings,
      totalRevenue
    ] = await Promise.all([
      Booking.countDocuments({ technician: technicianId }),
      Booking.countDocuments({ technician: technicianId, status: 'completed' }),
      Booking.countDocuments({ technician: technicianId, status: 'in-progress' }),
      Booking.aggregate([
        { $match: { technician: technicianId, status: 'completed' } },
        { $group: { _id: null, total: { $sum: '$finalCost' } } }
      ])
    ]);

    const upcomingBookings = await Booking.find({
      technician: technicianId,
      scheduledDate: { $gte: new Date() },
      status: { $in: ['confirmed', 'in-progress'] }
    }).populate('customer service').sort({ scheduledDate: 1 }).limit(5);

    res.json({
      success: true,
      stats: {
        assignedBookings,
        completedBookings,
        inProgressBookings,
        totalRevenue: totalRevenue[0]?.total || 0
      },
      upcomingBookings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
