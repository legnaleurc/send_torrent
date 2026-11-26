/** @typedef {import("./qbittorrent").QBittorrentOptions} QBittorrentOptions */

const kPathAddTorrent = "/api/v2/torrents/add";

/**
 * Send a torrent to the qBittorrent server.
 * @param {QBittorrentOptions} options - The options to use for the request.
 */
export async function sendToQBittorrent(options) {
  await addTorrent(options);
}

/**
 * Add a torrent to the qBittorrent server.
 * @param {QBittorrentOptions} options - The options to use for the request.
 */
async function addTorrent(options) {
  const apiUrl = `${options.url}${kPathAddTorrent}`;
  const { torrentUrl, addPaused, torrentData } = options;

  const form = new FormData();
  if (addPaused) {
    form.append("paused", "true");
  }
  if (torrentData) {
    // Encode ArrayBuffer to Blob for qBittorrent
    const blob = new Blob([torrentData]);
    form.append("torrents", blob, "_.torrent");
  } else {
    form.append("urls", torrentUrl);
  }

  const response = await fetch(apiUrl, {
    method: "POST",
    body: form,
  });
  if (!response.ok) {
    throw new Error(`Failed to add torrent: ${response.statusText}`);
  }
}
