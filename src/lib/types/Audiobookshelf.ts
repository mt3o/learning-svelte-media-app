export interface Library {
	id: string;
	name: string;
	// Add other fields as needed
}

export interface Item {
	id: string;
	title: string;
	author: string;
	// Add other fields as needed
}

export interface ListeningSession {
	id: string;
	bookId: string;
	bookTitle: string;
	lastUpdate: string;
	// Add other fields as needed
}

export interface Recommendation {
	id: string;
	title: string;
	author: string;
	// Add other fields as needed
}

export interface AuthCredentials {
	apiKey?: string;
	username?: string;
	password?: string;
}
export type AudiobookshelfSetup = {
		url: string,
		auth: AuthCredentials,
}
export type AudiobookshelfSetups = Array<AudiobookshelfSetup>

export interface AudiobookshelfService {
	getLibraries(): Promise<Library[]>;
	getLibraryItems(libraryId: string, limit?: number, offset?: number): Promise<Item[]>;
	getRecentlyPlayed(limit?: number): Promise<ListeningSession[]>;
	getRecommendations(libraryId?: string, limit?: number): Promise<Recommendation[]>;
}

export interface AudiobookshelfFactory{
	build(setup: AudiobookshelfSetup): AudiobookshelfService
}
