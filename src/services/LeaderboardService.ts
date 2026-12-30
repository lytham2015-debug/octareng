import { LeaderboardUser } from '../types';
import { fetchFirebaseLeaderboard } from './FirebaseService';

export class LeaderboardService {
  public static async fetchLeaderboard(): Promise<LeaderboardUser[]> {
    return await fetchFirebaseLeaderboard();
  }

  public static getLeaderboard(): LeaderboardUser[] {
    return [];
  }
}
