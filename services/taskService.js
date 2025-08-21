import AsyncStorage from "@react-native-async-storage/async-storage";

const key = '@TASKS';

const getTasks = async () => {
    // return AsyncStorage
    //     .getItem(key)
    //     .then(tasks => {
    //         console.log('getTasks: ', tasks);
    //         return JSON.parse(tasks) || [];
    //     })
    //     .catch(error => {
    //         console.error(error);
    //         return [];
    //     })
    try {
        const tasks = await AsyncStorage.getItem(key);
        return JSON.parse(tasks) || [];
    } catch (error) {
        console.error(error);
        return [];
    }
}

const addTask = async (newTask) => {
    const currentTasks = await getTasks();
    try {
        const value = JSON.stringify([...currentTasks, newTask]);
        await AsyncStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

const updateTask = async (updatedTask) => {
    const currentTasks = await getTasks();
    try {
        const updatedTasks = currentTasks.map(task => 
            task.id === updatedTask.id ? updatedTask : task
        );
        const value = JSON.stringify(updatedTasks);
        await AsyncStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

const removeTask = async (taskToRemove) => {
    const currentTasks = await getTasks();
    try {
        const filteredTasks = currentTasks.filter(task => task.id !== taskToRemove.id);
        const value = JSON.stringify(filteredTasks);
        await AsyncStorage.setItem(key, value);
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

const finishTask = () => {

}

const clearTasks = async () => {
    try {
        await AsyncStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

export default {
    getTasks,
    addTask,
    updateTask,
    removeTask,
    finishTask,
    clearTasks
};