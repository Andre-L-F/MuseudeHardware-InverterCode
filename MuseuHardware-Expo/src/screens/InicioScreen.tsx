import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

interface InicioScreenProps {
  onStart: () => void;
}

export function InicioScreen({ onStart }: InicioScreenProps) {
  const { width, height } = useWindowDimensions();
  const landscape = width > height;
  const compact = height < 620;

  return (
    <View style={styles.background}>
      <View pointerEvents="none" style={styles.ambientPhotoTone} />
      <View pointerEvents="none" style={styles.halftoneDisc} />
      <View pointerEvents="none" style={styles.orbitOne} />
      <View pointerEvents="none" style={styles.orbitTwo} />
      <View pointerEvents="none" style={styles.cornerWave} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topLine}>
          <Text style={styles.topLineLabel}>INVERTER CODE</Text>
          <View style={styles.topLineRule} />
          <Text style={styles.topLineLabel}>MUSEU INTERATIVO · 2026</Text>
        </View>

        <View style={[styles.hero, landscape && styles.heroLandscape]}>
          <View style={[styles.logoPanel, landscape && styles.logoPanelLandscape]}>
            <Image
              source={require('../../assets/branding/inverter-code-logo.png')}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Logo Inverter Code"
            />
          </View>

          <Text style={[styles.title, landscape && styles.titleLandscape, compact && styles.titleCompact]}>
            A história do{ '\n' }
            <Text style={styles.titleAccent}>hardware.</Text>
          </Text>
          <View style={styles.titleRule} />
          <PrimaryButton
            label="INICIAR VISITA"
            onPress={onStart}
            style={styles.startButton}
          />
        </View>

        <View style={styles.footer}>
          <View style={styles.footerSide}>
            <Text style={styles.footerNumber}>01</Text>
            <View style={styles.footerSmallRule} />
            <Text style={styles.footerText}>UMA JORNADA PELA EVOLUÇÃO DA COMPUTAÇÃO</Text>
          </View>
          <Text style={styles.footerMark}>IC / 2026</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, overflow: 'hidden', backgroundColor: '#171411' },
  safeArea: { flex: 1, paddingHorizontal: 30, paddingVertical: 15, justifyContent: 'space-between' },
  ambientPhotoTone: { position: 'absolute', width: '100%', height: '100%', backgroundColor: '#1C1814' },
  halftoneDisc: { position: 'absolute', width: 620, height: 620, borderRadius: 310, left: -270, top: '12%', backgroundColor: 'rgba(202,180,143,0.035)', borderWidth: 1, borderColor: 'rgba(217,197,163,0.08)' },
  orbitOne: { position: 'absolute', width: 780, height: 780, borderRadius: 390, left: -390, top: '3%', borderWidth: 1, borderColor: 'rgba(217,197,163,0.15)', transform: [{ scaleX: 1.15 }, { rotate: '-22deg' }] },
  orbitTwo: { position: 'absolute', width: 610, height: 610, borderRadius: 305, left: -295, top: '13%', borderWidth: 1, borderColor: 'rgba(217,197,163,0.10)', transform: [{ scaleX: 1.22 }, { rotate: '-22deg' }] },
  cornerWave: { position: 'absolute', width: 430, height: 180, borderRadius: 220, borderWidth: 1, borderColor: 'rgba(187,142,227,0.12)', right: -250, bottom: -50, transform: [{ rotate: '-28deg' }] },
  topLine: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 13 },
  topLineLabel: { color: 'rgba(231,220,201,0.43)', fontSize: 7, fontWeight: '800', letterSpacing: 1.8 },
  topLineRule: { flex: 1, height: 1, backgroundColor: 'rgba(223,207,179,0.18)' },
  hero: { width: '100%', maxWidth: 720, alignSelf: 'center', alignItems: 'center', paddingVertical: 16 },
  heroLandscape: { paddingVertical: 0 },
  logoPanel: { width: 190, height: 123, alignItems: 'center', justifyContent: 'center', padding: 5, backgroundColor: '#EDE8F2', borderRadius: 2, borderWidth: 1, borderColor: 'rgba(195,158,229,0.45)', shadowColor: '#000', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.38, shadowRadius: 24, elevation: 8, marginBottom: 28 },
  logoPanelLandscape: { width: 145, height: 94, marginBottom: 13 },
  logo: { width: '100%', height: '100%' },
  title: { color: '#F1EBDD', fontFamily: 'serif', fontSize: 51, lineHeight: 56, fontWeight: '400', textAlign: 'center', letterSpacing: -0.7 },
  titleLandscape: { fontSize: 39, lineHeight: 43 },
  titleCompact: { fontSize: 38, lineHeight: 43 },
  titleAccent: { color: '#C7A5E7', fontStyle: 'italic' },
  titleRule: { width: 42, height: 1, backgroundColor: '#BD91E8', marginTop: 23, marginBottom: 24 },
  startButton: { width: '100%', maxWidth: 290, minHeight: 52, borderRadius: 2, borderColor: 'rgba(231,217,194,0.48)', backgroundColor: 'rgba(21,19,18,0.32)' },
  footer: { minHeight: 34, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  footerSide: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  footerNumber: { color: '#C5A7E4', fontFamily: 'serif', fontSize: 16 },
  footerSmallRule: { width: 24, height: 1, backgroundColor: 'rgba(221,205,177,0.45)' },
  footerText: { color: 'rgba(222,211,192,0.42)', fontSize: 6, letterSpacing: 1.3 },
  footerMark: { color: 'rgba(222,211,192,0.36)', fontSize: 7, letterSpacing: 1.7 },
});
