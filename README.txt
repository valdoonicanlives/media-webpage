FAMILY WEBSITE — FIXED VERSION WITH AUTOMATIC MP3 INDEXING

IMPORTANT: UPLOAD THE CONTENTS OF THIS ZIP TO THE ROOT OF YOUR GITHUB REPOSITORY.
Do not upload the enclosing folder as an extra nested directory. The repository root
must contain index.html, style.css, photos.html, music.html and the .github folder.

AUTOMATIC MUSIC INDEXING
GitHub Pages is a static host. It cannot list folder contents live in a browser.
This version uses GitHub Actions to scan media/music and create music-list.js whenever
you push a change to the main branch.

To enable it:
1. Upload all files and folders from this package to the ROOT of your repository.
2. On GitHub, open Settings > Pages.
3. Under Build and deployment > Source, choose GitHub Actions.
4. Commit/push the files to the main branch.
5. Open the Actions tab. Wait for "Build and publish family website" to finish.
6. Visit the site and refresh it. New MP3 tracks should be listed.

ADDING MUSIC
Put every MP3 file directly into media/music/. Do not add it to media-list.js.
The track title is derived from the filename. Underscores and hyphens become spaces.
When you upload more MP3s to GitHub, the workflow indexes them on the next deployment.

ADDING PHOTOS
General album: media/photos/general/
Old Photos album: media/photos/old-photos/
Add the image filename to the matching album in media-list.js.

MAIN PAGE
The home page has been restored with a designed layout and two large navigation cards.
The Photos page keeps its cream background. The Music page keeps its soft green background.
The photo viewer, photo downloads, music players and music downloads are retained.

IF THE MUSIC STILL DOES NOT APPEAR
Check the repository's Actions tab for a failed workflow. Also check that:
- The folder is exactly named media/music (lowercase).
- MP3 files are directly inside media/music, not in another subfolder.
- GitHub Pages Source is set to GitHub Actions.
- The workflow is running on the branch named main. If your repository's default
  branch is named master or something else, change "main" in .github/workflows/pages.yml.

PRIVACY
A GitHub Pages website is public. Anyone with the website address may be able to view
and download photos and music. Do not upload private material.


LOCAL BASH SCRIPT FOR MUSIC INDEXING (NO GITHUB ACTIONS NEEDED)

This version uses a small script in media/music/update-music-list.sh.
After copying MP3 files into media/music, open a terminal in that folder and run:

    ./update-music-list.sh

The script scans all MP3 files in that folder and updates music-list.js in the
website's main folder. It uses the filename as the track title, replacing
underscores and hyphens with spaces.

Then upload/commit the MP3 files and the updated music-list.js to GitHub.
The Music page will display the new tracks after GitHub Pages republishes.

GitHub Pages setting for this version:
Settings > Pages > Build and deployment > Source:
choose "Deploy from a branch", then select branch "main" and folder "/ (root)".
This version does not require the GitHub Actions workflow.

Note: Run the script again whenever you add or remove MP3 files. The script does
not upload anything to GitHub; it only creates the index file locally.
