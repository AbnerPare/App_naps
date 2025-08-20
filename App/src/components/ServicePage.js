import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';

export default function ServicePage({ title, description, imageUrl, onViewQueue, onBookAppointment }) {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.card}>
                <Text style={styles.title}>{title}</Text>
                {/* Image en ligne illustrative */}
                <Image source={imageUrl} style={styles.image} resizeMode="cover" />
                {/* Texte */}
                <View style={styles.textContainer}>
                    <Text style={styles.description}>{description}</Text>

                    {/* Boutons avec icônes/images */}
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.button} onPress={onViewQueue} activeOpacity={0.7}>
                            <Image
                                source={{ uri: 'https://img.icons8.com/ios-filled/50/ffffff/queue.png' }}
                                style={styles.buttonIcon}
                            />
                            <Text style={styles.buttonText}>Voir fil d'attente</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={onBookAppointment} activeOpacity={0.7}>
                            <Image
                                source={{ uri: 'https://img.icons8.com/ios-filled/50/ffffff/appointment-reminders.png' }}
                                style={styles.buttonIcon}
                            />
                            <Text style={styles.buttonText}>Prendre rendez-vous</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
    },
    contentContainer: {
        padding: 20,
        justifyContent: 'center',
    },
    card: {
        marginTop: 120,
        backgroundColor: '#fff',
        borderRadius: 15,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
        marginBottom: 20,
    },
    image: {
        width: '100%',
        height: 200,
    },
    textContainer: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginBottom: 10,
        textAlign: 'center',
        color: '#0740dfff',
        padding:10,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 20,
        textAlign: 'center',
        color: '#4B5563',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    button: {
        flexDirection: 'row',
        backgroundColor: '#1E3A8A',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 12,
        minWidth: '45%',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    secondaryButton: {
        backgroundColor: '#10B981',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 12,
        marginLeft: 2,
    },
    buttonIcon: {
        width: 20,
        height: 20,
    },
});
