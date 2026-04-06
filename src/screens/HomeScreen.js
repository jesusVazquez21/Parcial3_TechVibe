import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function HomeScreen({ navigation }) {
    return (
        <ScrollView 
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
        >
            <Image 
                source={require("../../assets/logoNova.png")}
                style={styles.logo} 
            />
            
            <Text style={styles.mainTitle}>NovaTech</Text>
            
            <Image
                source={require("../../assets/banner7.png")}
                style={styles.banner}
            />
            
            <Text style={styles.sectionTitle}>
                Productos Destacados
            </Text>
            
            <View style={styles.productsPreview}>
                <TouchableOpacity style={styles.productCard}>
                    <Text style={styles.productText}>Producto 1</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.productCard}>
                    <Text style={styles.productText}>Producto 2</Text>
                </TouchableOpacity>
            </View>

            <Image
                source={require("../../assets/banner7.png")}
                style={styles.banner}
            />
            
            <TouchableOpacity 
                style={styles.buttonContainer} 
                onPress={() => navigation.navigate("ProductList")}
            >
                <Text style={styles.buttonText}>Ver Catálogo</Text>
            </TouchableOpacity>

            <TouchableOpacity 
                style={styles.buttonContainer} 
                onPress={() => navigation.navigate("Carrito")}
            >
                <Text style={styles.buttonText}>Ir ar Carrito</Text>
            </TouchableOpacity>            
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#5432ff", 
    },
    scrollContent: {
        paddingBottom: 40,
    },
    logo: {
        width: 120, 
        height: 120,
        alignSelf: "center",
        marginTop: 40, 
        resizeMode: "contain"
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: "900",
        color: "#ffffff", 
        textAlign: "center",
        marginTop: 10,
    },
    banner: {
        width: "90%",
        height: 100,
        alignSelf: "center",
        borderRadius: 15,
        marginTop: 25,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold", 
        color: "#ffffff",
        marginLeft: 20,
        marginTop: 30, 
    },
    productsPreview: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
        paddingHorizontal: 10,
    },
    productCard: {
        width: 140, 
        height: 140,
        backgroundColor: "#81C784", 
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center", 
        elevation: 5, 
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    productText: {
        color: "#FFFFFF", 
        fontWeight: "bold",
        fontSize: 16,
    },
    buttonContainer: {
        backgroundColor: "#FBC02D",
        marginTop: 40,
        marginHorizontal: 40,
        paddingVertical: 15,
        borderRadius: 25, 
        alignItems: "center",
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonText: {
        color: "#333333", 
        fontSize: 18,
        fontWeight: "bold",
    }
});