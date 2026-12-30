// Disabled intentionally in the isolated Firebase test build.
import { UserProfile, LeaderboardUser } from '../types';
export const DEFAULT_GAS_SCRIPT = '';
export class GoogleSheetsService {
  static getGasUrl(): string { return ''; }
  static setGasUrl(_url: string): void {}
  static async testConnection(_url?: string) { return {success: false, message: 'Google Sheets đã tắt trong bản thử nghiệm Firebase.'}; }
  static async syncStudentToSheet(_user: UserProfile): Promise<boolean> { return false; }
  static async fetchLeaderboardFromSheet(): Promise<LeaderboardUser[]> { return []; }
}
