'use strict';

import logger from "../utils/logger.js";
import playlistStore from "../models/playlist-store.js";
import { v4 as uuidv4 } from "uuid";

const dashboard = {
  createView(request, response) {
    logger.info("Dashboard page loading!");

    // Search functionality
    const query = request.query.search || "";
    let playlists = playlistStore.getAllPlaylists();

    if (query) {
      playlists = playlists.filter((playlist) =>
        playlist.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    const viewData = {
      title: "Playlist App Dashboard",
      playlists,
      query,
    };

    response.render("dashboard", viewData);
  },

  addPlaylist(request, response) {
    if (!request.body.title || !request.body.category) {
      request.flash("error", "Title and category are required");
      return response.redirect("/dashboard");
    }

    const newPlaylist = {
      id: uuidv4(),
      title: request.body.title,
      category: request.body.category,
      songs: [],
    };

    playlistStore.addPlaylist(newPlaylist);
    request.flash("success", "Playlist added successfully");
    response.redirect("/dashboard");
  },
};

export default dashboard;
