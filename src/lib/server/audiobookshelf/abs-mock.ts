import type {
	AudiobookshelfService,
	Library,
	Item,
	ListeningSession,
	Recommendation,
	AudiobookshelfFactory, AudiobookshelfSetup
} from '$lib/types/Audiobookshelf';

const mockLibraries: Library[] = [
	{ id: 'lib1', name: 'Audiobooks' },
	{ id: 'lib2', name: 'Podcasts' },
	{ id: 'lib3', name: 'Music' },
];

const mockItems: Item[] = [
	{ id: 'item1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
	{ id: 'item2', title: '1984', author: 'George Orwell' },
	{ id: 'item3', title: 'To Kill a Mockingbird', author: 'Harper Lee' },
	{ id: 'item4', title: 'Pride and Prejudice', author: 'Jane Austen' },
	{ id: 'item5', title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
	{ id: 'item6', title: 'Lord of the Flies', author: 'William Golding' },
	{ id: 'item7', title: 'Animal Farm', author: 'George Orwell' },
	{ id: 'item8', title: 'Brave New World', author: 'Aldous Huxley' },
];

const mockListeningSessions: ListeningSession[] = [
	{ id: 'session1', bookId: 'item1', bookTitle: 'The Great Gatsby', lastUpdate: '2024-10-24T10:00:00Z' },
	{ id: 'session2', bookId: 'item2', bookTitle: '1984', lastUpdate: '2024-10-23T15:30:00Z' },
	{ id: 'session3', bookId: 'item3', bookTitle: 'To Kill a Mockingbird', lastUpdate: '2024-10-22T09:15:00Z' },
];

const mockRecommendations: Recommendation[] = [
	{ id: 'rec1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
	{ id: 'rec2', title: '1984', author: 'George Orwell' },
	{ id: 'rec3', title: 'To Kill a Mockingbird', author: 'Harper Lee' },
	{ id: 'rec4', title: 'Pride and Prejudice', author: 'Jane Austen' },
	{ id: 'rec5', title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
];

export class AudiobookshelfMockFactory implements AudiobookshelfFactory {
	build(_setup: AudiobookshelfSetup): AudiobookshelfService {
		return new MockAudiobookshelfService();
	}
}

export class MockAudiobookshelfService implements AudiobookshelfService {
	async getLibraries(): Promise<Library[]> {
		// Simulate API delay
		await new Promise(resolve => setTimeout(resolve, 100));
		return mockLibraries;
	}

	async getLibraryItems(libraryId: string, limit = 50, offset = 0): Promise<Item[]> {
		// Simulate API delay
		await new Promise(resolve => setTimeout(resolve, 150));
		return mockItems.slice(offset, offset + limit);
	}

	async getRecentlyPlayed(limit = 10): Promise<ListeningSession[]> {
		// Simulate API delay
		await new Promise(resolve => setTimeout(resolve, 120));
		return mockListeningSessions.slice(0, limit);
	}

	async getRecommendations(libraryId?: string, limit = 10): Promise<Recommendation[]> {
		// Simulate API delay
		await new Promise(resolve => setTimeout(resolve, 130));
		return mockRecommendations.slice(0, limit);
	}
}
