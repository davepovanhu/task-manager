import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import TaskItem from '../src/components/TaskItem';
import { Timestamp } from 'firebase/firestore';

const mockTask = {
  id: '1',
  title: 'Test Task',
  description: 'Desc',
  priority: 'High',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  userId: 'user1',
};

test('renders task item correctly', () => {
  const onEdit = jest.fn();
  const { getByText } = render(<TaskItem task={mockTask} onEdit={onEdit} />);

  expect(getByText('Test Task')).toBeTruthy();
  expect(getByText('High')).toBeTruthy();
});

test('calls onEdit when edit button pressed', () => {
  const onEdit = jest.fn();
  const { getByText } = render(<TaskItem task={mockTask} onEdit={onEdit} />);
  fireEvent.press(getByText('Edit'));
  expect(onEdit).toHaveBeenCalled();
});