import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, TextInput, Text, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

interface FormData {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const { login } = useAuth();
  const navigation = useNavigation();
  const [error, setError] = React.useState('');

  const onSubmit = async (data: FormData) => {
    try {
      await login(data.email, data.password);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge">Login</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Email" value={value} onChangeText={onChange} error={!!errors.email} />
        )}
      />
      <HelperText type="error" visible={!!errors.email}>{errors.email?.message}</HelperText>
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Password" value={value} onChangeText={onChange} secureTextEntry error={!!errors.password} />
        )}
      />
      <HelperText type="error" visible={!!errors.password}>{errors.password?.message}</HelperText>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Login</Button>
      {error && <Text style={styles.error}>{error}</Text>}
      <Button onPress={() => navigation.navigate('Signup' as never)}>Sign Up</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  error: { color: 'red', marginVertical: 8 },
});