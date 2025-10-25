<!-- Audiobook Player -->
        <section class="glass-card p-6 mb-8">
            <div class="flex flex-col md:flex-row gap-6">
                <div class="md:w-1/3">
                    <img src="http://static.photos/books/640x640/1" alt="Audiobook Cover" class="w-full rounded-lg shadow-xl">
                </div>
                <div class="md:w-2/3">
                    <h2 class="text-2xl font-bold mb-2">Cosmic Chronicles: A Space Odyssey</h2>
                    <p class="text-gray-400 mb-4">By Arthur C. Stellar</p>
                    <p class="text-gray-300 mb-6">An epic journey through the cosmos exploring humanity's place in the universe</p>

                    <audio id="audioPlayer" controls>
                        <source src="https://samplelib.com/lib/preview/mp3/sample-12s.mp3" type="audio/mpeg">
                        Your browser does not support the audio element.
                    </audio>

                    <div class="mt-6 flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                            <button id="playBtn" class="p-3 rounded-full bg-rose-500 hover:bg-rose-600 transition">
                                <i data-feather="play"></i>
                            </button>
                            <button id="pauseBtn" class="p-3 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="pause"></i>
                            </button>
                            <button id="skipBackBtn" class="p-3 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="skip-back"></i>
                            </button>
                            <button id="skipForwardBtn" class="p-3 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="skip-forward"></i>
                            </button>
                        </div>

                        <div class="flex items-center space-x-4">
                            <button class="p-2 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="heart"></i>
                            </button>
                            <button class="p-2 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="bookmark"></i>
                            </button>
                            <button class="p-2 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="share-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

 <style>


        #audioPlayer {
            width: 100%;
            border-radius: 12px;
            overflow: hidden;
        }
    </style>
