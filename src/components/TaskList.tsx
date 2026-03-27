import React, { useMemo } from 'react';
import { FlatList, SectionList, StyleSheet, Text, View } from 'react-native';
import TaskItem from './TaskItem';
import { TaskItem as TaskItemType } from '../utils/handle-api';

interface TaskListProps {
  tasks: TaskItemType[];
  updateMode: (id: string, text: string) => void;
  deleteTask: (id: string) => void;
  useSectionList?: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, updateMode, deleteTask, useSectionList = true }) => {
  const sections = useMemo(() => {
    if (!useSectionList) return [];
    
    return [
      {
        title: 'A Fazer',
        data: tasks,
      },
    ];
  }, [tasks, useSectionList]);

  if (useSectionList) {
    return (
      <SectionList
        sections={sections}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TaskItem
            text={item.text}
            updateMode={() => updateMode(item._id, item.text)}
            deleteToDo={() => deleteTask(item._id)}
          />
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        style={styles.list}
      />
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <TaskItem
          text={item.text}
          updateMode={() => updateMode(item._id, item.text)}
          deleteToDo={() => deleteTask(item._id)}
        />
      )}
      contentContainerStyle={styles.listContent}
      style={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    marginTop: 16,
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  sectionHeader: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 16,
    borderRadius: 4,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default TaskList;
