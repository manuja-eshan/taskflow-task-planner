import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { addTask } from './api/apiService';
import { DARK_COLORS, LIGHT_COLORS, styles } from './style';

export default function AddTask() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const activeColors = isDark ? DARK_COLORS : LIGHT_COLORS;


  useEffect(() => {
    const getTheme = async () => {
      const json = await AsyncStorage.getItem("theme");
      if (json != null) {
        const data = JSON.parse(json);
        setIsDark(data.theme);
      }
    }
    getTheme();
  }, []);

  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Design");

  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [mode, setMode] = useState("date");


  const onChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);

    if (event.type === "set" && Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (event.type === "dismissed") {
      setShowPicker(false);
    }
  };

  const showMode = (currentMode: any) => {
    setShowPicker(true);
    setMode(currentMode);
  };

  const handleCreateTask = async () => {

    const isSuccess = await addTask(title, notes, date);
    if (isSuccess) {
      router.replace("/home");
    }
  }


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: activeColors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >

        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.backBtn, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
          >
            <Ionicons name="chevron-back" size={24} color={activeColors.textTitle} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: activeColors.textTitle }]}>New Task</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>

          <Text style={[styles.label, { color: activeColors.textTitle }]}>Task Title</Text>
          <TextInput
            style={[styles.input, {
              backgroundColor: activeColors.inputBg,
              borderColor: activeColors.border,
              color: activeColors.textTitle
            }]}
            placeholder="E.g., Design App Interface"
            placeholderTextColor={activeColors.placeholder}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={[styles.label, { color: activeColors.textTitle }]}>Date & Time</Text>
          <View style={styles.row}>

            <TouchableOpacity style={[styles.dateInput, { backgroundColor: activeColors.card, borderColor: activeColors.border }]}
              onPress={() => showMode('date')}>
              <Ionicons name="calendar-outline" size={20} color={activeColors.textSub} />
              <Text style={[styles.dateText, { color: activeColors.textTitle }]}>{date.toLocaleDateString()}</Text>
            </TouchableOpacity>

          </View>

          {showPicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode={mode}
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}

          <Text style={[styles.label, { color: activeColors.textTitle }]}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea, {
              backgroundColor: activeColors.inputBg,
              borderColor: activeColors.border,
              color: activeColors.textTitle
            }]}
            placeholder="Add details about the task..."
            placeholderTextColor={activeColors.placeholder}
            value={notes}
            onChangeText={setNotes}
            multiline={true}
            textAlignVertical="top"
          />

        </ScrollView>

        <View style={[styles.footer, { backgroundColor: activeColors.background }]}>
          <TouchableOpacity style={styles.createBtn} activeOpacity={0.8} onPress={handleCreateTask}>
            <Text style={styles.createBtnText}>Create Task</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}