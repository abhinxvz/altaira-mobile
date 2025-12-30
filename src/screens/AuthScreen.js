import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function AuthScreen() {
  const navigation = useNavigation();
  const { signIn, signUp } = useAuth();
  
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (isRegister && password !== repeatPassword) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);

    if (isRegister) {
      const { error } = await signUp(email, password);
      if (error) {
        setError(error.message);
      } else {
        Alert.alert(
          'Verify Your Email',
          'We sent a verification link to your email. Please verify and then log in.',
          [{ text: 'OK', onPress: () => setIsRegister(false) }]
        );
      }
    } else {
      const { error } = await signIn(email, password);
      if (error) {
        setError(error.message);
      } else {
        navigation.goBack();
      }
    }

    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.logo}>ALTAIRA</Text>
          <Text style={styles.title}>Welcome, Friend!</Text>
          <Text style={styles.subtitle}>
            {isRegister ? 'Register' : 'Login'} to save your favorite products.
          </Text>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Your email here..."
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter password..."
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {isRegister && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Repeat Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Repeat your password..."
                  value={repeatPassword}
                  onChangeText={setRepeatPassword}
                  secureTextEntry
                />
              </View>
            )}

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity 
              style={[styles.submitButton, loading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              <Text style={styles.submitButtonText}>
                {loading ? 'Please wait...' : (isRegister ? 'Register' : 'Login')}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.toggleContainer}>
            <Text style={styles.toggleText}>
              {isRegister ? 'Already have an account?' : "Don't have an account?"}
            </Text>
            <TouchableOpacity 
              style={styles.toggleButton}
              onPress={() => setIsRegister(!isRegister)}
            >
              <Text style={styles.toggleButtonText}>
                {isRegister ? 'Login to your account' : 'Register here'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  keyboardView: { flex: 1 },
  backButton: { padding: 16 },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  logo: { 
    fontFamily: 'Ofform-Regular', 
    fontSize: 36, 
    letterSpacing: 2,
    marginBottom: 24,
    textAlign: 'center'
  },
  title: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 28, 
    marginBottom: 8 
  },
  subtitle: { 
    fontFamily: 'Auren-Regular',
    fontSize: 15, 
    color: 'rgba(0,0,0,0.5)', 
    marginBottom: 32 
  },
  form: { gap: 20 },
  inputGroup: { gap: 8 },
  label: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 14 
  },
  input: { 
    fontFamily: 'Auren-Regular',
    borderWidth: 1, 
    borderColor: 'rgba(0,0,0,0.15)', 
    borderRadius: 12, 
    paddingHorizontal: 16, 
    paddingVertical: 14, 
    fontSize: 15 
  },
  errorText: { 
    fontFamily: 'Auren-Regular',
    color: '#FF3B30', 
    fontSize: 14 
  },
  submitButton: { 
    backgroundColor: '#000', 
    paddingVertical: 16, 
    borderRadius: 50, 
    alignItems: 'center', 
    marginTop: 8 
  },
  submitButtonDisabled: { backgroundColor: '#999' },
  submitButtonText: { 
    fontFamily: 'Auren-SemiBold',
    color: '#fff', 
    fontSize: 16 
  },
  toggleContainer: { marginTop: 32, alignItems: 'center' },
  toggleText: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)' 
  },
  toggleButton: { 
    marginTop: 8, 
    paddingVertical: 12, 
    paddingHorizontal: 24, 
    borderWidth: 1, 
    borderColor: '#000', 
    borderRadius: 50 
  },
  toggleButtonText: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 14 
  },
});
