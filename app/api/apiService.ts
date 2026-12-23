
import { Alert } from "react-native";


export const addTask = async (title: string, note: string, date: any) => {

    const task = {
        title: title,
        note: note,
        taskDate: date
    };

    try {
        const response = await fetch("http://192.168.53.163:8080/todolist/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });
        if (response.ok) {
            // success
            const data = await response.json();

            if (data.status) {
                Alert.alert("Success:", data.message);
                return true;
            } else {
                Alert.alert("Failed", data.message)
                return false
            }

        } else {
            console.log("Failed:", response.status);
            return false;
        }
    } catch (error) {
        console.log("Error: " + error);

    }
};

export const login = async (username: string, password: string) => {

    const userLoginObj = {
        username: username,
        password: password
    }

    try {
        const response = await fetch("http://192.168.53.163:8080/todolist/api/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(userLoginObj)
        });
        if (response.ok) {
            // success
            const data = await response.json();

            if (data.status) {
                Alert.alert("Success:", data.message);
                return true;
            } else {
                Alert.alert("Failed", data.message)
                return false
            }

        } else {
            console.log("Failed:", response.status);
            return false;
        }
    } catch (error) {
        console.log("Error: " + error);

    }
};

export const loadOngoingTasks = async () => {
    try {

        const response = await fetch("http://192.168.53.163:8080/todolist/api/tasks/ongoing-tasks");

        if (response.ok) {

            const data = await response.json();

            if (data.status) {
                return data.taskItems;

            } else {
                Alert.alert("Failed", data.message)
            }
        } else {
            console.log("Failed:", response.status);
        }
    } catch (error) {
        console.log("Error: " + error);

    }
};

export const loadCompletedTasks = async () => {
    try {

        const response = await fetch("http://192.168.53.163:8080/todolist/api/tasks/completed-tasks");

        if (response.ok) {

            const data = await response.json();

            if (data.status) {

                return data.taskItems;

            } else {
                Alert.alert("Failed", data.message)
            }
        } else {
            console.log("Failed:", response.status);
        }
    } catch (error) {
        console.log("Error: " + error);

    }
};

export const updateTaskStatus = async (id: number) => {
    const task = {
        id: id
    };

    try {
        const response = await fetch("http://192.168.53.163:8080/todolist/api/tasks/update-task", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });
        if (response.ok) {
            // success
            const data = await response.json();

            if (data.status) {
                Alert.alert("Success:", data.message);
                return true;
            } else {
                Alert.alert("Failed", data.message)
                return false
            }

        } else {
            console.log("Failed:", response.status);
            return false;
        }
    } catch (error) {
        console.log("Error: " + error);
    }
};
