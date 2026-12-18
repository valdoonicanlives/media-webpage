FAMILY WEBSITE — AUTOMATIC MUSIC INDEXING

MP3 files placed in media/music are automatically listed on the Music page. You no longer
need to add music filenames to media-list.js.

HOW IT WORKS
GitHub Pages is a static website host and cannot automatically read a folder listing.
This package includes a GitHub Actions workflow. Each time you push an update to the main
branch, it scans media/music for .mp3 files, creates music-list.js, and publishes that
index with the website.

ADDING MUSIC
1. Put your .mp3 files in media/music.
2. Upload/commit the new files to your GitHub repository.
3. GitHub Actions automatically scans the folder and publishes the updated site.
4. After the workflow finishes, the tracks appear on the Music page.
The track title is taken from the filename; underscores and hyphens become spaces.

IMPORTANT GITHUB PAGES SETTING
1. Open your GitHub repository and go to Settings > Pages.
2. Under Build and deployment > Source, select GitHub Actions.
3. Save, push this updated website to the main branch, then check the Actions tab.
4. Wait for "Build and publish family website" to finish successfully.

ADDING PHOTOS
Photos still use media-list.js. Put General photos in media/photos/general/ and Old Photos
in media/photos/old-photos/, then add each filename to the matching album in media-list.js.

The Photos page retains its cream background, album tabs, enlarged viewer and downloads.
The Music page retains its soft green background, audio players and download links.

PRIVACY
A GitHub Pages site is public. Anyone with the website address may be able to view and
download the photos and music. Do not upload anything you want to keep private.
