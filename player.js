document.addEventListener('DOMContentLoaded', () => {
    const modalHTML = `
    <!-- Music Player Modal -->
    <div id="music-modal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl opacity-0 pointer-events-none transition-all duration-500">
        <div class="bg-neutral-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full mx-4 shadow-2xl scale-95 transition-transform duration-500" id="music-modal-content">
            <button onclick="closeMusicModal()" class="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <div class="flex flex-col items-center text-center mt-4">
                <div class="relative w-48 h-48 mb-8 rounded-full overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)] border border-white/20" id="record-container">
                    <img id="modal-poster" src="" alt="Album Art" class="w-full h-full object-cover">
                    <!-- Vinyl center hole -->
                    <div class="absolute inset-0 bg-black/20 rounded-full"></div>
                    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-neutral-900 rounded-full border border-white/10"></div>
                </div>
                <h4 id="modal-title" class="text-2xl font-bold tracking-tighter uppercase italic mb-2">Title</h4>
                <p id="modal-artist" class="text-sm uppercase tracking-widest text-white/50 mb-8">Artist</p>
                
                <audio id="audio-player"></audio>
                
                <div class="w-full flex items-center gap-4 mb-2">
                    <span id="time-current" class="text-[10px] text-white/50 w-8 text-left">0:00</span>
                    <div class="h-1 bg-white/10 rounded-full flex-grow relative cursor-pointer" id="progress-container" onclick="seekAudio(event)">
                        <div id="progress-bar" class="absolute top-0 left-0 h-full bg-white rounded-full w-0 pointer-events-none transition-all duration-100 ease-linear"></div>
                    </div>
                    <span id="time-total" class="text-[10px] text-white/50 w-8 text-right">0:00</span>
                </div>

                <button onclick="togglePlay()" id="play-pause-btn" class="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform mt-6">
                    <svg id="icon-play" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                    </svg>
                    <svg id="icon-pause" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 hidden" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('icon-play');
    const pauseBtn = document.getElementById('icon-pause');
    const progressBar = document.getElementById('progress-bar');
    const modalPoster = document.getElementById('modal-poster');

    window.openMusicModal = function (trackId) {
        const modal = document.getElementById('music-modal');
        const content = document.getElementById('music-modal-content');
        const tracksData = {
            'track-1': { title: "I'm Scared I'll Never Sleep Again", artist: "5 Seconds of Summer", audio: "5 Seconds of Summer - I'm Scared Ill Never Sleep Again (Visualizer).mp3", poster: "5 Seconds of Summer.jpg" },
            'track-2': { title: "Super Far", artist: "LANY", audio: "LANY - Super Far (Official Audio).mp3", poster: "Lany.jpg" },
            'track-3': { title: "How Sweet", artist: "NewJeans", audio: "NewJeans 'How Sweet' Lyrics (뉴진스 How Sweet 가사) (Color Coded Lyrics).mp3", poster: "New Jeans.jpg" },
            'track-4': { title: "About You", artist: "The 1975", audio: "The 1975 - About You (Official).mp3", poster: "The 1975.jpg" },
            'track-5': { title: "Different", artist: "LE SSERAFIM", audio: "LE SSERAFIM DIFFERENT Lyrics (Color Coded Lyrics).mp3", poster: "LE Sserafim.jpg" }
        };
        const data = tracksData[trackId];

        document.getElementById('modal-title').innerText = data.title;
        document.getElementById('modal-artist').innerText = data.artist;
        modalPoster.src = data.poster;
        audioPlayer.src = data.audio;

        modal.classList.remove('opacity-0', 'pointer-events-none');
        content.classList.remove('scale-95');

        audioPlayer.play();
        window.updatePlayState(true);
    };

    window.closeMusicModal = function () {
        const modal = document.getElementById('music-modal');
        const content = document.getElementById('music-modal-content');
        modal.classList.add('opacity-0', 'pointer-events-none');
        content.classList.add('scale-95');
        audioPlayer.pause();
        window.updatePlayState(false);
    };

    window.togglePlay = function () {
        if (audioPlayer.paused) {
            audioPlayer.play();
            window.updatePlayState(true);
        } else {
            audioPlayer.pause();
            window.updatePlayState(false);
        }
    };

    window.updatePlayState = function (isPlaying) {
        if (isPlaying) {
            playBtn.classList.add('hidden');
            pauseBtn.classList.remove('hidden');
            modalPoster.classList.add('playing-record');
        } else {
            playBtn.classList.remove('hidden');
            pauseBtn.classList.add('hidden');
            modalPoster.classList.remove('playing-record');
        }
    };

    window.seekAudio = function (e) {
        const container = document.getElementById('progress-container');
        const rect = container.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioPlayer.currentTime = percent * audioPlayer.duration;
    };

    function formatTime(sec) {
        if (isNaN(sec)) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    audioPlayer.addEventListener('timeupdate', () => {
        const ratio = audioPlayer.currentTime / audioPlayer.duration;
        progressBar.style.width = `${ratio * 100}%`;
        document.getElementById('time-current').innerText = formatTime(audioPlayer.currentTime);
    });

    audioPlayer.addEventListener('loadedmetadata', () => {
        document.getElementById('time-total').innerText = formatTime(audioPlayer.duration);
    });
});
