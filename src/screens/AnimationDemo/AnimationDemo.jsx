import React, {useRef} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Easing,
} from 'react-native';

const AnimationDemo = () => {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const animateFade = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateSlide = () => {
    slideAnim.setValue(-100);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 500,
      easing: Easing.bounce,
      useNativeDriver: true,
    }).start();
  };

  const animateScale = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, {toValue: 1.5, useNativeDriver: true}),
      Animated.spring(scaleAnim, {toValue: 1, useNativeDriver: true}),
    ]).start();
  };

  const animateRotate = () => {
    Animated.timing(rotateAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      rotateAnim.setValue(0);
    });
  };

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const animateAll = () => {
    animateFade();
    animateSlide();
    animateScale();
    animateRotate();
  };

  return (
    <ScrollView style={styles.container} testID="animationScreen">
      <Text style={styles.title}>Animations</Text>
      <Text style={styles.subtitle}>
        Tap each button to see different RN Animations. Uses Animated API.
      </Text>

      <Text style={styles.sectionTitle}>Fade In/Out</Text>
      <Animated.View
        style={[styles.animBox, {opacity: fadeAnim}]}
        testID="fadeBox">
        <Text style={styles.animBoxText}>Fade</Text>
      </Animated.View>
      <TouchableOpacity
        testID="fadeButton"
        style={styles.actionBtn}
        onPress={animateFade}>
        <Text style={styles.actionBtnText}>Animate Fade</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Slide In</Text>
      <Animated.View
        style={[styles.animBox, {transform: [{translateX: slideAnim}]}]}
        testID="slideBox">
        <Text style={styles.animBoxText}>Slide</Text>
      </Animated.View>
      <TouchableOpacity
        testID="slideButton"
        style={styles.actionBtn}
        onPress={animateSlide}>
        <Text style={styles.actionBtnText}>Animate Slide</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Scale / Spring</Text>
      <Animated.View
        style={[styles.animBox, {transform: [{scale: scaleAnim}]}]}
        testID="scaleBox">
        <Text style={styles.animBoxText}>Scale</Text>
      </Animated.View>
      <TouchableOpacity
        testID="scaleButton"
        style={styles.actionBtn}
        onPress={animateScale}>
        <Text style={styles.actionBtnText}>Animate Scale</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Rotate</Text>
      <Animated.View
        style={[styles.animBox, {transform: [{rotate: rotateInterpolation}]}]}
        testID="rotateBox">
        <Text style={styles.animBoxText}>Rotate</Text>
      </Animated.View>
      <TouchableOpacity
        testID="rotateButton"
        style={styles.actionBtn}
        onPress={animateRotate}>
        <Text style={styles.actionBtnText}>Animate Rotate</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>All Together</Text>
      <TouchableOpacity
        testID="animateAllButton"
        style={[styles.actionBtn, styles.allBtn]}
        onPress={animateAll}>
        <Text style={styles.allBtnText}>Animate All</Text>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 16,
  },
  spacer: {
    height: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#FCCA19',
  },
  animBox: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#FCCA19',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 8,
  },
  animBoxText: {
    fontWeight: '700',
    color: '#333',
    fontSize: 16,
  },
  actionBtn: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: '#EEE',
  },
  actionBtnText: {
    fontWeight: '600',
    color: '#333',
  },
  allBtn: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
    padding: 14,
  },
  allBtnText: {
    fontWeight: '700',
    color: '#333',
    fontSize: 16,
  },
});

export default AnimationDemo;
