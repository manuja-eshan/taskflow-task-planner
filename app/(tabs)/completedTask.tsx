import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { loadCompletedTasks, updateTaskStatus } from "../api/apiService";
import { DARK_COLORS, LIGHT_COLORS, styles } from "../style";

type ItemType = {
    id: number;
    title: string;
    note: string;
    taskDate: string;
};


type ItemProps = {
    id: number;
    name: string;
    des: string;
    date: string;
    colors: typeof LIGHT_COLORS;
}


function Item({ id, name, des, date, colors }: ItemProps) {
    const [isComplete, setIsComplete] = useState(true);

    const handleCompleted = async () => {
        setIsComplete(!isComplete)
        await updateTaskStatus(id);

    }

    return (
        <TouchableOpacity
            style={[
                styles.card,
                { backgroundColor: colors.card }
            ]}
            onPress={() => handleCompleted()}
            activeOpacity={0.8}
        >
            <View style={styles.textContainer}>
                <Text
                    style={[styles.taskTitle, { color: colors.textTitle }]}
                    numberOfLines={1}
                >
                    {name}
                </Text>
                <Text style={[styles.dateText, { color: colors.textTitle }]}>{des}</Text>
                <Text style={[styles.dateText, { color: colors.textSub }]}>{date}</Text>
            </View>

            <View style={styles.iconContainer}>
                <Ionicons
                    name={isComplete ? "checkmark-circle" : "ellipse-outline"}
                    size={28}
                    color={isComplete ? colors.success : colors.textSub}
                />
            </View>
        </TouchableOpacity>
    );
}

export default function CompletedTask() {

    const router = useRouter();
    const [isDark, setIsDark] = useState(false);

    const [tasks, setTasks] = useState([]);

    const activeColors = isDark ? DARK_COLORS : LIGHT_COLORS;

    useFocusEffect(
        useCallback(() => {
            const getTheme = async () => {
                const json = await AsyncStorage.getItem("theme");
                if (json != null) {
                    const data = JSON.parse(json);
                    setIsDark(data.theme);

                }
            }
            getTheme();

            const getTask = async () => {
                const data: any = await loadCompletedTasks();
                setTasks(data);
            }

            getTask();

        }, [])
    );


    function renderItem({ item }: { item: ItemType }) {
        return <Item id={item.id} name={item.title} des={item.note} date={item.taskDate} colors={activeColors} />;
    }

    function keyExtractor(item: any) {
        return (item.id);
    }

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: activeColors.background }]}>

            <StatusBar
                barStyle={isDark ? "light-content" : "dark-content"}
                backgroundColor={activeColors.background}
            />

            <View style={styles.header}>
                <View>
                    <Text style={[styles.headerTitle, { color: activeColors.textTitle }]}>My Completed Tasks</Text>
                </View>

                <View style={{ flexDirection: 'row', gap: 10 }}>

                    <TouchableOpacity style={styles.addButton} onPress={() => router.push("/addTask")}>
                        <Ionicons name="add" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={tasks}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}
