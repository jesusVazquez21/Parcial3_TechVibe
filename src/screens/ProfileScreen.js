import {View, Text, Image, StyleSheet} from "react-native";

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.profileCard}>
                <Image 
                    source={require("../../assets/logoNova.png")}
                    style={styles.image} 
                />
                
                <Text style={styles.name}>Usuario Nova</Text>
                <Text style={styles.email}>usuario@novatech.com</Text>

                <View style={styles.badge}>
                    <Text style={styles.badgeText}>Miembro Premium</Text>
                </View>
            </View>

        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#E3F2FD",
        justifyContent: "center", 
        alignItems: "center", 
        padding: 20,
    },
    profileCard: {
        backgroundColor: "#ffffff",
        width: "100%",
        padding: 30,
        borderRadius: 20,
        alignItems: "center",
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 60, 
        marginBottom: 20,
        resizeMode: "contain",
        borderWidth: 3,
        borderColor: "#1565C0", 
    },
    name: {
        fontSize: 26,
        fontWeight: "900",
        color: "#1565C0", 
    },
    email: {
        fontSize: 16,
        color: "#666",
        marginTop: 5,
    },
    badge: {
        marginTop: 20,
        backgroundColor: "#FBC02D", 
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 15,
    },
    badgeText: {
        color: "#333333",
        fontWeight: "bold",
        fontSize: 14,
    }
})