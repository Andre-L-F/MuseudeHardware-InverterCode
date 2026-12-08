import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ImageBackground,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText as Text } from '../components/AppText';
import { roomImages } from '../assets/roomImages';
import { eras } from '../data/eras';
import { colors } from '../theme/colors';
import { monoFontFamily } from '../theme/typography';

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
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const roomImage = roomImages[era.id as keyof typeof roomImages] ?? roomImages.primordios;
  const objectHeight = Math.max(280, Math.min(height * 0.46, 400));
  const transition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setSourcesOpen(false);
    transition.stopAnimation();
    transition.setValue(0);
    Animated.timing(transition, {
      toValue: 1,
      duration: 360,
      useNativeDriver: true,
    }).start();
  }, [eraIndex, transition]);

  const openSource = (url: string) => {
    void Linking.openURL(url).catch((error: unknown) => {
      console.warn('Não foi possível abrir a fonte histórica.', error);
    });
  };

  const entranceStyle = {
    opacity: transition,
    transform: [
      {
        translateY: transition.interpolate({
          inputRange: [0, 1],
          outputRange: [14, 0],
        }),
      },
    ],
  };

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
                contentFit="contain"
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
          <Animated.View
            style={[
              styles.hero,
              isWide ? styles.heroWide : styles.heroCompact,
              isCompact && isWide && styles.heroWideCompact,
              entranceStyle,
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
              <Image
                source={exhibit.image}
                contentFit="contain"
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

              <View style={styles.complexityPanel}>
                <View style={styles.complexityHeadingRow}>
                  <View style={styles.complexityAccent} />
                  <Text style={styles.complexityEyebrow}>COMPLEXIDADE ALGORÍTMICA</Text>
                </View>
                <View style={styles.complexityMetaRow}>
                  <View style={styles.complexityTaskBlock}>
                    <Text style={styles.complexityLabel}>TAREFA ANALISADA</Text>
                    <Text style={styles.complexityTask}>{exhibit.complexity.task}</Text>
                  </View>
                  <View style={styles.complexityOrderBlock}>
                    <Text style={styles.complexityLabel}>ORDEM</Text>
                    <Text style={styles.complexityOrder}>{exhibit.complexity.order}</Text>
                  </View>
                </View>
                <Text style={styles.complexityImpact}>{exhibit.complexity.impact}</Text>
                <Text style={styles.complexityNote}>{exhibit.complexity.note}</Text>
              </View>

              <View style={styles.brazilContext}>
                <Text style={styles.brazilEyebrow}>CONEXÃO BRASILEIRA</Text>
                <Text style={styles.brazilCopy}>{era.brazilContext}</Text>
                <Pressable
                  accessibilityRole="link"
                  onPress={() => openSource(era.brazilSource.url)}
                  style={styles.sourceLink}
                >
                  <Text style={styles.sourceLinkText}>{era.brazilSource.label} ↗</Text>
                </Pressable>
              </View>

              {exhibit.historicalSources?.length ? (
                <View style={styles.historicalSources}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: sourcesOpen }}
                    onPress={() => setSourcesOpen((open) => !open)}
                    style={styles.sourcesToggle}
                  >
                    <Text style={styles.sourcesToggleText}>
                      {sourcesOpen ? 'OCULTAR FONTES DO ACERVO' : 'CONSULTAR FONTES DO ACERVO'}
                    </Text>
                    <Text style={styles.sourcesToggleMark}>{sourcesOpen ? '−' : '+'}</Text>
                  </Pressable>
                  {sourcesOpen
                    ? exhibit.historicalSources.map((source) => (
                        <Pressable
                          key={source.url}
                          accessibilityRole="link"
                          onPress={() => openSource(source.url)}
                          style={styles.sourceLink}
                        >
                          <Text style={styles.sourceLinkText}>{source.label} ↗</Text>
                        </Pressable>
                      ))
                    : null}
                </View>
              ) : null}
            </View>
          </Animated.View>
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
  screen: { flex: 1, overflow: 'hidden', backgroundColor: colors.void },
  backgroundLayer: { ...StyleSheet.absoluteFill },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    opacity: 0.9,
    transform: [{ scale: 1.04 }],
  },
  backgroundShade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(5,5,7,0.67)' },
  backgroundVignette: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(5,5,7,0.20)' },
  safeArea: { flex: 1 },
  header: {
    minHeight: 74,
    paddingHorizontal: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerCompact: { minHeight: 58, paddingHorizontal: 14 },
  headerMenu: { flexDirection: 'row', alignItems: 'center', gap: 11, minWidth: 180 },
  headerMenuCompact: { minWidth: 24 },
  menuGlyph: { color: colors.text, fontSize: 22 },
  headerLink: { color: colors.muted, fontSize: 8, letterSpacing: 0.8, fontWeight: '700', fontFamily: monoFontFamily },
  headerBrand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerBrandCompact: { gap: 0 },
  logoPlate: { width: 61, height: 38, padding: 2 },
  logoPlateCompact: { width: 47, height: 30 },
  headerLogo: { width: '100%', height: '100%', tintColor: colors.purple },
  brandSub: { color: colors.text, fontSize: 7, letterSpacing: 0.8, fontFamily: monoFontFamily },
  headerNav: { flexDirection: 'row', alignItems: 'center', gap: 27, minWidth: 180, justifyContent: 'flex-end' },
  headerNavCompact: { minWidth: 42, gap: 0 },
  headerNavText: { color: colors.muted, fontSize: 8, letterSpacing: 0.7, fontWeight: '700', fontFamily: monoFontFamily },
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
  articleEyebrow: { fontSize: 8, letterSpacing: 0.7, fontWeight: '800', fontFamily: monoFontFamily },
  articleMetaSeparator: { width: 1, height: 12, backgroundColor: colors.border, marginHorizontal: 2 },
  articlePeriod: { color: colors.muted, fontSize: 8, letterSpacing: 0.5, fontFamily: monoFontFamily },
  eraName: { color: colors.muted, fontFamily: monoFontFamily, fontSize: 14, fontStyle: 'italic', marginBottom: 5 },
  exhibitName: { color: colors.text, fontFamily: monoFontFamily, fontSize: 30, lineHeight: 38, fontWeight: '400', letterSpacing: -0.5 },
  exhibitNameWide: { fontSize: 36, lineHeight: 44 },
  exhibitSubline: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 9, flexWrap: 'wrap' },
  exhibitYear: { color: colors.purple, fontSize: 11, fontWeight: '700', letterSpacing: 0.4, fontFamily: monoFontFamily },
  sublineDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.muted },
  exhibitCategory: { color: 'rgba(245,245,247,0.78)', fontSize: 10, flexShrink: 1 },
  titleDivider: { flexDirection: 'row', alignItems: 'center', marginTop: 20, marginBottom: 13, gap: 10 },
  titleDividerAccent: { width: 31, height: 2, backgroundColor: colors.purple },
  titleDividerLine: { width: 78, height: 1, backgroundColor: colors.border },
  editorialQuote: { color: '#E6D9FA', fontFamily: monoFontFamily, fontSize: 17, lineHeight: 26, fontWeight: '600', fontStyle: 'italic', marginBottom: 14, maxWidth: 580 },
  exhibitDescription: { color: 'rgba(245,245,247,0.96)', fontSize: 15, lineHeight: 25, fontWeight: '600', maxWidth: 600 },
  exhibitDescriptionWide: { fontSize: 16, lineHeight: 27 },
  complexityPanel: {
    marginTop: 18,
    padding: 13,
    gap: 9,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 2,
    borderLeftColor: colors.purple,
    backgroundColor: 'rgba(12,12,16,0.82)',
    maxWidth: 620,
  },
  complexityHeadingRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  complexityAccent: { width: 5, height: 5, backgroundColor: colors.purple },
  complexityEyebrow: { color: colors.glow, fontSize: 8, letterSpacing: 0.7, fontWeight: '800', fontFamily: monoFontFamily },
  complexityMetaRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  complexityTaskBlock: { flex: 1, gap: 4 },
  complexityLabel: { color: colors.muted, fontSize: 7, letterSpacing: 0.5, fontFamily: monoFontFamily },
  complexityTask: { color: colors.text, fontSize: 11, lineHeight: 17, fontFamily: monoFontFamily, fontWeight: '500' },
  complexityOrderBlock: { minWidth: 76, paddingHorizontal: 8, paddingVertical: 6, gap: 4, backgroundColor: 'rgba(139,92,246,0.10)', borderWidth: 1, borderColor: 'rgba(139,92,246,0.35)' },
  complexityOrder: { color: '#DCC8FF', fontSize: 10, lineHeight: 14, fontWeight: '700', fontFamily: monoFontFamily },
  complexityImpact: { color: 'rgba(245,245,247,0.96)', fontSize: 12, lineHeight: 20, fontWeight: '500' },
  complexityNote: { color: '#B9B9C4', fontSize: 10, lineHeight: 16, fontWeight: '500' },
  brazilContext: { marginTop: 24, paddingLeft: 14, paddingVertical: 2, borderLeftWidth: 2, borderLeftColor: colors.activeBorder, maxWidth: 620 },
  brazilEyebrow: { color: colors.glow, fontSize: 9, letterSpacing: 0.6, fontWeight: '800', marginBottom: 7, fontFamily: monoFontFamily },
  brazilCopy: { color: 'rgba(245,245,247,0.95)', fontSize: 14, lineHeight: 24, fontWeight: '500' },
  historicalSources: { marginTop: 12, gap: 6, maxWidth: 620 },
  sourcesToggle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: colors.border },
  sourcesToggleText: { color: colors.muted, fontSize: 8, letterSpacing: 0.6, fontWeight: '700', fontFamily: monoFontFamily },
  sourcesToggleMark: { color: colors.purple, fontSize: 16, lineHeight: 18 },
  sourceLink: { alignSelf: 'flex-start', paddingVertical: 4 },
  sourceLinkText: { color: '#DCC8FF', fontSize: 10, lineHeight: 16, textDecorationLine: 'underline' },
  bottomNavigation: {
    minHeight: 60,
    marginHorizontal: 36,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bottomNavigationCompact: { minHeight: 52, marginHorizontal: 14, gap: 6 },
  navSide: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 155 },
  navSideCompact: { flex: 1, minWidth: 0, gap: 4 },
  navSideRight: { justifyContent: 'flex-end' },
  navArrow: { color: colors.purple, fontSize: 22 },
  navSmall: { color: colors.muted, fontSize: 6, letterSpacing: 0.3, fontFamily: monoFontFamily },
  navSmallCompact: { fontSize: 5, letterSpacing: 0.7 },
  navSmallRight: { textAlign: 'right' },
  navLabel: { color: colors.text, fontFamily: monoFontFamily, fontSize: 10, marginTop: 2 },
  navLabelCompact: { fontSize: 9 },
  navLabelRight: { textAlign: 'right' },
  navProgress: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, maxWidth: 150 },
  navProgressCompact: { maxWidth: 42, gap: 3 },
  navProgressLine: { flex: 1, height: 2, backgroundColor: colors.border },
  navProgressLineActive: { backgroundColor: colors.purple },
  disabledNav: { opacity: 0.36 },
});
