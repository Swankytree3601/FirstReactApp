import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [texto, setTexto] = useState('Presiona el botón :)');
  const [contador, setContador] = useState(0);

  const cambiarTexto = () => {
    setTexto('Hello World! ;)');
    setContador(contador + 1);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      
      <ThemedView style={styles.contenedorPrincipal}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">App del Botón</ThemedText>
          <HelloWave />
        </ThemedView>

        <ThemedView style={styles.seccionBoton}>
          <ThemedText type="subtitle" style={styles.textoVariable}>
            {texto}
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.boton}
            onPress={cambiarTexto}
          >
            <ThemedText type="defaultSemiBold" style={styles.textoBoton}>
              Pulsar para cambiar
            </ThemedText>
          </TouchableOpacity>
          
          <ThemedText style={styles.contador}>
            Contador: {contador}
          </ThemedText>
        </ThemedView>
      </ThemedView>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 30,
  },
  contenedorPrincipal: {
    padding: 20,
  },
  seccionBoton: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    gap: 20,
  },
  textoVariable: {
    fontSize: 18,
    textAlign: 'center',
    minHeight: 50,
  },
  boton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
  },
  textoBoton: {
    color: 'white',
  },
  contador: {
    fontSize: 14,
    color: '#666',
  },
});