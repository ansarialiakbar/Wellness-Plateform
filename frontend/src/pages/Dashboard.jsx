import { useState, useEffect } from 'react';
import { api, showToast } from '../utils';
import SessionCard from '../components/SessionCard';

function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const { data } = await api.get('/api/sessions');
        setSessions(data);
      } catch (error) {
        showToast('Error fetching sessions', 'error');
      }
    };
    fetchSessions();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Public Wellness Sessions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <SessionCard key={session._id} session={session} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;