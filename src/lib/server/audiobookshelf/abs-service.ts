import type {
	AudiobookshelfService,
	Library,
	Item,
	ListeningSession,
	Recommendation,
	AudiobookshelfSetup, AudiobookshelfFactory
} from '$lib/types/Audiobookshelf';
import { MockAudiobookshelfService } from '$lib/server/audiobookshelf/abs-mock';



class AuthManager {
	private token: string | null = null;
	private tokenExpiry: Date | null = null;

	async getAuthHeaders(abs:AudiobookshelfSetup): Promise<Record<string, string>> {
		if (abs.auth.apiKey) {
			return { 'Authorization': `Bearer ${abs.auth.apiKey}` };
		}

		if (abs.auth.username && abs.auth.password) {
			await this.ensureValidToken(abs);
			return { 'Authorization': `Bearer ${this.token}` };
		}

		throw new Error('Either ABS_API_KEY or both ABS_USERNAME and ABS_PASSWORD environment variables are required');
	}

	private async ensureValidToken(abs: AudiobookshelfSetup): Promise<void> {
		if (this.token && this.tokenExpiry && this.tokenExpiry > new Date()) {
			return; // Token is still valid
		}

		const response = await fetch(`${abs.url}/login`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({
				username: abs.auth.username,
				password: abs.auth.password,
			}),
		});

		if (!response.ok) {
			throw new Error(`Audiobookshelf login failed: ${response.status} ${response.statusText}`);
		}

		const data = await response.json();
		this.token = data.user.token;
		// Set expiry to 24 hours from now (adjust based on actual token expiry)
		this.tokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
	}
}

const authManager = new AuthManager();

export class AudiobookshelfServiceFactory implements AudiobookshelfFactory {
	build(setup: AudiobookshelfSetup): AudiobookshelfService {
		return new AudiobookshelfApiService(setup);
	}
}


export class AudiobookshelfApiService implements AudiobookshelfService {

	public constructor(private abs: AudiobookshelfSetup){

	}


	async absFetch(endpoint: string, options: RequestInit = {}) {
	const url = this.abs.url+'/'+endpoint;
	const authHeaders = await authManager.getAuthHeaders(this.abs);

	const response = await fetch(url, {
		...options,
		headers: {
			...authHeaders,
			'Content-Type': 'application/json',
			...options.headers,
		},
	});

	if (!response.ok) {
		throw new Error(`Audiobookshelf API error: ${response.status} ${response.statusText}`);
	}

	return response.json();
}


	async getLibraries(): Promise<Library[]> {
		const data = await this.absFetch('/api/libraries');
		return data.libraries || [];
	}

	async getLibraryItems(libraryId: string, limit = 50, offset = 0): Promise<Item[]> {
		const data = await this.absFetch(`/api/libraries/${libraryId}/items?limit=${limit}&offset=${offset}`);
		return data.results || [];
	}

	async getRecentlyPlayed(limit = 10): Promise<ListeningSession[]> {
		const data = await this.absFetch(`/api/me/listening-sessions?sort=lastUpdate&desc=1&limit=${limit}`);
		return data.sessions || [];
	}

	async getRecommendations(libraryId?: string, limit = 10): Promise<Recommendation[]> {
		if (libraryId) {
			// Get random items from a specific library
			const data = await this.absFetch(`/api/libraries/${libraryId}/items?sort=random&limit=${limit}`);
			return data.results || [];
		} else {
			// Try personalized recommendations if available
			try {
				const data = await this.absFetch(`/api/me/recommendations?limit=${limit}`);
				return data.recommendations || [];
			} catch {
				// Fallback to random from first library
				const libraries = await this.getLibraries();
				if (libraries.length > 0) {
					return this.getRecommendations(libraries[0].id, limit);
				}
				return [];
			}
		}
	}
}
