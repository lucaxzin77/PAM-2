import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        padding: 16,
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 16
    },
    poster: {
        width: 200,
        height: 300,
        marginBottom: 16,
        borderRadius: 8,
        boxShadow: "0 5px 10px #000"
    },
    synopsis: {
        fontSize: 16,
        marginBottom: 16,
        textAlign: 'center'
    },
});