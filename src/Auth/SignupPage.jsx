import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SignupPage = () => {
	const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'doctor' });
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			// Placeholder for POST /auth/signup
			// await authApi.signup(formData)
			alert('Signup successful (mock). Please login.');
			navigate('/');
		} catch (err) {
			alert('Signup failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-primary-50 to-white bg-hospital flex items-center justify-center p-4">
			<div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft">
				<h2 className="text-center text-2xl font-semibold text-gray-900">Create account</h2>
				<form onSubmit={handleSubmit} className="mt-6 space-y-4">
					<div>
						<label className="block text-sm font-medium text-gray-700" htmlFor="name">Name</label>
						<input id="name" name="name" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" onChange={handleChange} />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700" htmlFor="email">Email</label>
						<input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" onChange={handleChange} />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700" htmlFor="password">Password</label>
						<input id="password" name="password" type="password" required className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200" onChange={handleChange} />
					</div>
					<div>
						<label className="block text-sm font-medium text-gray-700" htmlFor="role">Role</label>
						<select id="role" name="role" value={formData.role} onChange={handleChange} className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200">
							<option value="doctor">Doctor</option>
							<option value="admin">Admin</option>
						</select>
					</div>
					<button type="submit" disabled={loading} className="w-full rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-60">
						{loading ? 'Creating…' : 'Create account'}
					</button>
				</form>
				<p className="mt-4 text-center text-sm text-gray-600">Have an account? <Link to="/" className="text-primary-700 hover:underline">Log in</Link></p>
			</div>
		</div>
	);
};

export default SignupPage;


