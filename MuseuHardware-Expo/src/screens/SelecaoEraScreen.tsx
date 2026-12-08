import { useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { eras } from '../data/eras';
import { AppText as Text } from '../components/AppText';
import { BackgroundGrid, type GridRipple } from '../components/BackgroundGrid';
import { colors } from '../theme/colors';
import { monoFontFamily } from '../theme/typography';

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
  const [ripple, setRipple] = useState<GridRipple>();
  const rippleId = useRef(0);
  const { width } = useWindowDimensions();
  const wide = width >= 980;
  const selectedEra = eras[selectedIndex];
  const timelineWidth = (eras.length - 1) * (ITEM_WIDTH + ITEM_GAP) + ITEM_WIDTH + 12;

  return (
    <View style={styles.screen}>
      <BackgroundGrid ripple={ripple} />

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
                contentFit="contain"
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
              <Text style={[styles.title, !wide && styles.titleCompact]} accessible accessibilityLabel="Cinco eras. Uma história em evolução.">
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

          <View style={[styles.timelineHeading, !wide && styles.timelineHeadingCompact]}>
            <Text style={styles.timelineHeadingLabel}>LINHA DO TEMPO INTERATIVA</Text>
          </View>

          <View style={[styles.timelineFrame, !wide && styles.timelineFrameCompact]}>
            <View pointerEvents="none" style={styles.frameTopGlow} />
            <View style={styles.frameCornerTopLeft} />
            <View style={styles.frameCornerTopRight} />
            {wide ? (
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
                        accessibilityLabel={`Selecionar ${era.title}, ${era.periodRange}. ${era.timelineImageAlt ?? era.exhibit.imageAlt}`}
                        onPressIn={(event) => {
                          rippleId.current += 1;
                          setRipple({ x: event.nativeEvent.pageX, y: event.nativeEvent.pageY, id: rippleId.current });
                        }}
                        onPress={() => setSelectedIndex(index)}
                        style={({ pressed }) => [
                          styles.milestoneCard,
                          { top: topCard ? 16 : 270 },
                          selected && styles.milestoneCardSelected,
                          pressed && styles.milestonePressed,
                        ]}
                      >
                        <Image
                          source={era.timelineImage ?? era.exhibit.image}
                          style={styles.milestoneImage}
                          contentFit="contain"
                          accessibilityLabel={era.timelineImageAlt ?? era.exhibit.imageAlt}
                        />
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
            ) : (
              <View style={styles.mobileTimeline}>
                <View pointerEvents="none" style={styles.mobileTimelineRail} />
                {eras.map((era, index) => {
                  const selected = selectedIndex === index;
                  return (
                    <View key={era.id} style={styles.mobileTimelineItem}>
                      <View style={styles.mobileAxisColumn}>
                        <View style={[styles.mobileTimelineNode, selected && styles.mobileTimelineNodeSelected]}>
                          <View style={styles.timelineNodeCore} />
                        </View>
                      </View>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ selected }}
                        accessibilityLabel={`Selecionar ${era.title}, ${era.periodRange}. ${era.timelineImageAlt ?? era.exhibit.imageAlt}`}
                        onPressIn={(event) => {
                          rippleId.current += 1;
                          setRipple({ x: event.nativeEvent.pageX, y: event.nativeEvent.pageY, id: rippleId.current });
                        }}
                        onPress={() => setSelectedIndex(index)}
                        style={({ pressed }) => [
                          styles.milestoneCard,
                          styles.mobileMilestoneCard,
                          selected && styles.milestoneCardSelected,
                          pressed && styles.milestonePressed,
                        ]}
                      >
                        <Image
                          source={era.timelineImage ?? era.exhibit.image}
                          style={styles.mobileMilestoneImage}
                          contentFit="contain"
                          accessibilityLabel={era.timelineImageAlt ?? era.exhibit.imageAlt}
                        />
                        <View style={[styles.milestoneCaption, styles.mobileMilestoneCaption]}>
                          <View style={styles.milestoneCaptionTop}>
                            <Text style={styles.milestoneIndex}>{String(index + 1).padStart(2, '0')}</Text>
                            <Text style={[styles.milestonePeriod, styles.mobileMilestonePeriod, selected && styles.milestonePeriodSelected]}>{era.period}</Text>
                          </View>
                          <Text style={styles.milestoneName} numberOfLines={2}>{era.shortTitle}</Text>
                        </View>
                        {selected ? <View style={styles.milestoneSelectedEdge} /> : null}
                      </Pressable>
                    </View>
                  );
                })}
              </View>
            )}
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
            <View style={styles.footerRule} />
            <Text style={styles.footerRight}>INVERTER CODE · 2026</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden', backgroundColor: colors.void },
  safeArea: { flex: 1 },
  header: {
    minHeight: 76, paddingHorizontal: 30, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.border,
  },
  headerCompact: { minHeight: 60, paddingHorizontal: 14 },
  headerBack: { minWidth: 100, flexDirection: 'row', alignItems: 'center', gap: 9 },
  headerBackCompact: { minWidth: 22 },
  headerArrow: { color: colors.text, fontSize: 28, lineHeight: 30 },
  headerBackText: { color: colors.muted, fontSize: 9, letterSpacing: 1.3, fontWeight: '700', fontFamily: monoFontFamily },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandLockupCompact: { gap: 0 },
  logoPlate: { width: 66, height: 42, padding: 2 },
  logoPlateCompact: { width: 49, height: 31 },
  brandLogo: { width: '100%', height: '100%', tintColor: colors.purple },
  brandCaption: { color: colors.text, fontSize: 9, fontWeight: '800', letterSpacing: 1.3, fontFamily: monoFontFamily },
  brandSubcaption: { color: colors.muted, fontSize: 7, letterSpacing: 1, marginTop: 4, fontFamily: monoFontFamily },
  headerRight: { alignItems: 'flex-end', minWidth: 120 },
  headerRightCompact: { minWidth: 44 },
  headerRightTop: { color: colors.muted, fontSize: 7, letterSpacing: 1, fontFamily: monoFontFamily },
  headerRightBottom: { color: colors.purple, fontFamily: monoFontFamily, fontSize: 15, marginTop: 2 },
  scrollContent: { paddingBottom: 24 },
  intro: { paddingHorizontal: 36, paddingTop: 42, paddingBottom: 34, gap: 30 },
  introWide: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  introCopy: { flex: 1 },
  title: { color: colors.text, fontFamily: monoFontFamily, fontSize: 36, lineHeight: 44, fontWeight: '400', letterSpacing: -0.6 },
  titleCompact: { fontSize: 24, lineHeight: 32, letterSpacing: -0.4 },
  titleItalic: { color: colors.purple, fontFamily: monoFontFamily },
  introAside: { maxWidth: 260, paddingLeft: 22, borderLeftWidth: 1, borderLeftColor: colors.activeBorder, marginBottom: 5 },
  introAsideNumber: { color: colors.purple, fontFamily: monoFontFamily, fontSize: 18, marginBottom: 7 },
  introAsideText: { color: colors.muted, fontSize: 11, lineHeight: 18 },
  timelineHeading: { paddingHorizontal: 36, marginBottom: 11, flexDirection: 'row', alignItems: 'center' },
  timelineHeadingCompact: { paddingHorizontal: 20 },
  timelineHeadingLabel: { color: colors.text, fontSize: 8, letterSpacing: 1.1, fontWeight: '800', fontFamily: monoFontFamily },
  timelineFrame: {
    marginHorizontal: 24, minHeight: 450, borderWidth: 1, borderColor: colors.border,
    backgroundColor: 'rgba(12,12,16,0.92)', overflow: 'hidden',
  },
  timelineFrameCompact: { minHeight: 0, marginHorizontal: 14, paddingHorizontal: 10, paddingVertical: 12 },
  frameTopGlow: { position: 'absolute', left: 0, right: 0, top: 0, height: 1, backgroundColor: colors.border },
  frameCornerTopLeft: { position: 'absolute', top: 0, left: 0, width: 24, height: 24, borderTopWidth: 1, borderLeftWidth: 1, borderColor: colors.activeBorder, zIndex: 2 },
  frameCornerTopRight: { position: 'absolute', top: 0, right: 0, width: 24, height: 24, borderTopWidth: 1, borderRightWidth: 1, borderColor: colors.activeBorder, zIndex: 2 },
  timelineScrollContent: { paddingHorizontal: 24, flexGrow: 1, justifyContent: 'center' },
  timelineCanvas: { height: 430, position: 'relative' },
  timelineRail: { position: 'absolute', left: 0, right: 0, top: RAIL_Y, height: 1, backgroundColor: colors.purple, opacity: 0.75 },
  timelineItem: { position: 'absolute', top: 0, bottom: 0, width: ITEM_WIDTH },
  milestoneCard: {
    position: 'absolute', left: 0, width: CARD_WIDTH, height: CARD_HEIGHT,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
    overflow: 'hidden', borderRadius: 2,
  },
  milestoneCardSelected: { borderColor: colors.activeBorder, shadowColor: colors.glow, shadowOpacity: 0.42, shadowRadius: 12, elevation: 5 },
  milestonePressed: { opacity: 0.84, transform: [{ scale: 0.985 }] },
  milestoneImage: { width: '100%', height: 88, opacity: 0.93 },
  milestoneCaption: { minHeight: 40, paddingHorizontal: 8, paddingTop: 4, paddingBottom: 5, backgroundColor: colors.surface },
  milestoneCaptionTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  milestoneIndex: { color: colors.purple, fontSize: 7, letterSpacing: 0.5, fontWeight: '800', fontFamily: monoFontFamily },
  milestonePeriod: { color: colors.muted, fontSize: 6, letterSpacing: 0.1, fontFamily: monoFontFamily },
  milestonePeriodSelected: { color: colors.glow },
  milestoneName: { color: colors.text, fontFamily: monoFontFamily, fontSize: 12, marginTop: 2 },
  milestoneSelectedEdge: { position: 'absolute', width: 2, height: 24, right: 0, top: 8, backgroundColor: colors.glow },
  mobileTimeline: { position: 'relative', paddingVertical: 6 },
  mobileTimelineRail: { position: 'absolute', left: 17, top: 24, bottom: 24, width: 1, backgroundColor: colors.border },
  mobileTimelineItem: { minHeight: 104, marginBottom: 12, flexDirection: 'row', alignItems: 'center' },
  mobileAxisColumn: { width: 36, height: 104, alignItems: 'center', justifyContent: 'center' },
  mobileTimelineNode: { width: 12, height: 12, borderRadius: 6, borderWidth: 1, borderColor: colors.muted, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  mobileTimelineNodeSelected: { width: 18, height: 18, borderRadius: 9, borderColor: colors.text, backgroundColor: colors.purple, shadowColor: colors.glow, shadowOpacity: 0.7, shadowRadius: 8, elevation: 4 },
  mobileMilestoneCard: { position: 'relative', left: 0, width: 'auto', height: 104, flex: 1, flexDirection: 'row', alignItems: 'center' },
  mobileMilestoneImage: { width: 94, height: 100, opacity: 0.96 },
  mobileMilestoneCaption: { flex: 1, minHeight: 0, height: '100%', justifyContent: 'center', paddingHorizontal: 10, paddingTop: 8, paddingBottom: 8 },
  mobileMilestonePeriod: { fontSize: 7, textAlign: 'right', flexShrink: 1 },
  timelineConnector: { position: 'absolute', width: 1, left: CARD_WIDTH / 2, backgroundColor: colors.border },
  timelineConnectorSelected: { width: 2, backgroundColor: colors.purple, shadowColor: colors.glow, shadowOpacity: 0.8, shadowRadius: 8 },
  timelineNode: { position: 'absolute', left: CARD_WIDTH / 2 - 7, top: RAIL_Y - 7, width: 14, height: 14, borderRadius: 7, borderWidth: 1, borderColor: colors.muted, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  timelineNodeSelected: { width: 18, height: 18, borderRadius: 9, left: CARD_WIDTH / 2 - 9, top: RAIL_Y - 9, backgroundColor: colors.purple, borderColor: colors.text, shadowColor: colors.glow, shadowOpacity: 0.65, shadowRadius: 8, elevation: 4 },
  timelineNodeCore: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.text },
  yearPlate: { position: 'absolute', top: RAIL_Y - 26, left: 33, minWidth: 112, paddingHorizontal: 7, alignItems: 'center', backgroundColor: colors.surface },
  yearText: { color: colors.text, fontFamily: monoFontFamily, fontSize: 13 },
  yearTextSelected: { color: colors.glow },
  selectionDetail: { marginHorizontal: 36, marginTop: 26, paddingTop: 16, paddingBottom: 18, borderTopWidth: 1, borderTopColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: 19 },
  selectionDetailWide: { flexDirection: 'row' },
  selectionDetailStacked: { flexDirection: 'column', alignItems: 'stretch', gap: 12 },
  selectionNumberBlock: { width: 48, alignItems: 'center' },
  selectionNumber: { color: colors.text, fontFamily: monoFontFamily, fontSize: 23 },
  selectionNumberRule: { width: 1, height: 23, backgroundColor: colors.purple, marginVertical: 4 },
  selectionNumberTotal: { color: colors.muted, fontSize: 8, letterSpacing: 0.8, fontFamily: monoFontFamily },
  selectionCopy: { flex: 1, minWidth: 0 },
  selectionCopyStacked: { flex: 0, width: '100%' },
  selectionPeriod: { fontSize: 8, letterSpacing: 1, fontWeight: '800', marginBottom: 5, fontFamily: monoFontFamily },
  selectionTitle: { color: colors.text, fontFamily: monoFontFamily, fontSize: 19, lineHeight: 26 },
  selectionTagline: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  selectionActions: { width: 210, gap: 10 },
  selectionActionsStacked: { width: '100%' },
  exploreAction: { height: 43, borderBottomWidth: 1, borderBottomColor: colors.activeBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 3 },
  exploreActionText: { color: colors.text, fontSize: 8, letterSpacing: 0.8, fontWeight: '800', fontFamily: monoFontFamily },
  exploreActionArrow: { color: colors.purple, fontSize: 20 },
  beginAction: { minHeight: 42, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12 },
  beginActionText: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 0.6, fontFamily: monoFontFamily },
  beginActionArrow: { color: colors.purple, fontSize: 17 },
  actionPressed: { opacity: 0.65 },
  footer: { marginHorizontal: 36, marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  footerLeft: { color: colors.muted, fontSize: 6, letterSpacing: 0.5, fontFamily: monoFontFamily },
  footerRule: { flex: 1, height: 1, backgroundColor: colors.border },
  footerRight: { color: colors.muted, fontSize: 6, letterSpacing: 0.5, fontFamily: monoFontFamily },
});
