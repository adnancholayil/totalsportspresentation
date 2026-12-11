import { storageService } from './storageService';

export const playerService = {
  getPlayers() {
    return storageService.getPlayers();
  },

  getPlayerById(id) {
    const players = storageService.getPlayers();
    return players.find((p) => p.id === id);
  },

  createPlayer() {
    console.warn('Demo Mode: Creating new players is disabled.');
    return null;
  },

  updatePlayer() {
    console.warn('Demo Mode: Editing players is disabled.');
    return null;
  },

  deletePlayer() {
    console.warn('Demo Mode: Deleting players is disabled.');
  },

  parseCSV() {
    return [];
  },

  importBulkPlayers() {
    console.warn('Demo Mode: Importing players is disabled.');
    return [];
  }
};
