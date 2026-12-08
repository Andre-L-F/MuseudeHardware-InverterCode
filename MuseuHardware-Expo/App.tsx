import { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { InicioScreen } from './src/screens/InicioScreen';
import { SelecaoEraScreen } from './src/screens/SelecaoEraScreen';
import { ExposicaoScreen } from './src/screens/ExposicaoScreen';
import { eras } from './src/data/eras';
import { registrarAcessoEra } from './src/services/interacoes';
import { colors } from './src/theme/colors';

type AppScreen = 'inicio' | 'selecao' | 'exposicao';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('inicio');
  const [selectedEraIndex, setSelectedEraIndex] = useState(0);

  const registrarVisita = (index: number) => {
    const era = eras[index];
    if (!era) return;

    setSelectedEraIndex(index);
    void registrarAcessoEra(era).catch((error: unknown) => {
      console.warn('Não foi possível registrar a visita da era no backend.', error);
    });
  };

  const openEra = (index: number) => {
    registrarVisita(index);
    setScreen('exposicao');
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        {screen === 'inicio' ? (
          <InicioScreen onStart={() => setScreen('selecao')} />
        ) : null}

        {screen === 'selecao' ? (
          <SelecaoEraScreen
            onBack={() => setScreen('inicio')}
            onOpenEra={openEra}
            onStartFromBeginning={() => openEra(0)}
          />
        ) : null}

        {screen === 'exposicao' ? (
          <ExposicaoScreen
            eraIndex={selectedEraIndex}
            onBackToTimeline={() => setScreen('selecao')}
            onSelectEra={registrarVisita}
            onExit={() => setScreen('inicio')}
          />
        ) : null}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.void,
  },
});
