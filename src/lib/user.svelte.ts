import { p2p } from '#lib/p2plib.ts';
import { browser } from '$app/env';
import type { LoginRequest, RegisterRequest } from 'p2plib';

const USER_TOKEN_KEY = 'USER_TOKEN';

export interface User {
	displayName?: string;
	profileImage?: string;
	email?: string;
	id: string;
	createdAt: string;
	username: string;
}

class UserAdapter {
	user: User | null;
	token: string | null;
	loggedIn: boolean;

	constructor() {
		this.token = $state(null);
		this.user = $state(null);
		this.loggedIn = $derived(!!this.token && !!this.user);
	}

	private setToken(token: string) {
		localStorage.setItem(USER_TOKEN_KEY, token);
		this.token = token;
	}
	async init() {
		if (!browser) {
			throw new Error('Init in component initialization');
		}

		const token = localStorage.getItem(USER_TOKEN_KEY);

		if (!token) {
			return;
		}

		this.token = token;
		this.user = await p2p.getUserDetail(this.token);
	}

	async login(req: LoginRequest): Promise<void> {
		const res = await p2p.login(req);
		this.setToken(res.accessToken);
		this.user = res.user;
	}

	async register(req: RegisterRequest): Promise<void> {
		const res = await p2p.register(req);
		this.setToken(res.accessToken);
		this.user = res.user;
	}

	logout(): void {
		localStorage.removeItem(USER_TOKEN_KEY);
		this.token = null;
		this.user = null;
	}

	async deleteUser(): Promise<true> {
		const token = localStorage.getItem(USER_TOKEN_KEY);
		if (!token) {
			throw new Error('No token saved');
		}

		await p2p.deleteUser(token);
		this.logout();

		return true;
	}
}

export default new UserAdapter();
