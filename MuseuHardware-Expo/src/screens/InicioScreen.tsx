import {
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText as Text } from '../components/AppText';
import { BackgroundGrid } from '../components/BackgroundGrid';
import { EncryptedText } from '../components/EncryptedText';
import { PrimaryButton } from '../components/PrimaryButton';
import { colors } from '../theme/colors';
import { monoFontFamily } from '../theme/typography';

interface InicioScreenProps {
  onStart: () => void;
}

export function InicioScreen({ onStart }: InicioScreenProps) {
  const { width, height } = useWindowDimensions();
  const landscape = width > height;
  const compact = height < 620;

  return (
    <View style={styles.background}>
      <BackgroundGrid />

      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.hero, landscape && styles.heroLandscape]}>
          <View style={[styles.logoPanel, compact && !landscape && styles.logoPanelCompact, landscape && styles.logoPanelLandscape]}>
            <Image
              source={require('../../assets/branding/inverter-code-glitch.gif')}
              style={styles.logo}
              contentFit="contain"
              autoplay
              accessibilityLabel="Logo animada Inverter Code"
            />
          </View>

          <Text
            style={[styles.title, landscape && styles.titleLandscape, compact && styles.titleCompact]}
            accessible
            accessibilityLabel="A história do hardware."
          >
            A história do{ '\n' }
            <EncryptedText text="Hardware." style={styles.titleAccent} />
          </Text>
          <View style={styles.titleRule} />
          <PrimaryButton
            label="INICIAR VISITA"
            onPress={onStart}
            style={styles.startButton}
          />
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, overflow: 'hidden', backgroundColor: colors.void },
  safeArea: { flex: 1, paddingHorizontal: 30, paddingVertical: 15, justifyContent: 'center' },
  hero: { width: '100%', maxWidth: 720, alignSelf: 'center', alignItems: 'center', paddingVertical: 16 },
  heroLandscape: { paddingVertical: 0 },
  logoPanel: { width: '88%', maxWidth: 280, aspectRatio: 900 / 561, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  logoPanelCompact: { maxWidth: 235, marginBottom: 16 },
  logoPanelLandscape: { width: '72%', maxWidth: 225, marginBottom: 10 },
  logo: { width: '100%', height: '100%' },
  title: { color: colors.text, fontFamily: monoFontFamily, fontSize: 38, lineHeight: 46, fontWeight: '400', textAlign: 'center', letterSpacing: -0.7 },
  titleLandscape: { fontSize: 34, lineHeight: 41 },
  titleCompact: { fontSize: 31, lineHeight: 38 },
  titleAccent: { color: colors.purple, fontFamily: monoFontFamily, fontWeight: '700' },
  titleRule: { width: 42, height: 1, backgroundColor: colors.purple, marginTop: 23, marginBottom: 24 },
  startButton: { width: '100%', maxWidth: 290, minHeight: 52, borderRadius: 2, borderColor: colors.activeBorder, backgroundColor: colors.surface },
});
