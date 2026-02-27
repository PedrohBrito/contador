import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => { setContador(contador + 1); };
  const decrementar = () => { setContador(contador - 1); };
  const reiniciar = () => { setContador(0); };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Digital</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoSecundario} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoPrincipal} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoReset} onPress={reiniciar}>
          <Text style={styles.textoBotao}>Reiniciar</Text>
        </TouchableOpacity>
      </View>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E1065', 
  },
 
    titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFD700', 
    marginBottom: 20,
  },
  numero: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#FACC15', 
    marginBottom: 40,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
  },
  botaoPrincipal: {
    backgroundColor: '#FACC15', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  botaoSecundario: {
    backgroundColor: '#7C3AED', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  botaoReset: {
    backgroundColor: '#9333EA', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  textoBotao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E1065', 
  }
});