import { setContext, getContext } from 'svelte';
import type { AudiobookshelfService } from '$lib/types/Audiobookshelf';
import { AudiobookshelfServiceFactory } from '$lib/server/audiobookshelf/abs-service';
import { AudiobookshelfMockFactory } from '$lib/server/audiobookshelf/abs-mock';
import {config} from '$lib/config'

const AUDIOBOOKSHELF_CONTEXT_KEY = 'audiobookshelf-service';

export function setAudiobookshelfService() {

	if(config.srv.useMocks || config.srv.useMock.audiobookshelf)
		setContext(AUDIOBOOKSHELF_CONTEXT_KEY, AudiobookshelfMockFactory);
	else
		setContext(AUDIOBOOKSHELF_CONTEXT_KEY, AudiobookshelfServiceFactory);
}

export function getAudiobookshelfService(): AudiobookshelfService {
	return getContext(AUDIOBOOKSHELF_CONTEXT_KEY);
}
