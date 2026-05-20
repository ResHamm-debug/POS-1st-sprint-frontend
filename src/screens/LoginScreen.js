import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { colors, shadows } from '../theme/colors';
import { Feather } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [pin, setPin] = useState('');

  const handleLogin = () => {
    // Navigate to the main app area (OrderingScreen for instance)
    navigation.navigate('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Feather name="coffee" size={64} color={colors.accent} />
            <Text style={styles.title}>NEXUS POS</Text>
            <Text style={styles.subtitle}>Portal de Empleados</Text>
          </View>

          <View style={styles.inputContainer}>
            <Feather name="lock" size={20} color={colors.textSecondary} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Ingrese su PIN"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              keyboardType="number-pad"
              value={pin}
              onChangeText={setPin}
              maxLength={6}
            />
          </View>

          <TouchableOpacity 
            style={[styles.button, pin.length < 4 && styles.buttonDisabled]} 
            onPress={handleLogin}
            disabled={pin.length < 4}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Iniciar Sesión</Text>
            <Feather name="arrow-right" size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 64,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 2,
    marginTop: 16,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 8,
    fontWeight: '500',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    width: '100%',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 4,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: colors.accent,
    width: '100%',
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.neon,
  },
  buttonDisabled: {
    backgroundColor: colors.surfaceHighlight,
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
});
