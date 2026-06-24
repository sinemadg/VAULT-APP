export type VaultScreen = 'splash' | 'dashboard' | 'detail';

export interface SessionRelease {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  time: string;
  imageUrl: string;
  actionText: string;
}

export interface MoodResponse {
  vibe: string;
  recommendation: string;
  secretCoordinates: string;
  passcode: string;
}
