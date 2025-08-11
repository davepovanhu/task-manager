import React from 'react';
import { View } from 'react-native';
import { TextInput, Button, HelperText, Chip } from 'react-native-paper';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Task } from '../types';

const schema = yup.object({
  title: yup.string().required(),
  description: yup.string().required(),
  priority: yup.string().oneOf(['Low', 'Medium', 'High']).required(),
});

interface FormData {
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
}

interface Props {
  onClose: () => void;
  task?: Task; // For edit mode, but implement in TaskEditScreen
}

export default function TaskForm({ onClose }: Props) {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: { priority: 'Medium' },
  });
  const { user } = useAuth();
  const [selectedPriority, setSelectedPriority] = React.useState('Medium');

  const onSubmit = async (data: FormData) => {
    try {
      await addDoc(collection(db, 'tasks'), {
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        userId: user?.uid,
        completed: false, // Default to false
      });
      onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View>
      <Controller
        control={control}
        name="title"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Title" value={value} onChangeText={onChange} error={!!errors.title} />
        )}
      />
      <HelperText type="error" visible={!!errors.title}>{errors.title?.message}</HelperText>
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, value } }) => (
          <TextInput label="Description" value={value} onChangeText={onChange} error={!!errors.description} />
        )}
      />
      <HelperText type="error" visible={!!errors.description}>{errors.description?.message}</HelperText>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 8 }}>
        {['Low', 'Medium', 'High'].map(p => (
          <Chip
            key={p}
            selected={selectedPriority === p}
            onPress={() => {
              setSelectedPriority(p);
              setValue('priority', p as 'Low' | 'Medium' | 'High');
            }}
          >
            {p}
          </Chip>
        ))}
      </View>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Save</Button>
    </View>
  );
}