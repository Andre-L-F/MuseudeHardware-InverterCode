import { useState } from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { eras } from '../data/eras';

interface SelecaoEraScreenProps {
  onBack: () => void;
  onOpenEra: (index: number) => void;
  onStartFromBeginning: () => void;
}

const ITEM_WIDTH = 204;
const ITEM_GAP = 22;
const CARD_WIDTH = 178;
const CARD_HEIGHT = 130;
const RAIL_Y = 208;

export function SelecaoEraScreen({
  onBack,
  onOpenEra,
  onStartFromBeginning,
}: SelecaoEraScreenProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { width } = useWindowDimensions();
  const wide = width >= 980;
  const selectedEra = eras[selectedIndex];
  const timelineWidth = (eras.length - 1) * (ITEM_WIDTH + ITEM_GAP) + ITEM_WIDTH + 12;

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.ambient} />
      <View pointerEvents="none" style={styles.orbitOne} />
      <View pointerEvents="none" style={styles.orbitTwo} />

      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.header, !wide && styles.headerCompact]}>
          <Pressable onPress={onBack} accessibilityRole="button" style={[styles.headerBack, !wide && styles.headerBackCompact]}>
            <Text style={styles.headerArrow}>‹</Text>
            {wide ? <Text style={styles.headerBackText}>VOLTAR</Text> : null}
          </Pressable>

          <View style={[styles.brandLockup, !wide && styles.brandLockupCompact]}>
            <View style={[styles.logoPlate, !wide && styles.logoPlateCompact]}>
              <Image
                source={require('../../assets/branding/inverter-code-logo.png')}
                style={styles.brandLogo}
                resizeMode="contain"
                accessibilityLabel="Inverter Code"
              />
            </View>
            {wide ? (
              <View>
                <Text style={styles.brandCaption}>INVERTER CODE</Text>
                <Text style={styles.brandSubcaption}>MUSEU DE HARDWARE</Text>
              </View>
            ) : null}
          </View>

          <View style={[styles.headerRight, !wide && styles.headerRightCompact]}>
            {wide ? <Text style={styles.headerRightTop}>ACERVO CRONOLÓGICO</Text> : null}
            <Text style={styles.headerRightBottom}>01 — 05</Text>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={[styles.intro, wide && styles.introWide]}>
            <View style={styles.introCopy}>
              <View style={styles.eyebrowRow}>
                <View style={styles.eyebrowRule} />
                <Text style={styles.eyebrow}>ARQUIVO · HISTÓRIA DO HARDWARE</Text>
              </View>
              <Text style={styles.title}>
                Cinco eras.{ '\n' }
                <Text style={styles.titleItalic}>Uma história em evolução.</Text>
              </Text>
            </View>
            <View style={styles.introAside}>
              <Text style={styles.introAsideNumber}>01—05</Text>
              <Text style={styles.introAsideText}>
                Escolha um ponto da linha do tempo ou percorra a evolução desde os primeiros mecanismos de cálculo.
              </Text>
            </View>
          </View>

          <View style={styles.timelineHeading}>
            <Text style={styles.timelineHeadingLabel}>LINHA DO TEMPO INTERATIVA</Text>
            <Text style={styles.timelineHeadingHint}>SELECIONE UM MARCO PARA EXPLORAR</Text>
          </View>

          <View style={styles.timelineFrame}>
            <View pointerEvents="none" style={styles.frameTopGlow} />
            <View style={styles.frameCornerTopLeft} />
            <View style={styles.frameCornerTopRight} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.timelineScrollContent}
            >
              <View style={[styles.timelineCanvas, { width: timelineWidth }]}>
                <View style={styles.timelineRail} />
                {eras.map((era, index) => {
                  const selected = selectedIndex === index;
                  const topCard = index % 2 === 0;
                  const left = index * (ITEM_WIDTH + ITEM_GAP) + 12;
                  return (
                    <View key={era.id} style={[styles.timelineItem, { left }]}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        accessibilityLabel={`Selecionar ${era.title}, ${era.periodRange}`}
                        onPress={() => setSelectedIndex(index)}
                        style={({ pressed }) => [
                          styles.milestoneCard,
                          { top: topCard ? 16 : 270 },
                          selected && styles.milestoneCardSelected,
                          pressed && styles.milestonePressed,
                        ]}
                      >
                        <Image source={era.exhibit.image} style={styles.milestoneImage} resizeMode="cover" />
                        <View style={styles.milestoneCaption}>
                          <View style={styles.milestoneCaptionTop}>
                            <Text style={styles.milestoneIndex}>{String(index + 1).padStart(2, '0')}</Text>
                            <Text style={[styles.milestonePeriod, selected && styles.milestonePeriodSelected]}>{era.period}</Text>
                          </View>
                          <Text style={styles.milestoneName} numberOfLines={1}>{era.shortTitle}</Text>
                        </View>
                        {selected ? <View style={styles.milestoneSelectedEdge} /> : null}
                      </Pressable>

                      <View
                        pointerEvents="none"
                        style={[
                          styles.timelineConnector,
                          {
                            top: topCard ? 146 : RAIL_Y + 16,
                            height: topCard ? RAIL_Y - 146 : 270 - (RAIL_Y + 16),
                          },
                          selected && styles.timelineConnectorSelected,
                        ]}
                      />
                      <View style={[styles.timelineNode, selected && styles.timelineNodeSelected]}>
                        <View style={styles.timelineNodeCore} />
                      </View>
                      <View style={styles.yearPlate}>
                        <Text style={[styles.yearText, selected && styles.yearTextSelected]}>{era.period.split('–')[0].trim()}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
            <View pointerEvents="none" style={styles.frameBottomLine} />
            <Text style={styles.frameIndex}>CHRONOLOGY / HARDWARE ARCHIVE</Text>
          </View>

          <View style={[styles.selectionDetail, wide && styles.selectionDetailWide, !wide && styles.selectionDetailStacked]}>
            <View style={styles.selectionNumberBlock}>
              <Text style={styles.selectionNumber}>{String(selectedIndex + 1).padStart(2, '0')}</Text>
              <View style={styles.selectionNumberRule} />
              <Text style={styles.selectionNumberTotal}>05</Text>
            </View>
            <View style={[styles.selectionCopy, !wide && styles.selectionCopyStacked]}>
              <Text style={[styles.selectionPeriod, { color: selectedEra.accent }]}>{selectedEra.period}</Text>
              <Text style={styles.selectionTitle}>{selectedEra.title}</Text>
              <Text style={styles.selectionTagline}>{selectedEra.tagline}</Text>
            </View>
            <View style={[styles.selectionActions, !wide && styles.selectionActionsStacked]}>
              <Pressable
                accessibilityRole="button"
                onPress={() => onOpenEra(selectedIndex)}
                style={({ pressed }) => [styles.exploreAction, pressed && styles.actionPressed]}
              >
                <Text style={styles.exploreActionText}>EXPLORAR ESTA ERA</Text>
                <Text style={styles.exploreActionArrow}>↗</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={onStartFromBeginning}
                style={({ pressed }) => [styles.beginAction, pressed && styles.actionPressed]}
              >
                <Text style={styles.beginActionText}>COMEÇAR DO INÍCIO</Text>
                <Text style={styles.beginActionArrow}>→</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerLeft}>MUSEU INTERATIVO DA COMPUTAÇÃO</Text>
            <View style={styles.footerRule} />
            <Text style={styles.footerRight}>INVERTER CODE · 2026</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden', backgroundColor: '#100F10' },
  safeArea: { flex: 1 },
  ambient: {
    position: 'absolute', width: 540, height: 540, borderRadius: 270,
    top: -330, right: -140, backgroundColor: 'rgba(72, 43, 113, 0.20)',
  },
  orbitOne: {
    position: 'absolute', width: 660, height: 660, borderRadius: 330,
    borderWidth: 1, borderColor: 'rgba(197, 169, 128, 0.10)',
    left: -400, top: 180, transform: [{ scaleX: 1.25 }, { rotate: '-22deg' }],
  },
  orbitTwo: {
    position: 'absolute', width: 510, height: 510, borderRadius: 255,
    borderWidth: 1, borderColor: 'rgba(197, 169, 128, 0.08)',
    left: -325, top: 254, transform: [{ scaleX: 1.25 }, { rotate: '-22deg' }],
  },
  header: {
    minHeight: 76, paddingHorizontal: 30, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: 'rgba(226,215,196,0.13)',
  },
  headerCompact: { minHeight: 60, paddingHorizontal: 14 },
  headerBack: { minWidth: 100, flexDirection: 'row', alignItems: 'center', gap: 9 },
  headerBackCompact: { minWidth: 22 },
  headerArrow: { color: '#E9E1D2', fontSize: 28, lineHeight: 30 },
  headerBackText: { color: 'rgba(235,228,214,0.66)', fontSize: 9, letterSpacing: 2, fontWeight: '700' },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandLockupCompact: { gap: 0 },
  logoPlate: { width: 66, height: 42, padding: 2, backgroundColor: '#EDE8F4', borderRadius: 2 },
  logoPlateCompact: { width: 49, height: 31 },
  brandLogo: { width: '100%', height: '100%' },
  brandCaption: { color: '#F0E9DB', fontSize: 9, fontWeight: '800', letterSpacing: 2.1 },
  brandSubcaption: { color: 'rgba(220,210,194,0.48)', fontSize: 7, letterSpacing: 1.7, marginTop: 4 },
  headerRight: { alignItems: 'flex-end', minWidth: 120 },
  headerRightCompact: { minWidth: 44 },
  headerRightTop: { color: 'rgba(226,216,198,0.45)', fontSize: 7, letterSpacing: 1.7 },
  headerRightBottom: { color: '#C7A5F4', fontFamily: 'serif', fontSize: 17, marginTop: 2 },
  scrollContent: { paddingBottom: 24 },
  intro: { paddingHorizontal: 36, paddingTop: 42, paddingBottom: 34, gap: 30 },
  introWide: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  introCopy: { flex: 1 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  eyebrowRule: { width: 34, height: 1, backgroundColor: '#A779D6' },
  eyebrow: { color: '#BDA4D5', fontSize: 8, letterSpacing: 2.2, fontWeight: '700' },
  title: { color: '#F0E9DC', fontFamily: 'serif', fontSize: 43, lineHeight: 49, fontWeight: '400', letterSpacing: -1.2 },
  titleItalic: { color: '#C7A6E6', fontStyle: 'italic' },
  introAside: { maxWidth: 260, paddingLeft: 22, borderLeftWidth: 1, borderLeftColor: 'rgba(219,205,180,0.25)', marginBottom: 5 },
  introAsideNumber: { color: '#D5BE98', fontFamily: 'serif', fontSize: 23, marginBottom: 7 },
  introAsideText: { color: 'rgba(228,219,203,0.58)', fontSize: 11, lineHeight: 18 },
  timelineHeading: { paddingHorizontal: 36, marginBottom: 11, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timelineHeadingLabel: { color: '#D3C7B1', fontSize: 8, letterSpacing: 2, fontWeight: '800' },
  timelineHeadingHint: { color: 'rgba(210,224,231,0.40)', fontSize: 7, letterSpacing: 1.6 },
  timelineFrame: {
    marginHorizontal: 24, minHeight: 450, borderWidth: 1, borderColor: 'rgba(104,207,235,0.32)',
    backgroundColor: '#090F18', overflow: 'hidden', shadowColor: '#40C9F0', shadowOpacity: 0.18,
    shadowRadius: 22, elevation: 5,
  },
  frameTopGlow: { position: 'absolute', left: 0, right: 0, top: 0, height: 2, backgroundColor: 'rgba(103,223,255,0.58)' },
  frameCornerTopLeft: { position: 'absolute', top: 0, left: 0, width: 32, height: 32, borderTopWidth: 2, borderLeftWidth: 2, borderColor: '#6DE5FF', zIndex: 2 },
  frameCornerTopRight: { position: 'absolute', top: 0, right: 0, width: 32, height: 32, borderTopWidth: 2, borderRightWidth: 2, borderColor: '#6DE5FF', zIndex: 2 },
  timelineScrollContent: { paddingHorizontal: 24 },
  timelineCanvas: { height: 430, position: 'relative' },
  timelineRail: { position: 'absolute', left: 0, right: 0, top: RAIL_Y, height: 2, backgroundColor: '#67D9F3', shadowColor: '#49D9FF', shadowOpacity: 0.85, shadowRadius: 9, elevation: 4 },
  timelineItem: { position: 'absolute', top: 0, bottom: 0, width: ITEM_WIDTH },
  milestoneCard: {
    position: 'absolute', left: 0, width: CARD_WIDTH, height: CARD_HEIGHT,
    borderWidth: 1, borderColor: 'rgba(98,202,234,0.65)', backgroundColor: '#101823',
    overflow: 'hidden', borderRadius: 5,
  },
  milestoneCardSelected: { borderColor: '#D5AEF5', shadowColor: '#B67EF0', shadowOpacity: 0.80, shadowRadius: 14, elevation: 7 },
  milestonePressed: { opacity: 0.84, transform: [{ scale: 0.985 }] },
  milestoneImage: { width: '100%', height: 88, opacity: 0.93 },
  milestoneCaption: { minHeight: 40, paddingHorizontal: 8, paddingTop: 4, paddingBottom: 5, backgroundColor: '#0B1420' },
  milestoneCaptionTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  milestoneIndex: { color: '#62D7F2', fontSize: 7, letterSpacing: 1.4, fontWeight: '800' },
  milestonePeriod: { color: 'rgba(214,229,236,0.55)', fontSize: 6, letterSpacing: 0.7 },
  milestonePeriodSelected: { color: '#CDA7F0' },
  milestoneName: { color: '#F2F0EA', fontFamily: 'serif', fontSize: 12, marginTop: 2 },
  milestoneSelectedEdge: { position: 'absolute', width: 2, height: 24, right: 0, top: 8, backgroundColor: '#D5AEF5' },
  timelineConnector: { position: 'absolute', width: 1, left: CARD_WIDTH / 2, backgroundColor: 'rgba(98,215,242,0.75)' },
  timelineConnectorSelected: { width: 2, backgroundColor: '#D7B1F6', shadowColor: '#B67EF0', shadowOpacity: 0.9, shadowRadius: 8 },
  timelineNode: { position: 'absolute', left: CARD_WIDTH / 2 - 7, top: RAIL_Y - 7, width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: '#70DFF7', backgroundColor: '#0B1721', alignItems: 'center', justifyContent: 'center' },
  timelineNodeSelected: { width: 18, height: 18, borderRadius: 9, left: CARD_WIDTH / 2 - 9, top: RAIL_Y - 9, backgroundColor: '#B889E8', borderColor: '#EBD9FF', shadowColor: '#B889E8', shadowOpacity: 0.95, shadowRadius: 12, elevation: 5 },
  timelineNodeCore: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#E9FAFF' },
  yearPlate: { position: 'absolute', top: RAIL_Y - 26, left: 33, minWidth: 112, paddingHorizontal: 7, alignItems: 'center', backgroundColor: '#090F18' },
  yearText: { color: '#E1EAF0', fontFamily: 'serif', fontSize: 14 },
  yearTextSelected: { color: '#DAB8FA' },
  frameBottomLine: { position: 'absolute', left: 24, right: 24, bottom: 29, height: 1, backgroundColor: 'rgba(103,217,243,0.16)' },
  frameIndex: { position: 'absolute', right: 24, bottom: 10, color: 'rgba(183,213,225,0.32)', fontSize: 6, letterSpacing: 1.7 },
  selectionDetail: { marginHorizontal: 36, marginTop: 26, paddingTop: 16, paddingBottom: 18, borderTopWidth: 1, borderTopColor: 'rgba(222,210,190,0.22)', flexDirection: 'row', alignItems: 'center', gap: 19 },
  selectionDetailWide: { flexDirection: 'row' },
  selectionDetailStacked: { flexDirection: 'column', alignItems: 'stretch', gap: 12 },
  selectionNumberBlock: { width: 48, alignItems: 'center' },
  selectionNumber: { color: '#E7D7C0', fontFamily: 'serif', fontSize: 27 },
  selectionNumberRule: { width: 1, height: 23, backgroundColor: 'rgba(202,169,125,0.55)', marginVertical: 4 },
  selectionNumberTotal: { color: 'rgba(218,204,184,0.46)', fontSize: 8, letterSpacing: 2 },
  selectionCopy: { flex: 1, minWidth: 0 },
  selectionCopyStacked: { flex: 0, width: '100%' },
  selectionPeriod: { fontSize: 8, letterSpacing: 2, fontWeight: '800', marginBottom: 5 },
  selectionTitle: { color: '#F2EBDD', fontFamily: 'serif', fontSize: 23, lineHeight: 29 },
  selectionTagline: { color: 'rgba(227,218,203,0.55)', fontSize: 11, lineHeight: 17, marginTop: 5 },
  selectionActions: { width: 210, gap: 10 },
  selectionActionsStacked: { width: '100%' },
  exploreAction: { height: 43, borderBottomWidth: 1, borderBottomColor: 'rgba(207,171,240,0.68)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3 },
  exploreActionText: { color: '#E9DDF2', fontSize: 8, letterSpacing: 1.6, fontWeight: '800' },
  exploreActionArrow: { color: '#CBA4EF', fontSize: 20 },
  beginAction: { minHeight: 42, borderWidth: 1, borderColor: 'rgba(200,174,224,0.30)', backgroundColor: 'rgba(133,91,173,0.10)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12 },
  beginActionText: { color: 'rgba(241,231,247,0.84)', fontSize: 8, fontWeight: '800', letterSpacing: 1.3 },
  beginActionArrow: { color: '#CBA4EF', fontSize: 17 },
  actionPressed: { opacity: 0.65 },
  footer: { marginHorizontal: 36, marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  footerLeft: { color: 'rgba(222,212,196,0.34)', fontSize: 6, letterSpacing: 1.1 },
  footerRule: { flex: 1, height: 1, backgroundColor: 'rgba(222,212,196,0.12)' },
  footerRight: { color: 'rgba(222,212,196,0.34)', fontSize: 6, letterSpacing: 1.1 },
});
