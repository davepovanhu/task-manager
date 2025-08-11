import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Button, Text, Chip, Portal, Modal, Provider } from 'react-native-paper';
import { collection, query, where, onSnapshot, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import { Task } from '../types';
import { useNavigation } from '@react-navigation/native'; // Fixed import
import { format } from 'date-fns';
import { RootStackParamList } from '../AppNavigator';
import { StackNavigationProp } from '@react-navigation/stack';

type TaskListNavigationProp = StackNavigationProp<RootStackParamList, 'TaskList'>;

export default function TaskListScreen() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [visible, setVisible] = useState(false);
  const [stats, setStats] = useState({ total: 0, highPriority: 0 });
  const navigation = useNavigation<TaskListNavigationProp>();

  useEffect(() => {
    if (user) {
      const q = query(collection(db, 'tasks'), where('userId', '==', user.uid));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
        setTasks(data);
        setStats({
          total: data.length,
          highPriority: data.filter(t => t.priority === 'High').length,
        });
      });
      return unsubscribe;
    }
  }, [user]);

  const addTask = () => setVisible(true);

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem task={item} onEdit={() => navigation.navigate('TaskEdit', { task: item })} />
  );

  return (
    <Provider>
      <View style={styles.container}>
        <Text variant="headlineMedium">Welcome, {user?.displayName}</Text>
        <View style={styles.stats}>
          <Chip icon="information">Total Tasks: {stats.total}</Chip>
          <Chip icon="alert" mode="outlined">High Priority: {stats.highPriority}</Chip>
        </View>
        <FlatList data={tasks} renderItem={renderItem} keyExtractor={item => item.id!} />
        <Button mode="contained" onPress={addTask}>Add Task</Button>
        <Button onPress={logout}>Logout</Button>
        <Portal>
          <Modal visible={visible} onDismiss={() => setVisible(false)} contentContainerStyle={styles.modal}>
            <TaskForm onClose={() => setVisible(false)} />
          </Modal>
        </Portal>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 16 },
  modal: { backgroundColor: 'white', padding: 20, margin: 20 },
});