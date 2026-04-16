import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Loader } from 'lucide-react';

const ApplyLeave = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'Sick',
    reason: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchLeaves = async () => {
    try {
      const res = await api.get('/leave');
      setLeaves(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      await api.post('/leave/apply', formData);
      setMessage({ type: 'success', text: 'Leave application submitted successfully!' });
      setFormData({ startDate: '', endDate: '', leaveType: 'Sick', reason: '' });
      fetchLeaves();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to submit application' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Apply Form */}
      <div className="bg-white rounded-xl shadow-lg p-6 h-fit">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Apply for Leave</h2>
        {message.text && (
          <div className={`mb-4 p-3 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message.text}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input type="date" name="startDate" required value={formData.startDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="date" name="endDate" required value={formData.endDate} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
            <select name="leaveType" required value={formData.leaveType} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500">
              <option value="Sick">Sick Leave</option>
              <option value="Casual">Casual Leave</option>
              <option value="Earned">Earned Leave</option>
              <option value="Unpaid">Unpaid Leave</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
            <textarea name="reason" rows="3" value={formData.reason} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
          </div>
          <button type="submit" disabled={submitting} className={`w-full py-2 px-4 rounded-md font-medium text-white shadow-md transition-colors ${submitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>

      {/* History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Leave History</h2>
        {loading ? (
          <div className="flex justify-center p-10"><Loader className="w-8 h-8 animate-spin text-blue-600" /></div>
        ) : (
          <div className="space-y-4">
            {leaves.length > 0 ? leaves.map((leave) => (
              <div key={leave.id} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center bg-gray-50">
                <div>
                  <div className="font-semibold text-gray-800">{leave.leaveType} Leave</div>
                  <div className="text-sm text-gray-500">{leave.startDate} to {leave.endDate}</div>
                  {leave.reason && <div className="text-sm text-gray-600 mt-1 italic">"{leave.reason}"</div>}
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    leave.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    leave.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {leave.status}
                  </span>
                </div>
              </div>
            )) : (
              <div className="text-center text-gray-500">No leave requests found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyLeave;
