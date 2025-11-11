import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [titulo, setTitulo] = useState('');
  const [costo, setCosto] = useState('');
  const [gastos, setGastos] = useState([]);

  const agregarGasto = () => {
    if (titulo.trim() === '' || costo.trim() === '') {
      alert('Por favor completa todos los campos');
      return;
    }

    const costoNumero = parseFloat(costo);
    if (isNaN(costoNumero) || costoNumero <= 0) {
      alert('Por favor ingresa un costo válido');
      return;
    }

    const nuevoGasto = {
      id: Date.now().toString(),
      titulo: titulo.trim(),
      costo: costoNumero,
      pagado: false,
    };

    setGastos([...gastos, nuevoGasto]);
    setTitulo('');
    setCosto('');
  };

  const marcarComoPagado = (id) => {
    setGastos(gastos.map(gasto => 
      gasto.id === id ? { ...gasto, pagado: true } : gasto
    ));
  };

  const calcularTotal = () => {
    return gastos
      .filter(gasto => !gasto.pagado)
      .reduce((total, gasto) => total + gasto.costo, 0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.header}>
          <Text style={styles.titulo}>App De Control de Gastos</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Título del Gasto</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. Café de Starbucks"
            value={titulo}
            onChangeText={setTitulo}
          />

          <Text style={styles.label}>Costo</Text>
          <TextInput
            style={styles.input}
            placeholder="0.00"
            value={costo}
            onChangeText={setCosto}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.botonAgregar} onPress={agregarGasto}>
            <Text style={styles.botonTexto}>Agregar Gasto</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.listaContainer}>
          <Text style={styles.subtitulo}>Lista de Gastos</Text>
          
          {gastos.length === 0 ? (
            <Text style={styles.sinGastos}>No hay gastos registrados</Text>
          ) : (
            gastos.map(gasto => (
              <View 
                key={gasto.id} 
                style={[
                  styles.gastoItem,
                  gasto.pagado && styles.gastoItemPagado
                ]}
              >
                <View style={styles.gastoInfo}>
                  <Text style={[
                    styles.gastoTitulo,
                    gasto.pagado && styles.textoPagado
                  ]}>
                    {gasto.titulo}
                  </Text>
                  <Text style={[
                    styles.gastoCosto,
                    gasto.pagado && styles.textoPagado
                  ]}>
                    ${gasto.costo.toFixed(2)}
                  </Text>
                </View>
                
                {!gasto.pagado ? (
                  <TouchableOpacity
                    style={styles.botonPagar}
                    onPress={() => marcarComoPagado(gasto.id)}
                  >
                    <Text style={styles.botonPagarTexto}>Marcar como Pagado</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.pagadoBadge}>
                    <Text style={styles.pagadoTexto}>✓ Pagado</Text>
                  </View>
                )}
              </View>
            ))
          )}
        </ScrollView>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Pendiente:</Text>
          <Text style={styles.totalMonto}>${calcularTotal().toFixed(2)}</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#6200ee',
    padding: 20,
    paddingTop: 30,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  inputContainer: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 15,
    marginTop: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  botonAgregar: {
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  botonTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listaContainer: {
    flex: 1,
    paddingHorizontal: 15,
    marginTop: 15,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  sinGastos: {
    textAlign: 'center',
    color: '#999',
    fontSize: 16,
    marginTop: 20,
  },
  gastoItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  gastoItemPagado: {
    backgroundColor: '#e8f5e9',
    opacity: 0.7,
  },
  gastoInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  gastoTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  gastoCosto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  textoPagado: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  botonPagar: {
    backgroundColor: '#4caf50',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
  },
  botonPagarTexto: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  pagadoBadge: {
    backgroundColor: '#4caf50',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  pagadoTexto: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  totalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    marginHorizontal: 15,
    marginBottom: 15,
    marginTop: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalMonto: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
  },
});
