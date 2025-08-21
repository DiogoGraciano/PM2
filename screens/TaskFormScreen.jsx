import { Text, StyleSheet, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import TaskRegister from '../components/TaskRegister';

export default function TaskFormScreen() {
    const route = useRoute();
    const isEditing = route.params?.isEditing;
    
    return (
        <View style={styles.container}>
            <View style={styles.taskContainer}>
                <Text style={styles.title}>
                    {isEditing ? 'Editar Tarefa' : 'Nova Tarefa'}
                </Text>
                <TaskRegister />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    taskContainer: {
        paddingTop: 32,
        backgroundColor: "lightblue",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 16,
    },
})