import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, showToast } from '../utils';
import SessionCard from '../components/SessionCard';

function MySessions() {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const { data } = await api.get('/api/my-sessions');
        setSessions(data);
      } catch (error) {
        showToast('Error fetching your sessions', 'error');
      }
    };
    fetchSessions();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Sessions</h2>
        <button
          onClick={() => navigate('/session')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Create New Session
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div
            key={session._id}
            onClick={() => navigate(`/session/${session._id}`)}
            className="cursor-pointer"
          >
            <SessionCard session={session} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MySessions;