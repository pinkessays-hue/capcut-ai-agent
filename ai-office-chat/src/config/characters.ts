export interface Character {
  id: string;
  name: string;
  displayName: string;
  color: string;
  profileBg: string;
  profileText: string;
  profileEmoji: string;
}

export const CHARACTERS: Record<string, Character> = {
  chatgpt: {
    id: 'chatgpt',
    name: 'ChatGPT',
    displayName: 'ChatGPT',
    color: '#10A37F',
    profileBg: '#10A37F',
    profileText: '#FFFFFF',
    profileEmoji: 'G',
  },
  claude: {
    id: 'claude',
    name: 'Claude Code',
    displayName: 'Claude Code',
    color: '#D97757',
    profileBg: '#D97757',
    profileText: '#FFFFFF',
    profileEmoji: 'C',
  },
  aside: {
    id: 'aside',
    name: 'Aside',
    displayName: 'Aside',
    color: '#6366F1',
    profileBg: '#6366F1',
    profileText: '#FFFFFF',
    profileEmoji: 'A',
  },
  higgsfield: {
    id: 'higgsfield',
    name: 'Higgsfield',
    displayName: 'Higgsfield',
    color: '#EC4899',
    profileBg: '#EC4899',
    profileText: '#FFFFFF',
    profileEmoji: 'H',
  },
  eunchae: {
    id: 'eunchae',
    name: '고은채',
    displayName: '고은채',
    color: '#FF6B35',
    profileBg: '#FF6B35',
    profileText: '#FFFFFF',
    profileEmoji: '은',
  },
};
