import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, TextInput, Text, HelperText } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

const schema = yup.object({
  name: yup.string().min(2).required('Name is required'),
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

interface FormData {
  name: string;
  email: string;
  password: string;
}

export default function SignupScreen() {
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
  });
  const { signup } = useAuth();
  const navigation = useNavigation();
  const [error, setError] = React.useState('');

  const onSubmit = async (data: FormData) => {
    try {
      await signup(data.email, data.password, data.name);  // Pass name to signup
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineLarge">Sign Up</Text>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Name" value={value} onChangeText={onChange} error={!!errors.name} />
        )}
      />
      <HelperText type="error" visible={!!errors.name}>{errors.name?.message}</HelperText>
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
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Sign Up</Button>
      {error && <Text style={styles.error}>{error}</Text>}
      <Button onPress={() => navigation.navigate('Login' as never)}>Back to Login</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  error: { color: 'red', marginVertical: 8 },
});