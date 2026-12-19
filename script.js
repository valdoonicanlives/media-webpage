(() => {
    const media = window.FAMILY_MEDIA || {};

    // Photo album gallery
    const gallery = document.getElementById("photo-gallery");

    if (gallery) {
        const tabs = [...document.querySelectorAll(".album-tab")];
        const empty = document.getElementById("photo-empty");
        const viewer = document.getElementById("photo-viewer");
        const viewerImage = document.getElementById("viewer-image");
        const viewerTitle = document.getElementById("viewer-title");
        const viewerDownload = document.getElementById("viewer-download");

        function showAlbum(album) {
            tabs.forEach((tab) => {
                tab.classList.toggle("active", tab.dataset.album === album);
            });

            gallery.replaceChildren();

            const photos = (media.photos && media.photos[album]) || [];
            empty.hidden = photos.length > 0;

            photos.forEach((photo) => {
                const src = `./media/photos/${album}/${photo.file}`;
                const title = photo.title || photo.file;
                const card = document.createElement("article");
                card.className = "photo-card";

                const openButton = document.createElement("button");
                openButton.type = "button";
                openButton.className = "photo-open";
                openButton.setAttribute("aria-label", `View ${title}`);

                const image = document.createElement("img");
                image.src = src;
                image.alt = title;
                image.loading = "lazy";
                openButton.append(image);

                openButton.addEventListener("click", () => {
                    viewerImage.src = src;
                    viewerImage.alt = title;
                    viewerTitle.textContent = title;
                    viewerDownload.href = src;
                    viewerDownload.download = photo.file;
                    viewer.showModal();
                });

                const info = document.createElement("div");
                info.className = "photo-info";

                const name = document.createElement("span");
                name.className = "photo-title";
                name.textContent = title;

                const download = document.createElement("a");
                download.className = "download-link";
                download.href = src;
                download.download = photo.file;
                download.textContent = "Download";

                info.append(name, download);
                card.append(openButton, info);
                gallery.append(card);
            });
        }

        tabs.forEach((tab) => {
            tab.addEventListener("click", () => showAlbum(tab.dataset.album));
        });

        document.getElementById("close-viewer").addEventListener("click", () => {
            viewer.close();
        });

        viewer.addEventListener("click", (event) => {
            if (event.target === viewer) {
                viewer.close();
            }
        });

        showAlbum("general");
    }

    // Music page: tracks are loaded from the generated music-list.js file.
    const musicList = document.getElementById("music-list");

    if (musicList) {
        const tracks = Array.isArray(window.FAMILY_MUSIC) ? window.FAMILY_MUSIC : [];
        const empty = document.getElementById("music-empty");
        empty.hidden = tracks.length > 0;

        tracks.forEach((track) => {
            // music-list.js may hold a bare file name or a path such as
            // "/media/music/Song.mp3". Keep only the file name and build the
            // address relative to this page, so it also works when the site
            // lives in a sub-folder (https://name.github.io/repo/).
            const fileName = track.file.split("/").pop();
            const src = `./media/music/${encodeURIComponent(fileName)}`;
            const item = document.createElement("article");
            item.className = "music-item";

            const meta = document.createElement("div");
            meta.className = "music-meta";

            const title = document.createElement("span");
            title.className = "music-title";
            title.textContent = track.title || fileName;

            const artist = document.createElement("span");
            artist.className = "music-artist";
            artist.textContent = track.artist || "";

            meta.append(title, artist);

            const audio = document.createElement("audio");
            audio.controls = true;
            audio.preload = "none";
            audio.src = src;

            const download = document.createElement("a");
            download.className = "download-link music-download";
            download.href = src;
            download.download = fileName;
            download.textContent = "↓ Download track";

            item.append(meta, audio, download);
            musicList.append(item);
        });
    }
})();
// below was added last , hope it doesnt break things DK
// Allow only one music track to play at a time
document.addEventListener("play", function (event) {
    if (event.target.tagName === "AUDIO") {
        document.querySelectorAll("audio").forEach(function (player) {
            if (player !== event.target) {
                player.pause();
            }
        });
    }
}, true);
