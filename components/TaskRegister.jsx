import { useState, useEffect } from "react";
import { View, StyleSheet, TextInput } from "react-native";
import { Button as PButton } from "react-native-paper";
import { useTaskContext } from "../contexts/TaskContext";
import { globalStyles } from "../styles/globalStyles";
import { useNavigation, useRoute } from "@react-navigation/native";
import taskService from "../services/taskService";

export default function TaskRegister() {
  const [taskName, setTaskName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [taskId, setTaskId] = useState(null);
  const tasksContext = useTaskContext();
  const navigation = useNavigation();
  const route = useRoute();

  const loadTaskForEditing = async (id) => {
    try {
      const tasks = await taskService.getTasks();
      const task = tasks.find(t => t.id === id);
      if (task) {
        setTaskName(task.name);
        setTaskDescription(task.description);
      }
    } catch (error) {
      console.error('Erro ao carregar tarefa para edição:', error);
    }
  };

  useEffect(() => {
    if (route.params?.isEditing && route.params?.taskId) {
      setIsEditing(true);
      setTaskId(route.params.taskId);
      loadTaskForEditing(route.params.taskId);
    }
  }, [route.params]);

  const onChangeNameHandler = (name) => {
    setTaskName(name);
  };

  const onChangeDescriptionHandler = (description) => {
    setTaskDescription(description);
  };

  const onPressHandler = async () => {
    if (isEditing && taskId) {
      // Atualizar tarefa existente
      const tasks = await taskService.getTasks();
      const existingTask = tasks.find(t => t.id === taskId);
      if (existingTask) {
        const updatedTask = {
          ...existingTask,
          name: taskName,
          description: taskDescription,
        };
        await tasksContext.updateTask(updatedTask);
      }
    } else {
      // Adicionar nova tarefa
      await tasksContext.addTask({
        name: taskName,
        description: taskDescription,
        done: false,
      });
    }
    
    setTaskName("");
    setTaskDescription("");
    setIsEditing(false);
    setTaskId(null);
    navigation.navigate('TaskList');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.taskInput}
          value={taskName}
          onChangeText={onChangeNameHandler}
          placeholder="Digite o nome da tarefa"
        />
        <TextInput
          style={styles.taskInput}
          value={taskDescription}
          onChangeText={onChangeDescriptionHandler}
          placeholder="Digite a descrição da tarefa"
          multiline
          numberOfLines={3}
        />
      </View>
      <View style={globalStyles.taskItemButtons}>
        <PButton icon={isEditing ? "content-save" : "plus"} mode="contained" onPress={onPressHandler}>
          {isEditing ? "Salvar" : "Adicionar"}
        </PButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  inputContainer: {
    marginBottom: 16,
    gap: 12,
  },
  taskInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
  },
});