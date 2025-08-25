import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import DoctorDashboard from './Dashboard/DoctorDashboard.jsx';
import AdminDashboard from './Dashboard/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

const DashboardRouter = () => {
	const { role } = useParams();
	const { user } = useAuth();

	if (!user) return <Navigate to="/" replace />;
	if (user.role !== role) return <Navigate to={`/dashboard/${user.role}`} replace />;

	if (role === 'doctor') {
		return <DoctorDashboard />;
	}

	if (role === 'admin') {
		return <AdminDashboard />;
	}

	return <p className="p-6 text-gray-700">Invalid role</p>;
};

export default DashboardRouter;


