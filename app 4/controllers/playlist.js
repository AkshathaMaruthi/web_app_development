'use strict';

import logger from '../utils/logger.js';
import playlistStore from '../models/playlist-store.js';
import { v4 as uuidv4 } from 'uuid';

const playlist = {
  createView(request, response) {
    const playlistId = request.params.id;
    const viewData = {
      title: 'Playlist',
      singlePlaylist: playlistStore.getPlaylist(playlistId)
    };

    response.render('playlist', viewData);
  },

  addSong(request, response) {
    const playlistId = request.params.id;
    const playlist = playlistStore.getPlaylist(playlistId);

    if (!request.body.title || !request.body.artist) {
      request.flash('error', 'Title and artist are required');
      return response.redirect('/playlist/' + playlistId);
    }

    const newSong = {
      id: uuidv4(),
      title: request.body.title,
      artist: request.body.artist,
    };

    playlistStore.addSong(playlistId, newSong);
    request.flash('success', 'Song added successfully');
    response.redirect('/playlist/' + playlistId);
  },
};

export default playlist;
