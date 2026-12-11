import { storageService } from './storageService';

export const generateTeamCode = (name) => {
  if (!name || typeof name !== 'string') return '';
  const clean = name.trim().replace(/[^a-zA-Z0-9\s]/g, '');
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  if (words.length === 2) {
    const part1 = words[0][0];
    const part2 = words[1].length >= 2 ? words[1].slice(0, 2) : words[1];
    const code = (part1 + part2).toUpperCase();
    return code.length < 3 && words[0].length >= 2
      ? (words[0].slice(0, 2) + words[1][0]).toUpperCase()
      : code;
  }
  return words.map((w) => w[0]).join('').slice(0, 4).toUpperCase();
};

export const teamService = {
  getTeams() {
    return storageService.getTeams();
  },

  getTeamById(id) {
    const teams = storageService.getTeams();
    return teams.find((t) => t.id === id);
  },

  createTeam() {
    console.warn('Demo Mode: Creating new clubs is disabled.');
    return null;
  },

  updateTeam() {
    console.warn('Demo Mode: Editing clubs is disabled.');
    return null;
  },

  deleteTeam() {
    console.warn('Demo Mode: Deleting clubs is disabled.');
  }
};
