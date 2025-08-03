import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, showToast } from '../utils';
import { debounce } from 'lodash';

function SessionEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    _id: id || '',
    title: '',
    tags: '',
    json_file_url: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (id) {
      fetchSession();
    }
  }, [id]);

  const fetchSession = async () => {
    try {
      const { data } = await api.get(`/api/my-sessions/${id}`);
      setFormData({
        _id: data._id,
        title: data.title,
        tags: data.tags.join(', '),
        json_file_url: data.json_file_url,
      });
    } catch (error) {
      showToast('Error fetching session', 'error');
    }
  };

  const debouncedSave = debounce(async (data) => {
    console.log('Token:', localStorage.getItem('token')); // Debug
  console.log('Axios headers:', api.defaults.headers.common); // Debug
    try {
      setIsSaving(true);
      await api.post('/api/my-sessions/save-draft', data);
      showToast('Draft saved automatically');
    } catch (error) {
      showToast('Error auto-saving draft', 'error');
    } finally {
      setIsSaving(false);
    }
  }, 5000);

  useEffect(() => {
    if (formData.title && formData.json_file_url) {
      debouncedSave(formData);
    }
    return () => debouncedSave.cancel();
  }, [formData]);

  const handleSubmit = async (e, status) => {
    e.preventDefault();
    try {
      if (status === 'draft') {
        await api.post('/api/my-sessions/save-draft', formData);
        showToast('Draft saved');
      } else {
        await api.post('/api/my-sessions/publish', { id: formData._id });
        showToast('Session published');
      }
      navigate('/my-sessions');
    } catch (error) {
      console.log('Save draft error:', error.response);
      showToast(`Error ${status === 'draft' ? 'saving draft' : 'publishing session'}`, 'error');
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Session Editor</h2>
      <form>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Tags (comma-separated)</label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">JSON File URL</label>
          <input
            type="url"
            value={formData.json_file_url}
            onChange={(e) => setFormData({ ...formData, json_file_url: e.target.value })}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>
        <div className="flex space-x-4">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'draft')}
            className="flex-1 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'publish')}
            className="flex-1 bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
            disabled={isSaving}
          >
            Publish
          </button>
        </div>
      </form>
    </div>
  );
}

export default SessionEditor;