export type MessageType =
  | 'text'
  | 'image'
  | 'gif'
  | 'screenshot'
  | 'file'
  | 'system'
  | 'typing'
  | 'reply';

export type SoundType =
  | 'send'
  | 'receive'
  | 'image_receive'
  | 'file_receive'
  | 'impact'
  | 'silence'
  | 'shock'
  | 'ending'
  | null;

export type EmphasisType = 'zoom' | 'shake' | 'highlight' | 'pause' | null;

export interface Message {
  id: string;
  sender: string;
  type: MessageType;
  text?: string;
  asset?: string;
  replyTo?: string;
  fileName?: string;
  delay: number;
  sound?: SoundType;
  emphasis?: EmphasisType;
  emphasisTarget?: string;
}

export interface Scene {
  id: string;
  title: string;
  roomName: string;
  roomCount?: number;
  viewer: string;
  messages: Message[];
  transition?: 'cut' | 'fade';
}

export interface Opening {
  lines: string[];
  durationSeconds: number;
}

export interface Ending {
  credits: string[];
  durationSeconds: number;
}

export interface Episode {
  episode: number;
  title: string;
  opening: Opening;
  scenes: Scene[];
  ending: Ending;
}
