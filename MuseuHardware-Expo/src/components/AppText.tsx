import { Text as NativeText } from 'react-native';
import type { TextProps } from 'react-native';
import { monoFontFamily } from '../theme/typography';

export function AppText({ style, ...props }: TextProps) {
  return <NativeText {...props} style={[{ fontFamily: monoFontFamily }, style]} />;
}
