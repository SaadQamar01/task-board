import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { loginUser, clearError } from '../../store/slices/authSlice';
import { LoginCredentials } from '../../types';
import { Text } from '../common';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('admin@taskboard.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const { error } = useSelector((state: RootState) => state.auth);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    dispatch(clearError());

    try {
      const credentials: LoginCredentials = { email: email.trim(), password };
      await dispatch(loginUser(credentials)).unwrap();
    } catch (error) {
      Alert.alert('Login Failed', error as string);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="h2" style={styles.title}>Welcome to Task Board</Text>
          <Text variant="body2" style={styles.subtitle}>
            Sign in to manage your tasks
          </Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
            error={!!error}
          />

          <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={!showPassword}
            style={styles.input}
            error={!!error}
            right={
              <TextInput.Icon
                icon={showPassword ? "eye-off" : "eye"}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />

          {error && (
            <Text variant="error" style={styles.errorText}>
              {error}
            </Text>
          )}

          <Button
            mode="contained"
            onPress={handleLogin}
            loading={isLoading}
            disabled={isLoading}
            style={styles.button}
          >
            Sign In
          </Button>

          <Text variant="caption" style={styles.credentials}>
            Demo credentials: admin@taskboard.com / password123
          </Text>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    borderRadius: 8,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.8,
    fontSize: 16,
    lineHeight: 22,
  },
  input: {
    marginBottom: 20,
  },
  button: {
    marginTop: 12,
    marginBottom: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  errorText: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 14,
    fontWeight: '500',
  },
  credentials: {
    textAlign: 'center',
    fontSize: 13,
    opacity: 0.7,
    fontStyle: 'italic',
    lineHeight: 18,
  },
});

export default LoginForm;
