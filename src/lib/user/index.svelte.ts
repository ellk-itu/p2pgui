import { p2p } from '#lib/p2plib.svelte.ts';
import type { LoginRequest, RegisterRequest, User } from 'p2plib';

const USER_TOKEN_KEY = 'USER_TOKEN';

export const user: User | object = $state({});

export const login = async (req: LoginRequest) => {
	const res = await p2p.login(req);
	localStorage.setItem(USER_TOKEN_KEY, res.accessToken);
	Object.assign(user, res.user);
};

export const register = async (req: RegisterRequest) => {
	const res = await p2p.register(req);
	localStorage.setItem(USER_TOKEN_KEY, res.accessToken);
	Object.assign(user, res.user);
};

export const logout = () => {
	localStorage.removeItem(USER_TOKEN_KEY);
};

export const getUser = async () => {
	const token = localStorage.getItem(USER_TOKEN_KEY);
	if (!token) {
		throw new Error('No token saved');
	}

	Object.assign(user, await p2p.getUserDetail(token));
};

export const deleteUser = async (): Promise<true> => {
	const token = localStorage.getItem(USER_TOKEN_KEY);
	if (!token) {
		throw new Error('No token saved');
	}

	await p2p.deleteUser(token);
	logout();

	return true;
};
