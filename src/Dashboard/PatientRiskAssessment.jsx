import React, { useMemo, useState } from 'react';

const mockPatients = [
	{ name: 'John Smith', mrn: 'MRN001234', lastDischarge: '2025-08-02', diagnosis: 'Heart Failure', score: 85, level: 'High', carePlan: 'HF pathway' },
	{ name: 'Maria Garcia', mrn: 'MRN005678', lastDischarge: '2025-08-11', diagnosis: 'Pneumonia', score: 65, level: 'Medium', carePlan: 'Pulmonary rehab' },
	{ name: 'Robert Johnson', mrn: 'MRN009012', lastDischarge: '2025-08-07', diagnosis: 'Acute MI', score: 75, level: 'High', carePlan: 'Cardiac rehab' },
	{ name: 'Ava Patel', mrn: 'MRN003456', lastDischarge: '2025-08-13', diagnosis: 'COPD', score: 42, level: 'Low', carePlan: 'Inhaler check' },
	{ name: 'Liam Nguyen', mrn: 'MRN007891', lastDischarge: '2025-08-01', diagnosis: 'CHF', score: 58, level: 'Medium', carePlan: 'Diuretic mgmt' },
];

const levelBadge = (level) => {
	switch (level) {
		case 'High':
			return 'inline-flex items-center rounded-full bg-rose-50 px-2 py-0.5 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-200';
		case 'Medium':
			return 'inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200';
		default:
			return 'inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200';
	}
};

const PatientRiskAssessment = () => {
	const [query, setQuery] = useState('');

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return mockPatients;
		return mockPatients.filter((p) =>
			[p.name, p.mrn, p.diagnosis, p.carePlan].some((v) => v.toLowerCase().includes(q))
		);
	}, [query]);

	return (
		<div className="p-4">
			<div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<h3 className="text-lg font-semibold text-gray-900">Patient Risk Assessment</h3>
				<div className="relative w-full sm:w-80">
					<input
						type="text"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search by name, MRN, diagnosis, care plan"
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-9 text-sm shadow-soft placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
						aria-label="Search patients"
					/>
					<span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-gray-400" aria-hidden>⌕</span>
				</div>
			</div>

			<div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white animate-card">
				<table className="min-w-full divide-y divide-gray-200">
					<thead className="bg-gray-50">
						<tr>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Patient</th>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">MRN</th>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Last Discharge</th>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Risk %</th>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Flags</th>
							<th scope="col" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">Care Plan</th>
							<th scope="col" className="px-4 py-3" />
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200 bg-white">
						{filtered.map((p) => (
							<tr key={p.mrn} className="hover:bg-gray-50">
								<td className="px-4 py-3 text-sm text-gray-900">{p.name}</td>
								<td className="px-4 py-3 text-sm text-gray-700">{p.mrn}</td>
								<td className="px-4 py-3 text-sm text-gray-700">{p.lastDischarge}</td>
								<td className="px-4 py-3 text-sm font-medium text-gray-900">{p.score}%</td>
								<td className="px-4 py-3 text-sm"><span className={levelBadge(p.level)}>{p.level}</span></td>
								<td className="px-4 py-3 text-sm text-gray-700">{p.carePlan}</td>
								<td className="px-4 py-3 text-right">
									<button
										className="rounded-lg bg-primary-600 px-3 py-1.5 text-sm font-medium text-white shadow-soft hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
										onClick={() => alert(`Initiating interventions for ${p.name}`)}
									>
										Initiate
									</button>
								</td>
							</tr>
						))}
						{filtered.length === 0 && (
							<tr>
								<td colSpan={7} className="px-4 py-8 text-center text-sm text-gray-500">No patients found.</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default PatientRiskAssessment;


