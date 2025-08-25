import React, { useState } from 'react';
import DoctorMainDashboard from './DoctorMainDashboard.jsx';
import PatientRiskAssessment from './PatientRiskAssessment.jsx';
import CareCoordination from './CareCoordination.jsx';

const DoctorDashboard = () => {
	const [activeTab, setActiveTab] = useState('dashboard');

	const renderTab = () => {
		switch (activeTab) {
			case 'dashboard':
				return <DoctorMainDashboard />;
			case 'risk':
				return <PatientRiskAssessment />;
			case 'care':
				return <CareCoordination />;
			default:
				return <DoctorMainDashboard />;
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-4 sm:p-6 lg:p-8">
			<div className="mx-auto max-w-7xl">
				<div className="mb-4 flex items-center justify-between">
					<h2 className="text-2xl font-semibold text-gray-900">Doctor Dashboard</h2>
				</div>

				<div role="tablist" aria-label="Doctor sections" className="flex flex-wrap gap-2">
					<button
						role="tab"
						onClick={() => setActiveTab('dashboard')}
						className={`rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
							activeTab === 'dashboard' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 shadow-soft'
						}`}
						aria-selected={activeTab === 'dashboard'}
					>
						Dashboard
					</button>
					<button
						role="tab"
						onClick={() => setActiveTab('risk')}
						className={`rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
							activeTab === 'risk' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 shadow-soft'
						}`}
						aria-selected={activeTab === 'risk'}
					>
						Patient Risk Assessment
					</button>
					<button
						role="tab"
						onClick={() => setActiveTab('care')}
						className={`rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
							activeTab === 'care' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 shadow-soft'
						}`}
						aria-selected={activeTab === 'care'}
					>
						Care Coordination
					</button>
				</div>

				<div className="mt-4 rounded-2xl bg-white shadow-soft border border-gray-100 animate-card">
					{renderTab()}
				</div>
			</div>
		</div>
	);
};

export default DoctorDashboard;


