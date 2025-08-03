import { useState } from 'react';
import { setAuthToken, showToast } from '../utils';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils';

function AuthForm({ isRegister }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const { data } = await api.post(endpoint, formData);
      console.log('Login response:', data);
      setAuthToken(data.token);
      // Dispatch custom event to notify auth change
      window.dispatchEvent(new Event('authChange'));
      showToast(isRegister ? 'Registration successful' : 'Login successful');
      navigate('/');
    } catch (error) {
      showToast(error.response?.data?.message || 'An error occurred', 'error');
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {isRegister ? 'Register' : 'Login'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {isRegister ? 'Register' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default AuthForm;