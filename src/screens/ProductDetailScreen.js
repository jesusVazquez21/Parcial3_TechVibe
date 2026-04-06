import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, navigation, cart, setCart   }) {
    const { name, price, image, description } = route.params;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.imageContainer}>
                <Image 
                    source={image} 
                    style={styles.image} 
                />
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.name}>{name}</Text>
                
                <Text style={styles.price}>${price}</Text>
                
                <Text style={styles.sectionTitle}>Acerca de este artículo</Text>
                <Text style={styles.description}>
                    {description}
                </Text>

                <TouchableOpacity style={styles.buttonBuy} onPress={() => {
                    const newProduct = {name, price, image};
                    setCart([...cart, newProduct]);
                    alert("Producto agregado al carrito");
                }}>
                    <Text style={styles.buttonText}>Añadir al carrito</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#E3F2FD",
    },
    imageContainer: {
        backgroundColor: "#ffffff",
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginBottom: 10,
    },
    image: {
        width: "100%",
        height: 300,
        resizeMode: "contain", 
        marginTop: 20,
        marginBottom: 20,
    },
    infoContainer: {
        padding: 25,
    },
    name: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#333333",
    },
    price: {
        fontSize: 26,
        color: "#1565C0", 
        marginTop: 10,
        fontWeight: "900",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333333",
        marginTop: 25,
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        color: "#555",
        lineHeight: 24,
        textAlign: "justify",
    },
    buttonBuy: {
        backgroundColor: "#FBC02D", 
        marginTop: 40,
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