import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";


export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarInactiveTintColor: "#9CA3AF",

                tabBarStyle: {
                    left: 20,
                    right: 20,
                    backgroundColor: "#3a3a3a",
                    height: 60,
                    borderTopWidth: 0,

                },
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        <View style={{ alignItems: "center", justifyContent: "center" }}>
                            <Ionicons
                                name={focused ? "home" : "home-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />

            <Tabs.Screen
                name="completedTask"
                options={{
                    tabBarIcon: ({ focused, color, size }) => (
                        <View style={{ alignItems: "center", justifyContent: "center" }}>
                            <Ionicons
                                name={focused ? "checkmark-circle" : "checkmark-circle-outline"}
                                size={24}
                                color={color}
                            />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}