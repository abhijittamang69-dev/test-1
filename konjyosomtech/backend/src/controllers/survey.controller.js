import Survey from '../models/Survey.js';

export const createSurvey = async (req, res) => {
  try {
    const survey = await Survey.create({
      ...req.body,
      customer: req.user._id
    });
    await survey.populate('customer');
    res.status(201).json({ success: true, survey });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSurveys = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'customer') query.customer = req.user._id;

    const surveys = await Survey.find(query)
      .populate('customer', 'name email phone')
      .populate('technician', 'name email')
      .sort({ createdAt: -1 });

    res.json({ success: true, surveys });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSurvey = async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id)
      .populate('customer', 'name email phone')
      .populate('technician', 'name email');

    if (!survey) {
      return res.status(404).json({ success: false, message: 'Survey not found' });
    }
    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSurvey = async (req, res) => {
  try {
    const survey = await Survey.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('customer technician');
    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const assignSurveyTechnician = async (req, res) => {
  try {
    const { technicianId, scheduledDate, scheduledTime } = req.body;
    const survey = await Survey.findByIdAndUpdate(
      req.params.id,
      {
        technician: technicianId,
        scheduledDate,
        scheduledTime,
        status: 'scheduled'
      },
      { new: true }
    ).populate('customer technician');
    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const completeSurvey = async (req, res) => {
  try {
    const { findings, recommendations, estimatedCost } = req.body;
    const survey = await Survey.findByIdAndUpdate(
      req.params.id,
      {
        findings,
        recommendations,
        estimatedCost,
        status: 'completed',
        completionDate: new Date()
      },
      { new: true }
    ).populate('customer technician');
    res.json({ success: true, survey });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
