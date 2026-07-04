import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {styles} from './LoginStyles';
import {Controller, useForm} from 'react-hook-form';
import {Button, Input} from '../../components';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = 'registered_users';
const SESSION_KEY = 'session_user';

const Login = ({navigation}) => {
  const passwordRef = useRef(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [loginError, setLoginError] = useState('');

<<<<<<< HEAD
  // Hardcoded credentials
  const HARD_CODED_EMAIL = '1';
  const HARD_CODED_PASSWORD = '1';
=======
  const HARD_CODED_EMAIL = 'test@example.com';
  const HARD_CODED_PASSWORD = '123456';
>>>>>>> ca064e9 (changes)

  const sanitize = value => value.trim();

  const findRegisteredUser = async email => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const users = raw ? JSON.parse(raw) : [];
      return users.find(u => u.email === email);
    } catch {
      return null;
    }
  };

  const onSubmit = async formData => {
    Keyboard.dismiss();
    setLoginError('');

    const email = sanitize(formData.email);
    const password = formData.password;

    if (!email || !password) {
      setLoginError('Please fill in all fields.');
      return;
    }

    if (!EMAIL_REGEX.test(email)) {
      setLoginError('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);

    setTimeout(async () => {
      setIsLoading(false);

      let user;
      if (email === HARD_CODED_EMAIL && password === HARD_CODED_PASSWORD) {
        user = {
          name: 'John Doe',
          email: 'test@example.com',
          picture: 'https://via.placeholder.com/150',
        };
      } else {
        const registered = await findRegisteredUser(email);
        if (registered && registered.password === password) {
          user = {
            name: registered.name,
            email: registered.email,
            picture: 'https://via.placeholder.com/150',
          };
        }
      }

      if (user) {
        await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
        reset();
        setLoginError('');
        navigation.reset({index: 0, routes: [{name: 'Home', params: {user}}]});
        return;
      }

      setLoginError('Invalid email or password. Please try again.');
    }, 1200);
  };

  const handleEmailSubmit = () => {
    passwordRef.current?.focus();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        bounces={false}>
        <Pressable
          style={styles.container}
          testID="loginScreen"
          onPress={Keyboard.dismiss}>
          <View style={styles.header}>
            <Text style={styles.appName}>TestApplication</Text>
            <Text style={styles.tagline}>Sign in to continue</Text>
          </View>

          <View style={styles.credentialsHint} testID="credentialsHint">
            <Text style={styles.credentialsHintText}>
              Demo: test@example.com / 123456
            </Text>
          </View>

          <Controller
            control={control}
            rules={{
              required: 'Email is required',
              pattern: {value: EMAIL_REGEX, message: 'Invalid email format'},
            }}
            render={({field: {onChange, onBlur, value}}) => (
              <View style={styles.fieldGroup}>
                <Input
                  testID="loginEmailInput"
                  label="Email"
                  value={value}
                  onBlur={onBlur}
                  onChangeText={text => {
                    onChange(text);
                    setLoginError('');
                  }}
                  placeholder="test@example.com"
                  placeholderTextColor="#C8C8C8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  onSubmitEditing={handleEmailSubmit}
                  blurOnSubmit={false}
                />
                {errors.email && (
                  <Text testID="loginEmailError" style={styles.fieldError}>
                    {errors.email.message}
                  </Text>
                )}
              </View>
            )}
            name="email"
          />

          <Controller
            control={control}
            rules={{
              required: 'Password is required',
              minLength: {
                value: 4,
                message: 'Password must be at least 4 characters',
              },
            }}
            render={({field: {onChange, onBlur, value}}) => (
              <View style={styles.fieldGroup}>
                <View style={styles.passwordWrapper}>
                  <Input
                    testID="loginPasswordInput"
                    label="Password"
                    value={value}
                    onBlur={onBlur}
                    onChangeText={text => {
                      onChange(text);
                      setLoginError('');
                    }}
                    placeholder="Enter password"
                    placeholderTextColor="#C8C8C8"
                    secureTextEntry={secureText}
                    autoCapitalize="none"
                    returnKeyType="done"
                    onSubmitEditing={handleSubmit(onSubmit)}
                    ref={passwordRef}
                  />
                  <TouchableOpacity
                    testID="togglePasswordVisibility"
                    style={styles.eyeButton}
                    onPress={() => setSecureText(!secureText)}
                    hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
                    <Text style={styles.eyeIcon}>
                      {secureText ? '👁' : '👁‍🗨'}
                    </Text>
                  </TouchableOpacity>
                </View>
                {errors.password && (
                  <Text testID="loginPasswordError" style={styles.fieldError}>
                    {errors.password.message}
                  </Text>
                )}
              </View>
            )}
            name="password"
          />

          {loginError ? (
            <View style={styles.errorBanner} testID="loginErrorBanner">
              <Text style={styles.errorBannerText}>{loginError}</Text>
            </View>
          ) : null}

          <Button
            testID="loginButton"
            style={[styles.loginBtn, isLoading && styles.loginBtnDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
            activeOpacity={0.8}>
            {isLoading ? (
              <ActivityIndicator color="#333025" size="small" />
            ) : (
              <Text style={styles.loginText}>Login</Text>
            )}
          </Button>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <Pressable
              testID="registerNavLink"
              onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}> Sign Up</Text>
            </Pressable>
          </View>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;
