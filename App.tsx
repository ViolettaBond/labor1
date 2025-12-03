import React, { useState } from 'react';
import { SafeAreaView,View,Text,TextInput,Button,StyleSheet,} from 'react-native';

const App = () => {
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const solveEquation = () => {
    if (!a || !b) {
      setResult('Введите значения a и b'); 
      return;
    }

    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (numA === 0) {
      setResult('Коэффициент a не может быть нулём');
      return;
    }
    const x = (numA * (12 - numB)) / 2;
    setResult(`Корень уравнения: x = ${x}`);
  };

  return (
      <SafeAreaView style={styles.container}>
        <View style={styles.sContent}>
          <Text style={styles.title}>
            Решение уравнения (2x / a) + b - 12 = 0
          </Text>
          <Text style={styles.subtitle}>
            При разных значениях параметров a и b
          </Text>

          <View style={styles.inputGroup}>
            <Text>Параметр a:</Text>
            <TextInput
                style={styles.input}
                placeholder="Введите a"
                keyboardType="numeric"
                value={a}
                onChangeText={setA}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text>Параметр b:</Text>
            <TextInput
                style={styles.input}
                placeholder="Введите b"
                keyboardType="numeric"
                value={b}
                onChangeText={setB}
            />
          </View>

          <Button title="Найти корень" onPress={solveEquation} />

          {result ? <Text style={styles.result}>{result}</Text> : null}
        </View>
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  sContent: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    color: '#555',
  },
  inputGroup: {
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginTop: 5,
    backgroundColor: '#fff',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
  },
});

export default App;