import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const SubmittedDataScreen = ({ route }) => {
    const form = route.params?.form || {};

    return (
        <ScrollView style={{ flex: 1, padding: 20 }}>
            <Text style={{ fontSize: 24, marginBottom: 20 }}>Submitted Data</Text>

            {Object.entries(form).map(([key, value]) => (
                <View key={key} style={{ marginBottom: 15 }}>
                    <Text style={{ fontWeight: 'bold' }}>{key}</Text>
                    <Text>{String(value)}</Text>
                </View>
            ))}
        </ScrollView>
    );
};

export default SubmittedDataScreen;
