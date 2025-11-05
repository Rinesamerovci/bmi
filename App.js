import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Animated, ScrollView } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [bgColor, setBgColor] = useState('#dcedc1');
  const [diff, setDiff] = useState(null);
  const [fadeAnim] = useState(new Animated.Value(0));

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (!h || !w) return alert('Please enter valid height and weight');

    const bmiValue = w / (h * h);
    const bmiFixed = bmiValue.toFixed(1);
    setBmi(bmiFixed);

    const idealWeight = 24.9 * (h * h);
    const diffValue = (w - idealWeight).toFixed(1);
    setDiff(diffValue);

    if (bmiValue < 18.5) {
      setCategory('Underweight 😕');
      setBgColor('#ffadad');
    } else if (bmiValue < 25) {
      setCategory('Normal weight 😃');
      setBgColor('#dcedc1');
    } else if (bmiValue < 30) {
      setCategory('Overweight 😐');
      setBgColor('#ffd6a5');
    } else {
      setCategory('Obese 😮');
      setBgColor('#ff9ff3');
    }

    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  };

  const getRecommendation = () => {
    if (!diff) return '';
    const num = parseFloat(diff);
    if (num > 0) return `You need to lose ${Math.abs(num)} kg`;
    if (num < 0) return `You need to gain ${Math.abs(num)} kg`;
    return 'You are at your ideal weight 👏';
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: bgColor }}>
      <View style={styles.container}>
        <Text style={styles.title}>BMI Calculator</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            value={height}
            onChangeText={setHeight}
            placeholder='Enter height'
            keyboardType='numeric'
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            placeholder='Enter weight'
            keyboardType='numeric'
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={calculateBMI}>
          <Text style={styles.buttonText}>Calculate BMI</Text>
        </TouchableOpacity>

        {bmi && (
          <Animated.View style={[styles.resultContainer, { opacity: fadeAnim }]}>
            <Text style={styles.resultText}>Your BMI: {bmi}</Text>
            <Text style={styles.categoryText}>{category}</Text>

            {/* Simple Table */}
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={[styles.cellHeader, { width: '50%' }]}>Category</Text>
                <Text style={[styles.cell, { width: '50%' }]}>{category}</Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.cellHeader, { width: '50%' }]}>Ideal Weight</Text>
                <Text style={[styles.cell, { width: '50%' }]}>
                  {(24.9 * Math.pow(parseFloat(height) / 100, 2)).toFixed(1)} kg
                </Text>
              </View>

              <View style={styles.tableRow}>
                <Text style={[styles.cellHeader, { width: '50%' }]}>Recommendation</Text>
                <Text style={[styles.cell, { width: '50%' }]}>{getRecommendation()}</Text>
              </View>
            </View>
          </Animated.View>
        )}

        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
  },
  button: {
    backgroundColor: '#4a7c59',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    backgroundColor: 'rgba(255,255,255,0.95)',
    width: '100%',
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryText: {
    fontSize: 18,
    marginTop: 10,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  table: {
    width: '100%',
    marginTop: 25,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#f5f5f5',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  cellHeader: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
    padding: 12,
    backgroundColor: '#e0e0e0',
  },
  cell: {
    fontSize: 16,
    color: '#333',
    padding: 12,
  },
});
