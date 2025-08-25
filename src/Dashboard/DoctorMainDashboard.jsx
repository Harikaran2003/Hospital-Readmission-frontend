import React from 'react';

const DonutChart = ({ segments, size = 220, strokeWidth = 28, title = 'Risk Distribution' }) => {
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
	let offset = 0;

	return (
		<figure className="flex flex-col items-center" aria-label={title}>
			<svg width={size} height={size} role="img" aria-labelledby="donut-title donut-desc">
				<title id="donut-title">{title}</title>
				<desc id="donut-desc">Breakdown of patient risk across categories</desc>
				<g transform={`translate(${size / 2}, ${size / 2})`}>
					<circle r={radius} fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth} />
					{segments.map((seg, idx) => {
						const fraction = seg.value / total;
						const dash = fraction * circumference;
						const dashArray = `${dash} ${circumference - dash}`;
						const dashOffset = -offset;
						offset += dash;
						return (
							<circle
								key={seg.label}
								r={radius}
								fill="none"
								stroke={seg.color}
								strokeWidth={strokeWidth}
								strokeDasharray={dashArray}
								strokeDashoffset={dashOffset}
								transform="rotate(-90)"
								role="presentation"
							/>
						);
					})}
					<text
						x="0"
						y="6"
						textAnchor="middle"
						className="fill-gray-800 text-base font-semibold"
					>
						{total} pts
					</text>
				</g>
			</svg>
			<figcaption className="mt-4 grid grid-cols-3 gap-4 text-sm">
				{segments.map((s) => (
					<div key={s.label} className="flex items-center gap-2">
						<span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
						<span className="text-gray-700">{s.label}</span>
						<span className="ml-auto font-medium text-gray-900">{Math.round((s.value / total) * 100)}%</span>
					</div>
				))}
			</figcaption>
		</figure>
	);
};

const DoctorMainDashboard = () => {
	const alerts = [
		{ message: 'High-risk patient missed follow-up', patient: 'John Smith', time: '2 hours ago' },
		{ message: 'Medication adherence check due', patient: 'Maria Garcia', time: '4 hours ago' },
		{ message: 'Successful intervention completed', patient: 'Robert Johnson', time: '6 hours ago' },
	];

	const segments = [
		{ label: 'High Risk', value: 34, color: '#ef4444' },
		{ label: 'Medium Risk', value: 67, color: '#f59e0b' },
		{ label: 'Low Risk', value: 55, color: '#22c55e' },
	];

	return (
		<div className="p-4 sm:p-6 lg:p-8">
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				<div className="rounded-2xl bg-white p-4 shadow-soft border border-gray-100 animate-card">
					<p className="text-sm text-gray-500">Total Patients</p>
					<p className="mt-1 text-2xl font-semibold text-gray-900">156</p>
				</div>
				<div className="rounded-2xl bg-white p-4 shadow-soft border border-gray-100 animate-card">
					<p className="text-sm text-gray-500">High Risk Patients</p>
					<p className="mt-1 text-2xl font-semibold text-rose-600">34</p>
				</div>
				<div className="rounded-2xl bg-white p-4 shadow-soft border border-gray-100 animate-card">
					<p className="text-sm text-gray-500">Readmission Rate</p>
					<p className="mt-1 text-2xl font-semibold text-gray-900">8.2%</p>
				</div>
				<div className="rounded-2xl bg-white p-4 shadow-soft border border-gray-100 animate-card">
					<p className="text-sm text-gray-500">Target</p>
					<p className="mt-1 text-2xl font-semibold text-gray-900">6.0%</p>
				</div>
			</div>

			<div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
				<div className="rounded-2xl bg-white p-6 shadow-soft border border-gray-100 animate-card">
					<h3 className="mb-4 text-lg font-semibold text-gray-900">Risk Distribution</h3>
					<DonutChart segments={segments} />
				</div>

				<div className="rounded-2xl bg-white p-6 shadow-soft border border-gray-100 animate-card">
					<h3 className="mb-4 text-lg font-semibold text-gray-900">Recent Alerts</h3>
					<ul className="divide-y divide-gray-200">
						{alerts.map((alert, index) => (
							<li key={index} className="py-3 flex items-start gap-3">
								<span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-rose-500" aria-hidden />
								<div>
									<p className="font-medium text-gray-900">{alert.message}</p>
									<p className="text-sm text-gray-600">{alert.patient} • {alert.time}</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
};

export default DoctorMainDashboard;


