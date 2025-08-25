import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(() => {
		try {
			const raw = localStorage.getItem('hrps_user');
			return raw ? JSON.parse(raw) : null;
		} catch {
			return null;
		}
	});

	useEffect(() => {
		if (user) localStorage.setItem('hrps_user', JSON.stringify(user));
		else localStorage.removeItem('hrps_user');
	}, [user]);

	const login = useCallback((payload) => {
		// payload: { email, role, token? }
		setUser({ email: payload.email, role: payload.role, token: payload.token || null });
	}, []);

	const logout = useCallback(() => {
		setUser(null);
	}, []);

	const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const ctx = useContext(AuthContext);
	if (!ctx) throw new Error('useAuth must be used within AuthProvider');
	return ctx;
};


