import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const modules = [
  {
    name: 'Form Controls',
    screen: 'FormControls',
    icon: '📝',
    desc: 'TextInput, Switch, Slider, Rating, OTP, Stepper, Tags & more',
    testID: 'navFormControls',
  },
  {
    name: 'Gestures',
    screen: 'GesturesDemo',
    icon: '👆',
    desc: 'Swipe, Drag & Drop, Pinch, Rotate, Long Press, Double Tap',
    testID: 'navGesturesDemo',
  },
  {
    name: 'Lists',
    screen: 'ListsDemo',
    icon: '📋',
    desc: 'FlatList, Grid, Carousel, SectionList, Expandable, Multi-select',
    testID: 'navListsDemo',
  },
  {
    name: 'Alerts & Modals',
    screen: 'AlertsDemo',
    icon: '🔔',
    desc: 'Alert, ActionSheet, Bottom Sheet, Progress Bar, Countdown',
    testID: 'navAlertsDemo',
  },
  {
    name: 'Animations',
    screen: 'AnimationDemo',
    icon: '✨',
    desc: 'Fade, Slide, Scale, Rotate, Animated forms',
    testID: 'navAnimationDemo',
  },
  {
    name: 'Calendar',
    screen: 'CalendarDemo',
    icon: '📅',
    desc: 'Full calendar grid, events, color coding, AsyncStorage',
    testID: 'navCalendarDemo',
  },
  {
    name: 'Media & Files',
    screen: 'MediaDemo',
    icon: '🖼',
    desc: 'Image picker, gallery, zoom, file upload progress',
    testID: 'navMediaDemo',
  },
  {
    name: 'Signature Pad',
    screen: 'SignatureDemo',
    icon: '✍️',
    desc: 'Draw, save, undo, clear signatures with pen controls',
    testID: 'navSignatureDemo',
  },
  {
    name: 'Profile',
    screen: 'Profile',
    icon: '👤',
    desc: 'Edit profile, preferences, theme, language, data management',
    testID: 'navProfile',
  },
];

const Home = ({navigation, route}) => {
  const {user} = route.params;

  return (
    <ScrollView style={styles.container} testID="homeScreen">
      <View style={styles.header}>
        <Text style={styles.welcome} testID="welcomeText">
          Welcome, {user.name}!
        </Text>
        <Text style={styles.subtitle}>Detox Learning Playground</Text>
        <Text style={styles.description}>
          Explore each module below to learn how Detox interacts with different
          UI components. Every element has a testID ready for automation.
        </Text>
      </View>

      <View style={styles.grid}>
        {modules.map(mod => (
          <TouchableOpacity
            key={mod.screen}
            testID={mod.testID}
            style={styles.card}
            onPress={() => navigation.navigate(mod.screen, {user})}
            activeOpacity={0.7}>
            <Text style={styles.cardIcon}>{mod.icon}</Text>
            <Text style={styles.cardTitle}>{mod.name}</Text>
            <Text style={styles.cardDesc}>{mod.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    paddingTop: 30,
    backgroundColor: '#FCCA19',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333025',
  },
  subtitle: {
    fontSize: 16,
    color: '#666040',
    marginTop: 4,
  },
  description: {
    fontSize: 13,
    color: '#555030',
    marginTop: 10,
    lineHeight: 18,
  },
  grid: {
    padding: 12,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
  },
  cardIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2C2C2C',
  },
  cardDesc: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
});

export default Home;
