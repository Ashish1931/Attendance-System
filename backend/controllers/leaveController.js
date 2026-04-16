const { LeaveRequest } = require('../models');

exports.applyLeave = async (req, res) => {
  try {
    const { startDate, endDate, leaveType, reason } = req.body;
    const userId = req.user.id;

    if (!startDate || !endDate || !leaveType) {
      return res.status(400).json({ error: 'Please provide start date, end date, and leave type.' });
    }

    const leave = await LeaveRequest.create({
      userId,
      startDate,
      endDate,
      leaveType,
      reason,
      status: 'Pending'
    });

    res.status(201).json({ message: 'Leave application submitted successfully', leave });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getLeaves = async (req, res) => {
  try {
    const userId = req.user.id;
    const leaves = await LeaveRequest.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    res.json(leaves);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Optional: for admins
exports.updateLeaveStatus = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { id } = req.params;
    const { status } = req.body;

    const leave = await LeaveRequest.findByPk(id);
    if (!leave) {
      return res.status(404).json({ error: 'Leave request not found' });
    }

    leave.status = status;
    await leave.save();

    res.json({ message: 'Leave status updated successfully', leave });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
