import { browser } from '$app/env';

class DB {
	db: IDBDatabase | null;

	constructor() {
		this.db = null;
	}

	private static async getDB(id: string) {
		return new Promise<IDBDatabase>((resolve, reject) => {
			const req = window.indexedDB.open('db' + id);

			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			req.onerror = (e: any) => {
				// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
				reject(new Error(`Database error: ${e.target?.error?.message}`));
			};

			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			req.onsuccess = (e: any) => {
				// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
				resolve(e.target.result as IDBDatabase);
			};
		});
	}

	async init(id: string) {
		if (!browser) {
			throw new Error('Init in component initialization');
		}

		const db = await DB.getDB(id);

		this.db = db;
	}
}

export default new DB();
