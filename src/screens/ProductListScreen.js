import React from 'react';
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen({ navigation }) {
    const products = [
        {
            id: "1",
            name: "Audífonos Bluetooth",
            price: 499, 
            image: require("../../assets/headphones.png"), 
            description: "Audífonos inalámbricos con cancelación de ruido activa y hasta 20 horas de batería. Perfectos para aislarte y concentrarte en tu código."
        },
        {
            id: "2",
            name: "Teclado Mecánico",
            price: 899, 
            image: require("../../assets/teclado.jpg"), 
            description: "Teclado mecánico con switches rojos para una respuesta táctil precisa y retroiluminación RGB personalizable, y keycaps de tonos oscuros."
        },
        {
            id: "3",
            name: "Mouse Gamer",
            price: 350, 
            image: require("../../assets/mouse.png"),
            description: "Mouse ergonómico de alta precisión con botones programables, ideal para largas sesiones de juego o trabajo."
        },
        {
            id: "4",
            name: "SmartWatch",
            price: 1200, 
            image: require("../../assets/reloj.jpg"),
            description: "Reloj inteligente con monitor de ritmo cardíaco, seguimiento de sueño y notificaciones en tiempo real directo en tu muñeca."
        },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Catálogo NovaTech
            </Text>
            
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductCard
                        name={item.name}
                        price={item.price}
                        image={item.image}
                        onPress={() => navigation.navigate("ProductDetailScreen", { 
                            name: item.name,
                            price: item.price,
                            image: item.image,
                            description: item.description
                        })}
                    />
                )}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#E3F2FD", 
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: "900",
        color: "#1565C0", 
        marginBottom: 20,
        textAlign: "center",
    },
    listContainer: {
        paddingBottom: 30,
    }
});