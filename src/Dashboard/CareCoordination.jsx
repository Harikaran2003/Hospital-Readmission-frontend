import React, { useMemo, useState } from 'react';

const initialTasks = [
	{ id: 't1', patient: 'John Smith', title: 'Follow-up call', owner: 'Dr. Lee', due: '2025-08-16', status: 'Open' },
	{ id: 't2', patient: 'Maria Garcia', title: 'Medication adherence check', owner: 'Nurse Patel', due: '2025-08-15', status: 'Open' },
	{ id: 't3', patient: 'Robert Johnson', title: 'Schedule cardiology visit', owner: 'Coordinator Kim', due: '2025-08-18', status: 'Done' },
];

const statusPill = (s) =>
	s === 'Done'
		? 'inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200'
		: 'inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-200';

const CareCoordination = () => {
	const [tasks, setTasks] = useState(initialTasks);
	const [filter, setFilter] = useState('All');

	const visible = useMemo(() => (filter === 'All' ? tasks : tasks.filter((t) => t.status === filter)), [tasks, filter]);

	const toggleStatus = (id) => {
		setTasks((prev) =>
			prev.map((t) => (t.id === id ? { ...t, status: t.status === 'Done' ? 'Open' : 'Done' } : t))
		);
	};

	return (
		<div className="p-4">
			<div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<h3 className="text-lg font-semibold text-gray-900">Care Coordination</h3>
				<div className="flex items-center gap-2">
					<label htmlFor="status" className="text-sm text-gray-700">Status</label>
					<select
						id="status"
						className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-sm shadow-soft focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
						value={filter}
						onChange={(e) => setFilter(e.target.value)}
					>
						<option>All</option>
						<option>Open</option>
						<option>Done</option>
					</select>
				</div>
			</div>

			<ul className="divide-y divide-gray-200 rounded-2xl bg-white shadow-soft border border-gray-100 animate-card">
				{visible.map((t) => (
					<li key={t.id} className="flex items-center gap-4 px-4 py-3">
						<div className="min-w-0 flex-1">
							<p className="truncate text-sm font-medium text-gray-900">{t.title}</p>
							<p className="truncate text-sm text-gray-600">{t.patient} • Owner: {t.owner} • Due: {t.due}</p>
						</div>
						<span className={statusPill(t.status)}>{t.status}</span>
						<div className="flex gap-2">
							<button
								className="rounded-lg bg-primary-600 px-3 py-1.5 text-sm font-medium text-white shadow-soft hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
								onClick={() => toggleStatus(t.id)}
							>
								{t.status === 'Done' ? 'Reopen' : 'Mark Done'}
							</button>
						</div>
					</li>
				))}
				{visible.length === 0 && (
					<li className="px-4 py-8 text-center text-sm text-gray-500">No tasks.</li>
				)}
			</ul>
		</div>
	);
};

export default CareCoordination;


