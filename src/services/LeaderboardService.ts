import { LeaderboardUser } from '../types';
import { GoogleSheetsService } from './GoogleSheetsService';

export class LeaderboardService {
  public static async fetchLeaderboard(): Promise<LeaderboardUser[]> {
    return await GoogleSheetsService.fetchLeaderboardFromSheet();
  }

  public static getLeaderboard(): LeaderboardUser[] {
    return [];
  }
}
