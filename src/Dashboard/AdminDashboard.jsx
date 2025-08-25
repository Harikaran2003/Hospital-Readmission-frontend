import React from 'react';

const ProgressRing = ({ value, size = 140, strokeWidth = 16, color = '#2563eb', bg = '#e5e7eb', label = 'Progress' }) => {
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const clamped = Math.max(0, Math.min(100, value));
	const dash = (clamped / 100) * circumference;
	return (
		<svg width={size} height={size} role="img" aria-label={`${label}: ${clamped}%`}>
			<g transform={`translate(${size / 2}, ${size / 2})`}>
				<circle r={radius} fill="none" stroke={bg} strokeWidth={strokeWidth} />
				<circle r={radius} fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={`${dash} ${circumference - dash}`} transform="rotate(-90)" />
				<text x="0" y="6" textAnchor="middle" className="fill-gray-900 text-xl font-semibold">{clamped}%</text>
			</g>
		</svg>
	);
};

const AdminDashboard = () => {
	const kpis = [
		{ label: 'Prediction Accuracy', value: '84.2%' },
		{ label: 'Sensitivity', value: '78.9%' },
		{ label: 'Specificity', value: '87.1%' },
	];

	const versions = [
		{ version: 'v1.3', auc: 0.86, aupr: 0.62, f1: 0.74 },
		{ version: 'v1.2', auc: 0.84, aupr: 0.59, f1: 0.72 },
		{ version: 'v1.1', auc: 0.82, aupr: 0.57, f1: 0.70 },
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-4 sm:p-6 lg:p-8">
			<div className="mx-auto max-w-7xl">
				<h2 className="mb-4 text-2xl font-semibold text-gray-900">Admin Dashboard</h2>

				<div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{kpis.map((k) => (
						<div key={k.label} className="rounded-2xl bg-white p-4 shadow-soft border border-gray-100 animate-card">
							<p className="text-sm text-gray-500">{k.label}</p>
							<p className="mt-1 text-2xl font-semibold text-primary-700">{k.value}</p>
						</div>
					))}
				</div>

				<div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
					<div className="rounded-2xl bg-gradient-to-br from-primary-50 to-white p-6 shadow-soft border border-gray-100 animate-card">
						<h3 className="mb-2 text-lg font-semibold text-gray-900">Cost Impact</h3>
						<p className="text-sm text-gray-600">Total Savings YTD</p>
						<p className="text-3xl font-semibold text-emerald-600">$349,600</p>
						<p className="mt-2 text-sm text-gray-700">Prevented Readmissions: <span className="font-medium text-gray-900">23</span> (This month)</p>
					</div>
					<div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-white p-6 shadow-soft border border-gray-100 animate-card">
						<h3 className="mb-2 text-lg font-semibold text-gray-900">Readmission Reduction</h3>
						<div className="flex items-center gap-6">
							<ProgressRing value={18.2} label="Current Reduction" color="#16a34a" />
							<div>
								<p className="text-sm text-gray-600">Reduction Target</p>
								<p className="text-2xl font-semibold text-gray-900">15%</p>
								<p className="mt-2 text-sm text-gray-600">Current Reduction</p>
								<p className="text-xl font-semibold text-emerald-600">18.2%</p>
							</div>
						</div>
					</div>
				</div>

				<div className="rounded-2xl bg-white p-6 shadow-soft border border-gray-100 animate-card">
					<h3 className="mb-4 text-lg font-semibold text-gray-900">Model Versions</h3>
					<div className="overflow-x-auto">
						<table className="min-w-full divide-y divide-gray-200">
							<thead className="bg-gray-50">
								<tr>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Version</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">AUC</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">AUPR</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">F1</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-200 bg-white">
								{versions.map((v) => (
									<tr key={v.version} className="hover:bg-gray-50">
										<td className="px-4 py-3 text-sm font-medium text-gray-900">{v.version}</td>
										<td className="px-4 py-3 text-sm text-gray-700">{v.auc.toFixed(2)}</td>
										<td className="px-4 py-3 text-sm text-gray-700">{v.aupr.toFixed(2)}</td>
										<td className="px-4 py-3 text-sm text-gray-700">{v.f1.toFixed(2)}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AdminDashboard;


