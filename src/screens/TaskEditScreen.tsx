import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextInput, Button, HelperText, Chip } from 'react-native-paper';
import { doc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Task } from '../types';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../AppNavigator';
import { StackNavigationProp } from '@react-navigation/stack';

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

type TaskEditNavigationProp = StackNavigationProp<RootStackParamList, 'TaskEdit'>;
type TaskEditRouteProp = RouteProp<RootStackParamList, 'TaskEdit'>;

export default function TaskEditScreen() {
  const navigation = useNavigation<TaskEditNavigationProp>();
  const route = useRoute<TaskEditRouteProp>();
  const { task } = route.params;
  const { control, handleSubmit, formState: { errors }, setValue } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: { title: task.title, description: task.description, priority: task.priority },
  });
  const [selectedPriority, setSelectedPriority] = React.useState(task.priority);

  useEffect(() => {
    setValue('title', task.title);
    setValue('description', task.description);
    setValue('priority', task.priority);
  }, [task, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      if (task.id) {
        await updateDoc(doc(db, 'tasks', task.id), {
          ...data,
          updatedAt: Timestamp.now(),
          completed: task.completed, // Preserve completed state
        });
        navigation.goBack();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={{ padding: 16 }}>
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
              setSelectedPriority(p as 'Low' | 'Medium' | 'High');
              setValue('priority', p as 'Low' | 'Medium' | 'High');
            }}
          >
            {p}
          </Chip>
        ))}
      </View>
      <Button mode="contained" onPress={handleSubmit(onSubmit)}>Update</Button>
    </View>
  );
}