<section class="glass-card p-6 mb-8">
            <div class="flex flex-col">
                <video id="videoPlayer" poster="http://static.photos/technology/1200x630/42" controls>
                    <source src="https://samplelib.com/lib/preview/mp4/sample-5s.mp4" type="video/mp4">
                    Your browser does not support the video tag.
                </video>

                <div class="mt-6">
                    <h2 class="text-2xl font-bold mb-2">Cosmic Explorations: Journey Through Space</h2>
                    <p class="text-gray-400 mb-4">Discover the wonders of our universe in this breathtaking visual journey</p>

                    <div class="flex items-center justify-between mt-4">
                        <div class="flex items-center space-x-4">
                            <button id="playBtn" class="p-3 rounded-full bg-rose-500 hover:bg-rose-600 transition">
                                <i data-feather="play"></i>
                            </button>
                            <button id="pauseBtn" class="p-3 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="pause"></i>
                            </button>
                            <button id="muteBtn" class="p-3 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="volume-2"></i>
                            </button>
                            <input id="volumeSlider" type="range" min="0" max="100" value="80" class="w-24">
                        </div>

                        <div class="flex items-center space-x-4">
                            <button class="p-2 rounded-full hover:bg-gray-800 transition">
                                <i data-feather="heart"></i>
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


        #videoPlayer {
            width: 100%;
            border-radius: 12px;
            overflow: hidden;
        }
    </style>
