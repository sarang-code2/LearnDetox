import React, {useState} from 'react';
import {View, Text, Pressable} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {styles} from '../Login/LoginStyles';
import {Controller, useForm} from 'react-hook-form';
import {Button, Input} from '../../components';

const STORAGE_KEY = 'registered_users';

const Register = ({navigation}) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm({
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const [registerError, setRegisterError] = useState('');

  const onSubmit = async formData => {
    setRegisterError('');

    if (
      !formData.email ||
      !formData.password ||
      !formData.first_name ||
      !formData.last_name
    ) {
      setRegisterError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);

    try {
      const existing = await AsyncStorage.getItem(STORAGE_KEY);
      const users = existing ? JSON.parse(existing) : [];

      if (users.find(u => u.email === formData.email.trim())) {
        setRegisterError('An account with this email already exists.');
        setIsLoading(false);
        return;
      }

      users.push({
        email: formData.email.trim(),
        password: formData.password,
        name: `${formData.first_name.trim()} ${formData.last_name.trim()}`,
      });

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(users));

      setTimeout(() => {
        setIsLoading(false);
        reset();
        navigation.navigate('Login');
      }, 500);
    } catch {
      setRegisterError('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container} testID="registerScreen">
      <Controller
        control={control}
        rules={{required: 'First name is required'}}
        render={({field: {onChange, onBlur, value}}) => (
          <Input
            testID="registerFirstNameInput"
            label="First Name"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder="e.g, John"
            placeholderTextColor="#C8C8C8"
          />
        )}
        name="first_name"
      />
      {errors.first_name && (
        <Text testID="registerFirstNameError" style={styles.fieldError}>
          {errors.first_name.message}
        </Text>
      )}

      <Controller
        control={control}
        rules={{required: 'Last name is required'}}
        render={({field: {onChange, onBlur, value}}) => (
          <Input
            testID="registerLastNameInput"
            label="Last Name"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder="e.g, Doe"
            placeholderTextColor="#C8C8C8"
          />
        )}
        name="last_name"
      />
      {errors.last_name && (
        <Text testID="registerLastNameError" style={styles.fieldError}>
          {errors.last_name.message}
        </Text>
      )}

      <Controller
        control={control}
        rules={{required: 'Email is required'}}
        render={({field: {onChange, onBlur, value}}) => (
          <Input
            testID="registerEmailInput"
            label="Email"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder="e.g, johnson@gmail.com"
            placeholderTextColor="#C8C8C8"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
        name="email"
      />
      {errors.email && (
        <Text testID="registerEmailError" style={styles.fieldError}>
          {errors.email.message}
        </Text>
      )}

      <Controller
        control={control}
        rules={{required: 'Password is required'}}
        render={({field: {onChange, onBlur, value}}) => (
          <Input
            testID="registerPasswordInput"
            label="Password"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder="********"
            placeholderTextColor="#C8C8C8"
            secureTextEntry
          />
        )}
        name="password"
      />
      {errors.password && (
        <Text testID="registerPasswordError" style={styles.fieldError}>
          {errors.password.message}
        </Text>
      )}

      {registerError ? (
        <View style={styles.errorBanner} testID="registerErrorBanner">
          <Text style={styles.errorBannerText}>{registerError}</Text>
        </View>
      ) : null}

      <Button
        testID="registerButton"
        style={styles.loginBtn}
        onPress={handleSubmit(onSubmit)}>
        <Text style={styles.loginText}>
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </Text>
      </Button>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text testID="loginNavLink" style={styles.registerLink}>
            {' '}
            Login
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Register;
