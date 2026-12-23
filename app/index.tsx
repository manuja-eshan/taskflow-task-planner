import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { login } from './api/apiService';
import { logo } from './image';
import { COLORS, styles } from './style';


export default function Index() {

  const router = useRouter();
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const getUsername = async () => {
      const json = await AsyncStorage.getItem("user");
      if (json != null) {
        const userData = JSON.parse(json);
        setUsername(userData.username);

        setRememberMe(true);
      }
    }
    getUsername();
  }, []);

  async function handleLogin() {
    const user = { username: username }
    try {

      const isSuccess = await login(username, password);

      if (isSuccess) {

        if (rememberMe) {
          await AsyncStorage.setItem("user", JSON.stringify(user));
        } else {
          await AsyncStorage.removeItem("user");
        }

        router.replace("/home");
      }

    } catch (error) {
      console.error(error);
    }

  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, width: "100%" }}>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          <View style={styles.headerContainer}>
            <Image source={logo} style={styles.img} />
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Please sign in to continue</Text>
          </View>

          <View style={styles.formContainer}>

            <Text style={styles.label}>Username</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="person-outline" size={20} color={COLORS.placeholder} style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="Enter your username"
                placeholderTextColor={COLORS.placeholder}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
              />
            </View>

            <Text style={styles.label}>Password</Text>
            <View style={styles.inputWrapper}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.placeholder} style={styles.icon} />
              <TextInput
                style={styles.textInput}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.placeholder}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color={COLORS.placeholder}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.optionsRow}>

              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.6}
              >
                <Ionicons name={rememberMe ? "checkbox" : "square-outline"}
                  size={22}
                  color={rememberMe ? COLORS.primary : COLORS.placeholder}
                />
                <Text style={styles.checkboxText}>Remember Me</Text>
              </TouchableOpacity>
            </View>


            <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={0.8}>
              <Text style={styles.loginBtnText}>Login</Text>
            </TouchableOpacity>

          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

