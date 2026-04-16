import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Loader } from 'lucide-react';

const Dashboard = () => {
  const [status, setStatus] = useState(null); // 'Not checked-in', 'Checked-in', 'Checked-out'
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStatus = async () => {
    try {
      const res = await api.get('/attendance/status');
      setStatus(res.data.status);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleCheckIn = async () => {
    setActionLoading(true);
    setError('');
    try {
      await api.post('/attendance/check-in');
      await fetchStatus();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to check in');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    setError('');
    try {
      await api.post('/attendance/check-out');
      await fetchStatus();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to check out');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center p-10"><Loader className="w-8 h-8 animate-spin text-blue-600" /></div>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome!</h1>
        <p className="text-gray-600 mb-8">Manage your daily attendance here.</p>

        <div className="mb-8">
          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Current Status</div>
          <div className={`text-2xl font-bold mt-2 ${
            status === 'Checked-in' ? 'text-green-600' :
            status === 'Checked-out' ? 'text-gray-600' : 'text-blue-600'
          }`}>
            {status}
          </div>
        </div>

        {error && <div className="mb-4 text-red-500 bg-red-50 p-3 rounded-md">{error}</div>}

        <div className="flex justify-center gap-4">
          <button
            onClick={handleCheckIn}
            disabled={status !== 'Not checked-in' || actionLoading}
            className={`px-6 py-3 rounded-lg font-medium text-white shadow-md transition-all ${
              status !== 'Not checked-in' || actionLoading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            Check In
          </button>
          
          <button
            onClick={handleCheckOut}
            disabled={status !== 'Checked-in' || actionLoading}
            className={`px-6 py-3 rounded-lg font-medium text-white shadow-md transition-all ${
              status !== 'Checked-in' || actionLoading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            Check Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
