import React from 'react';
import { Card, Title, Paragraph, Chip, Button } from 'react-native-paper';
import { doc, deleteDoc, updateDoc, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Task } from '../types';
import { format } from 'date-fns';
import Animated, { FadeIn } from 'react-native-reanimated';

interface Props {
  task: Task;
  onEdit: () => void;
}

export default function TaskItem({ task, onEdit }: Props) {
  const deleteTask = async () => {
    if (task.id) {
      try {
        await deleteDoc(doc(db, 'tasks', task.id));
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const toggleComplete = async () => {
    if (task.id) {
      try {
        await updateDoc(doc(db, 'tasks', task.id), {
          updatedAt: Timestamp.now(),
          // Add a 'completed' field for tracking (optional, toggle true/false)
          completed: !task.completed, // Assuming you add this field; initialize as false in TaskForm
        });
      } catch (err) {
        console.error('Toggle complete error:', err);
      }
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'red';
      case 'Medium': return 'orange';
      default: return 'green';
    }
  };

  return (
    <Animated.View entering={FadeIn.duration(500)}>
      <Card style={{ marginVertical: 8 }}>
        <Card.Content>
          <Title>{task.title}</Title>
          <Paragraph>{task.description}</Paragraph>
          <Chip style={{ backgroundColor: getPriorityColor(task.priority) }}>{task.priority}</Chip>
          <Paragraph>Created: {format(task.createdAt.toDate(), 'PPP')}</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button onPress={onEdit}>Edit</Button>
          <Button onPress={deleteTask}>Delete</Button>
          <Button onPress={toggleComplete}>Complete</Button>
        </Card.Actions>
      </Card>
    </Animated.View>
  );
}