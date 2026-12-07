import {
  Image,
  ImageBackground,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { roomImages } from '../assets/roomImages';
import { eras } from '../data/eras';

interface ExposicaoScreenProps {
  eraIndex: number;
  onBackToTimeline: () => void;
  onSelectEra: (index: number) => void;
  onExit: () => void;
}

export function ExposicaoScreen({
  eraIndex,
  onBackToTimeline,
  onSelectEra,
  onExit,
}: ExposicaoScreenProps) {
  const { width, height } = useWindowDimensions();
  const isWide = width >= 980;
  const isCompact = height < 700;
  const era = eras[eraIndex];
  const exhibit = era.exhibit;
  const roomImage = roomImages[era.id as keyof typeof roomImages] ?? roomImages.primordios;
  const objectHeight = Math.max(280, Math.min(height * 0.46, 400));

  const goToPrevious = () => onSelectEra(Math.max(0, eraIndex - 1));
  const goToNext = () => onSelectEra(Math.min(eras.length - 1, eraIndex + 1));

  return (
    <View style={styles.screen}>
      <ImageBackground
        source={roomImage}
        resizeMode="cover"
        style={styles.backgroundLayer}
        imageStyle={styles.backgroundImage}
        accessibilityLabel="Ambiente histórico da exposição"
      />
      <View pointerEvents="none" style={styles.backgroundShade} />
      <View pointerEvents="none" style={styles.backgroundVignette} />

      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.header, !isWide && styles.headerCompact]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Voltar à linha do tempo"
            onPress={onBackToTimeline}
            style={[styles.headerMenu, !isWide && styles.headerMenuCompact]}
          >
            <Text style={styles.menuGlyph}>☰</Text>
            {isWide ? <Text style={styles.headerLink}>LINHA DO TEMPO</Text> : null}
          </Pressable>

          <View style={[styles.headerBrand, !isWide && styles.headerBrandCompact]}>
            <View style={[styles.logoPlate, !isWide && styles.logoPlateCompact]}>
              <Image
                source={require('../../assets/branding/inverter-code-logo.png')}
                style={styles.headerLogo}
                resizeMode="contain"
                accessibilityLabel="Inverter Code"
              />
            </View>
            {isWide ? <Text style={styles.brandSub}>ARQUIVO DE HARDWARE</Text> : null}
          </View>

          <View style={[styles.headerNav, !isWide && styles.headerNavCompact]}>
            {isWide ? (
              <Pressable onPress={onBackToTimeline} accessibilityRole="button">
                <Text style={styles.headerNavText}>ACERVO</Text>
              </Pressable>
            ) : null}
            <Pressable onPress={onExit} accessibilityRole="button">
              <Text style={styles.headerNavText}>INÍCIO</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            isWide ? styles.scrollContentWide : styles.scrollContentCompact,
          ]}
        >
          <View
            style={[
              styles.hero,
              isWide ? styles.heroWide : styles.heroCompact,
              isCompact && isWide && styles.heroWideCompact,
            ]}
          >
            <View
              style={[
                styles.objectStage,
                isWide ? styles.objectStageWide : styles.objectStageCompact,
                !isWide && { height: objectHeight },
                isWide && { height: isCompact ? 430 : 590 },
              ]}
            >
              <View pointerEvents="none" style={styles.objectHalo} />
              <View pointerEvents="none" style={styles.objectHaloInner} />
              <Image
                source={exhibit.image}
                resizeMode="contain"
                style={[
                  styles.artworkImage,
                  !isWide && styles.artworkImageCompact,
                  isWide && { width: '100%', height: isCompact ? 430 : 550 },
                ]}
                accessibilityLabel={exhibit.imageAlt}
              />
            </View>

            <View style={[styles.articleColumn, isWide && styles.articleColumnWide]}>
              <View style={styles.articleMetaRow}>
                <View style={[styles.articleMetaDot, { backgroundColor: era.accent }]} />
                <Text style={[styles.articleEyebrow, { color: era.accent }]}>ERA {String(eraIndex + 1).padStart(2, '0')}</Text>
                <View style={styles.articleMetaSeparator} />
                <Text style={styles.articlePeriod}>{era.period}</Text>
              </View>

              <Text style={styles.eraName}>{era.title}</Text>
              <Text style={[styles.exhibitName, isWide && styles.exhibitNameWide]}>{exhibit.name}</Text>
              <View style={styles.exhibitSubline}>
                <Text style={styles.exhibitYear}>{exhibit.year}</Text>
                <View style={styles.sublineDot} />
                <Text style={styles.exhibitCategory}>{exhibit.category}</Text>
              </View>

              <View style={styles.titleDivider}>
                <View style={styles.titleDividerAccent} />
                <View style={styles.titleDividerLine} />
              </View>
              <Text style={styles.editorialQuote}>“{era.tagline}”</Text>
              <Text style={[styles.exhibitDescription, isWide && styles.exhibitDescriptionWide]}>
                {exhibit.description}
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={[styles.bottomNavigation, !isWide && styles.bottomNavigationCompact]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Capítulo anterior"
            disabled={eraIndex === 0}
            onPress={goToPrevious}
            style={[styles.navSide, !isWide && styles.navSideCompact, eraIndex === 0 && styles.disabledNav]}
          >
            <Text style={styles.navArrow}>←</Text>
            <View>
              <Text style={[styles.navSmall, !isWide && styles.navSmallCompact]}>ANTERIOR</Text>
              <Text style={[styles.navLabel, !isWide && styles.navLabelCompact]} numberOfLines={1}>
                {eraIndex === 0 ? 'INÍCIO' : eras[eraIndex - 1].shortTitle}
              </Text>
            </View>
          </Pressable>

          <View style={[styles.navProgress, !isWide && styles.navProgressCompact]}>
            {eras.map((item, index) => (
              <View key={item.id} style={[styles.navProgressLine, index <= eraIndex && styles.navProgressLineActive]} />
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Próximo capítulo"
            disabled={eraIndex === eras.length - 1}
            onPress={goToNext}
            style={[styles.navSide, styles.navSideRight, !isWide && styles.navSideCompact, eraIndex === eras.length - 1 && styles.disabledNav]}
          >
            <View>
              <Text style={[styles.navSmall, styles.navSmallRight, !isWide && styles.navSmallCompact]}>PRÓXIMO</Text>
              <Text style={[styles.navLabel, styles.navLabelRight, !isWide && styles.navLabelCompact]} numberOfLines={1}>
                {eraIndex === eras.length - 1 ? 'FIM' : eras[eraIndex + 1].shortTitle}
              </Text>
            </View>
            <Text style={styles.navArrow}>→</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden', backgroundColor: '#14110E' },
  backgroundLayer: { ...StyleSheet.absoluteFill },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    opacity: 0.9,
    transform: [{ scale: 1.04 }],
  },
  backgroundShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(14,12,10,0.67)' },
  backgroundVignette: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(12,10,8,0.17)' },
  safeArea: { flex: 1 },
  header: {
    minHeight: 74,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(224,213,193,0.18)',
  },
  headerCompact: { minHeight: 58, paddingHorizontal: 14 },
  headerMenu: { flexDirection: 'row', alignItems: 'center', gap: 11, minWidth: 180 },
  headerMenuCompact: { minWidth: 24 },
  menuGlyph: { color: '#E6E0D4', fontSize: 22 },
  headerLink: { color: 'rgba(234,225,209,0.72)', fontSize: 8, letterSpacing: 1.8, fontWeight: '700' },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerBrandCompact: { gap: 0 },
  logoPlate: { width: 61, height: 38, padding: 2, backgroundColor: '#ECE6F1', borderRadius: 2 },
  logoPlateCompact: { width: 47, height: 30 },
  headerLogo: { width: '100%', height: '100%' },
  brandSub: { color: 'rgba(236,225,204,0.72)', fontSize: 7, letterSpacing: 1.9 },
  headerNav: { flexDirection: 'row', alignItems: 'center', gap: 27, minWidth: 180, justifyContent: 'flex-end' },
  headerNavCompact: { minWidth: 42, gap: 0 },
  headerNavText: { color: 'rgba(231,222,207,0.76)', fontSize: 8, letterSpacing: 1.6, fontWeight: '700' },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingBottom: 16 },
  scrollContentWide: { paddingHorizontal: 36, paddingTop: 12 },
  scrollContentCompact: { paddingHorizontal: 14, paddingTop: 8 },
  hero: { flex: 1 },
  heroWide: { minHeight: 570, flexDirection: 'row', alignItems: 'center', gap: 24 },
  heroWideCompact: { minHeight: 450 },
  heroCompact: { flexDirection: 'column' },
  objectStage: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  objectStageWide: { flex: 1.15, minHeight: 550 },
  objectStageCompact: { width: '100%', minHeight: 230 },
  objectHalo: {
    position: 'absolute',
    width: '74%',
    height: '72%',
    borderRadius: 999,
    backgroundColor: 'rgba(224,177,111,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(234,209,169,0.14)',
  },
  objectHaloInner: {
    position: 'absolute',
    width: '58%',
    height: '58%',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(234,209,169,0.10)',
  },
  artworkImage: {
    width: '112%',
    height: '100%',
    maxWidth: 980,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  artworkImageCompact: { width: '128%', height: '100%' },
  articleColumn: { width: '100%', paddingHorizontal: 5, paddingTop: 8, paddingBottom: 20 },
  articleColumnWide: { flex: 0.85, width: 'auto', paddingHorizontal: 18, paddingTop: 0, paddingBottom: 0 },
  articleMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 13 },
  articleMetaDot: { width: 5, height: 5, borderRadius: 3 },
  articleEyebrow: { fontSize: 8, letterSpacing: 2, fontWeight: '800' },
  articleMetaSeparator: { width: 1, height: 12, backgroundColor: 'rgba(229,215,192,0.32)', marginHorizontal: 2 },
  articlePeriod: { color: 'rgba(225,215,198,0.72)', fontSize: 8, letterSpacing: 1.4 },
  eraName: { color: 'rgba(239,229,210,0.72)', fontFamily: 'serif', fontSize: 17, fontStyle: 'italic', marginBottom: 5 },
  exhibitName: { color: '#F5EBDD', fontFamily: 'serif', fontSize: 37, lineHeight: 44, fontWeight: '400', letterSpacing: -0.5 },
  exhibitNameWide: { fontSize: 48, lineHeight: 55 },
  exhibitSubline: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 9, flexWrap: 'wrap' },
  exhibitYear: { color: '#E2BD8C', fontSize: 11, fontWeight: '700', letterSpacing: 1.2 },
  sublineDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(229,216,194,0.65)' },
  exhibitCategory: { color: 'rgba(240,232,219,0.72)', fontSize: 10, flexShrink: 1 },
  titleDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 13, gap: 10 },
  titleDividerAccent: { width: 31, height: 2, backgroundColor: '#C49BEA' },
  titleDividerLine: { width: 78, height: 1, backgroundColor: 'rgba(225,206,168,0.36)' },
  editorialQuote: { color: '#E4D1B1', fontFamily: 'serif', fontSize: 19, lineHeight: 27, fontStyle: 'italic', marginBottom: 14, maxWidth: 580 },
  exhibitDescription: { color: 'rgba(246,239,226,0.86)', fontSize: 13, lineHeight: 22, maxWidth: 600 },
  exhibitDescriptionWide: { fontSize: 14, lineHeight: 24 },
  bottomNavigation: {
    minHeight: 60,
    marginHorizontal: 36,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: 'rgba(221,207,181,0.24)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bottomNavigationCompact: { minHeight: 52, marginHorizontal: 14, gap: 6 },
  navSide: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 155 },
  navSideCompact: { flex: 1, minWidth: 0, gap: 4 },
  navSideRight: { justifyContent: 'flex-end' },
  navArrow: { color: '#E3C293', fontSize: 22 },
  navSmall: { color: 'rgba(236,225,206,0.62)', fontSize: 6, letterSpacing: 1.2 },
  navSmallCompact: { fontSize: 5, letterSpacing: 0.7 },
  navSmallRight: { textAlign: 'right' },
  navLabel: { color: 'rgba(249,242,230,0.88)', fontFamily: 'serif', fontSize: 12, marginTop: 2 },
  navLabelCompact: { fontSize: 9 },
  navLabelRight: { textAlign: 'right' },
  navProgress: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, maxWidth: 150 },
  navProgressCompact: { maxWidth: 42, gap: 3 },
  navProgressLine: { flex: 1, height: 2, backgroundColor: 'rgba(229,216,194,0.35)' },
  navProgressLineActive: { backgroundColor: '#D2A9F1' },
  disabledNav: { opacity: 0.36 },
});
