import { ColorSchemeName } from 'react-native';

export const light = {
  dark: false,
  colors: {
    background: '#F5F6FA',
    card: '#FFFFFF',
    text: '#111827',
    subText: '#6B7280',
    primary: '#2DB68B',
    badgeBg: '#E9F5FF',
    badgeText: '#1A73E8',
    buttonText: '#FFFFFF',
    border: '#E5E7EB',
  },
};

export const dark = {
  dark: true,
  colors: {
    background: '#0B1220',
    card: '#0F1724',
    text: '#E6EEF4',
    subText: '#9CA3AF',
    primary: '#00D1A1',
    badgeBg: '#112437',
    badgeText: '#7FB3FF',
    buttonText: '#06121A',
    border: '#1F2937',
  },
};

export function getTheme(scheme: ColorSchemeName) {
  return scheme === 'dark' ? dark : light;
}
