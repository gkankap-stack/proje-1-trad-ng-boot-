document.addEventListener('DOMContentLoaded', () => {
    console.log('Gül Bahçe Yatçılık sitesi yüklendi.');

    // Hamburger menu toggle logic can be added here
    // Video Playlist Logic
    const videoElement = document.getElementById('bg-video');
    const videoSources = [
        'assets/video/video1.mp4',
        'assets/video/video2.mp4',
        'assets/video/video3.mp4'
    ];
    let currentVideoIndex = 0;

    if (videoElement) {
        // Explicitly disable loop to ensure 'ended' event fires
        videoElement.loop = false;

        // Mobile compatibility: Ensure muted and playsinline are set via JS
        videoElement.muted = true;
        videoElement.playsInline = true;

        // Try to play immediately
        const playPromise = videoElement.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Autoplay prevented. Showing play button.", error);
                const playOverlay = document.getElementById('play-button-overlay');
                if (playOverlay) {
                    playOverlay.style.display = 'block';

                    const unlockVideo = () => {
                        videoElement.play();
                        videoElement.muted = false; // Unmute on explicit user interaction
                        playOverlay.style.display = 'none';
                        // Remove listeners once played
                        playOverlay.removeEventListener('click', unlockVideo);
                        playOverlay.removeEventListener('touchstart', unlockVideo);
                    };

                    playOverlay.addEventListener('click', unlockVideo);
                    playOverlay.addEventListener('touchstart', unlockVideo);
                }
            });
        }

        videoElement.addEventListener('ended', () => {
            console.log("Video ended. Switching to next...");
            currentVideoIndex = (currentVideoIndex + 1) % videoSources.length;
            videoElement.src = videoSources[currentVideoIndex];
            videoElement.load();
            videoElement.play().catch(e => console.error("Video play error:", e));
        });
    }
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        navbar.style.transition = 'background-color 0.3s ease';
    } else {
        navbar.style.backgroundColor = 'transparent';
    }

    // Portfolio Tabs Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const categories = document.querySelectorAll('.portfolio-category');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and categories
            tabButtons.forEach(b => b.classList.remove('active'));
            categories.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding category
            const categoryId = btn.getAttribute('data-category');
            const targetCategory = document.getElementById(categoryId);
            if (targetCategory) {
                targetCategory.classList.add('active');
            }
        });
    });
});

