import { Platform } from 'react-native';

// Prefere Courier New onde o sistema a oferece e usa o fallback monoespaçado nativo nos demais.
export const monoFontFamily =
  Platform.select({
    web: '"Courier New", Courier, monospace',
    ios: 'Courier New',
    default: 'monospace',
  }) ?? 'monospace';
