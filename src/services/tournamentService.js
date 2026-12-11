import { storageService } from './storageService';

export const tournamentService = {
  getTournament() {
    return storageService.getTournament();
  },
  updateTournament() {
    return storageService.getTournament();
  },
  resetAllData() {
    storageService.resetDemoSession();
  }
};
