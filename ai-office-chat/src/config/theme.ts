export const THEME = {
  colors: {
    background: '#B2C7D9',
    bubbleSent: '#FEE500',
    bubbleReceived: '#FFFFFF',
    textBody: '#191919',
    textProfile: '#333333',
    textTime: '#999999',
    systemText: '#888888',
    headerBg: '#3C3C3C',
    headerText: '#FFFFFF',
    inputBg: '#FFFFFF',
    inputBorder: '#E0E0E0',
  },
  fonts: {
    family: "'Noto Sans CJK KR', 'Noto Sans KR', sans-serif",
    sizeBody: 42,
    sizeProfile: 34,
    sizeTime: 26,
    sizeHeader: 40,
    sizeOpening: 64,
  },
  spacing: {
    messagePadding: 24,
    bubblePadding: { horizontal: 28, vertical: 18 },
    bubbleRadius: 16,
    bubbleMaxWidth: 720,
    profileSize: 88,
    profileRadius: 22,
    messageGap: 6,
    groupGap: 20,
  },
  layout: {
    width: 1080,
    height: 1920,
    safeTop: 180,
    safeBottom: 350,
    safeRight: 150,
    headerHeight: 160,
    inputHeight: 120,
  },
} as const;

export const FPS = 30;
export const DURATION_SECONDS = 50;
