import React from 'react';
import { View, Text } from 'react-native';
import { Button } from '../../components';

const Home = ({ navigation, route }) => {
    const { user } = route.params; // receiving user from login

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 18, marginBottom: 20 }}>
                Welcome {user.name}!
            </Text>

            <Button
                onPress={() => navigation.navigate('Profile', { user })}
                style={{ padding: 10, backgroundColor: 'blue', marginBottom: 20 }}
                testID="goToProfileBtn"
            >
                <Text style={{ color: '#fff' }}>Go to Profile</Text>
            </Button>

            {/* 👉 New Form Button */}
            <Button
                onPress={() => navigation.navigate('FormScreen')}
                style={{ padding: 10, backgroundColor: 'green' }}
                testID="goToFormBtn"
            >
                <Text style={{ color: '#fff' }}>Go to Form</Text>
            </Button>
        </View>
    );
};

export default Home;
