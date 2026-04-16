const { Attendance } = require('../models');
const moment = require('moment');

exports.checkIn = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = moment().format('YYYY-MM-DD');

    // Rule: Allow only ONE check-in per day
    let attendance = await Attendance.findOne({ where: { userId, date: today } });

    if (attendance) {
      return res.status(400).json({ error: 'You have already checked in today.' });
    }

    attendance = await Attendance.create({
      userId,
      date: today,
      checkInTime: new Date()
    });

    res.status(201).json({ message: 'Checked in successfully', attendance });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'You have already checked in today.' });
    }
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = moment().format('YYYY-MM-DD');

    const attendance = await Attendance.findOne({ where: { userId, date: today } });

    if (!attendance) {
      return res.status(400).json({ error: 'You have not checked in today.' });
    }

    if (attendance.checkOutTime) {
      return res.status(400).json({ error: 'You have already checked out today.' });
    }

    const checkOutTime = new Date();
    const checkInTime = new Date(attendance.checkInTime);
    const diffMs = checkOutTime - checkInTime;
    const totalHours = (diffMs / (1000 * 60 * 60)).toFixed(2);

    attendance.checkOutTime = checkOutTime;
    attendance.totalHours = totalHours;
    await attendance.save();

    res.json({ message: 'Checked out successfully', attendance });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getTimesheet = async (req, res) => {
  try {
    const userId = req.user.id;
    const attendances = await Attendance.findAll({
      where: { userId },
      order: [['date', 'DESC']]
    });
    res.json(attendances);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getTodayStatus = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = moment().format('YYYY-MM-DD');
    const attendance = await Attendance.findOne({ where: { userId, date: today } });
    
    if (!attendance) {
      return res.json({ status: 'Not checked-in' });
    }
    if (!attendance.checkOutTime) {
      return res.json({ status: 'Checked-in', attendance });
    }
    return res.json({ status: 'Checked-out', attendance });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
