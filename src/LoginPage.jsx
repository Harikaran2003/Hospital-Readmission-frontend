import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';

const LoginPage = () => {
	const [formData, setFormData] = useState({ email: '', password: '', role: 'doctor' });
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const { login } = useAuth();

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			// Placeholder: authenticate via backend then set role from response
			login({ email: formData.email, role: formData.role });
			navigate(`/dashboard/${formData.role}`);
		} catch (err) {
			alert('Login failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-primary-50 to-white bg-hospital flex items-center justify-center p-4">
			<div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft">
				<h2 className="text-center text-2xl font-semibold text-gray-900">Hospital Readmission System</h2>
				<form onSubmit={handleSubmit} className="mt-6 space-y-4">
					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
						<input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="you@example.com" onChange={handleChange} />
					</div>
					<div>
						<label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
						<input id="password" name="password" type="password" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" placeholder="••••••••" onChange={handleChange} />
					</div>
					<div>
						<label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
						<select id="role" name="role" className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" value={formData.role} onChange={handleChange}>
							<option value="doctor">Doctor</option>
							<option value="admin">Admin</option>
						</select>
					</div>
					<button type="submit" disabled={loading} className="w-full rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-60">{loading ? 'Signing in…' : 'Sign in'}</button>
				</form>
				<p className="mt-4 text-center text-sm text-gray-600">No account? <Link to="/signup" className="text-primary-700 hover:underline">Create one</Link></p>
			</div>
		</div>
	);
};

export default LoginPage;


