import { StyleSheet } from "react-native";

export const COLORS = {
    primary: "#007AFF",
    secondary: "#F2F4F7",
    text: "#1A1A1A",
    placeholder: "#9CA3AF",
    white: "#FFFFFF",

    background: "#F3F4F6",
    card: "#FFFFFF",
    textDark: "#111827",
    textLight: "#6B7280",
    success: "#10B981",

    border: "#E5E7EB"
};


export const LIGHT_COLORS = {
    background: "#F3F4F6",
    card: "#FFFFFF",
    textTitle: "#111827",
    textSub: "#6B7280",
    icon: "#111827",
    border: "#E5E7EB",
    inputBg: "#FFFFFF",
    placeholder: "#9CA3AF",
    success: "#10B981",
};


export const DARK_COLORS = {
    background: "#111827",
    card: "#1F2937",
    textTitle: "#FFFFFF",
    textSub: "#9CA3AF",
    icon: "#FFFFFF",
    border: "#374151",
    inputBg: "#1F2937",
    placeholder: "#6B7280",
    success: "#10B981",
};




export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        paddingHorizontal: 25,
        paddingBottom: 20,
    },
    headerContainer: {
        alignItems: "center",
        marginBottom: 40,
    },
    img: {
        width: 120,
        height: 120,
        resizeMode: "contain",
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: COLORS.text,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.placeholder,
    },
    formContainer: {
        width: "100%",
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: COLORS.text,
        marginTop:15,
        marginBottom: 8,
        marginLeft: 4,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.secondary,
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "transparent",
    },
    icon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.text,
        borderRadius:5,
        borderBottomWidth:1
    },

    optionsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 30,
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    checkboxText: {
        marginLeft: 8,
        fontSize: 14,
        color: COLORS.text,
    },
    forgotBtnText: {
        color: COLORS.primary,
        fontWeight: "600",
        fontSize: 14,
    },

    loginBtn: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    loginBtnText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: "bold",
    },

    // --- Header Styles ---
    header: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "bold",
        color: COLORS.textDark,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: 4,
    },
    addButton: {
        backgroundColor: COLORS.primary,
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },

    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },

    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        padding: 16,
        marginBottom: 12,
        borderRadius: 16,
        // Shadows
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
        borderColor: "transparent",
    },

    textContainer: {
        flex: 1,
        marginRight: 10,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: COLORS.textDark,
        marginBottom: 4,
    },
    dateText: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    iconContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.card,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    content: {
        padding: 20,
    },
    input: {
        backgroundColor: COLORS.card,
        borderRadius: 12,
        padding: 15,
        fontSize: 16,
        color: COLORS.textDark,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    textArea: {
        height: 120,
    },
    categoryScroll: {
        flexDirection: "row",
        marginBottom: 10,
    },
    categoryChip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginRight: 10,
    },
    categoryChipSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    categoryText: {
        color: COLORS.textLight,
        fontWeight: "600",
    },
    categoryTextSelected: {
        color: "#FFFFFF",
    },
    row: {
        flexDirection: "row",
        gap: 15,
    },
    dateInput: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.card,
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        gap: 10,
    },
    footer: {
        padding: 20,
        backgroundColor: COLORS.background,
    },
    createBtn: {
        backgroundColor: COLORS.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: "center",
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    createBtnText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
        elevation: 2,
    },
});