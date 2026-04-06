import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function ProductCard({ name, price, image, onPress, navigation }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            
            <Image 
                source={image}
                style={styles.image}
            />

            <View style={styles.infoContainer}>
                <View style={styles.textContainer}>
                    <Text style={styles.productName}>{name}</Text>
                    <Text style={styles.productPrice}>${price}</Text>
                </View>
                
                <View style={styles.actionButton}>
                    <Text style={styles.actionText}>Ver</Text>
                </View>
            </View>

        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 15, 
        overflow: "hidden",
        marginBottom: 20, 
        elevation: 5, 
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    image: {
        width: "100%",
        height: 180,
        resizeMode: "cover", 
    },
    infoContainer: {
        padding: 15,
        flexDirection: "row", 
        justifyContent: "space-between",
        alignItems: "center",
    },
    textContainer: {
        flex: 1, 
    },
    productName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#333333", 
    },
    productPrice: {
        fontSize: 18,
        fontWeight: "900",
        color: "#1565C0", 
        marginTop: 4,
    },
    actionButton: {
        backgroundColor: "#FBC02D", 
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    actionText: {
        color: "#333333",
        fontWeight: "bold",
        fontSize: 14,
    }
});