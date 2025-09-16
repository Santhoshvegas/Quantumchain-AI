
export enum DashboardView {
  Image = 'image',
  Video = 'video',
  History = 'history',
}

export interface HistoryItem {
  id: string;
  type: 'Image' | 'Video';
  prompt: string;
  outputUrl: string;
  timestamp: string;
}
