import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  Switch,
  ScrollView,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Picker} from '@react-native-picker/picker';
import {Button} from '../../components';

const LANGUAGES = [
  'English',
  'Spanish',
  'French',
  'German',
  'Japanese',
  'Chinese',
];
const THEMES = ['Light', 'Dark', 'System'];

const Profile = ({navigation, route}) => {
  const {user} = route.params;
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState('+1-555-0123');
  const [bio, setBio] = useState('Full-stack developer and Detox enthusiast.');
  const [location, setLocation] = useState('San Francisco, CA');
  const [occupation, setOccupation] = useState('Software Engineer');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState('Light');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    Alert.alert('Profile Updated', 'Your profile has been saved successfully.');
    setIsEditing(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('session_user');
          navigation.reset({index: 0, routes: [{name: 'Login'}]});
        },
      },
    ]);
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear Local Data',
      'This will remove all saved events and registered users. Are you sure?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.multiRemove([
              'calendar_events',
              'registered_users',
            ]);
            Alert.alert('Cleared', 'All local data has been removed.');
          },
        },
      ],
    );
  };

  return (
    <ScrollView style={styles.container} testID="profileScreen">
      <View style={styles.header}>
        <Image
          testID="profileAvatar"
          style={styles.avatar}
          source={{uri: user.picture}}
        />
        <Text style={styles.headerTitle}>My Profile</Text>
        <Text style={styles.headerEmail}>{email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          testID="profileNameInput"
          style={styles.input}
          value={name}
          onChangeText={setName}
          editable={isEditing}
          placeholder="Your name"
          placeholderTextColor="#C8C8C8"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          testID="profileEmailInput"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          editable={isEditing}
          placeholder="Your email"
          placeholderTextColor="#C8C8C8"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          testID="profilePhoneInput"
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          editable={isEditing}
          placeholder="Your phone"
          placeholderTextColor="#C8C8C8"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Location</Text>
        <TextInput
          testID="profileLocationInput"
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          editable={isEditing}
          placeholder="City, State"
          placeholderTextColor="#C8C8C8"
        />

        <Text style={styles.label}>Occupation</Text>
        <TextInput
          testID="profileOccupationInput"
          style={styles.input}
          value={occupation}
          onChangeText={setOccupation}
          editable={isEditing}
          placeholder="Your job title"
          placeholderTextColor="#C8C8C8"
        />

        <Text style={styles.label}>Bio</Text>
        <TextInput
          testID="profileBioInput"
          style={[styles.input, styles.multiline]}
          value={bio}
          onChangeText={setBio}
          editable={isEditing}
          placeholder="Tell us about yourself"
          placeholderTextColor="#C8C8C8"
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notification Preferences</Text>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Email Notifications</Text>
          <Switch
            testID="emailNotificationsSwitch"
            value={emailNotifications}
            onValueChange={setEmailNotifications}
            trackColor={{false: '#CCC', true: '#FCCA19'}}
            thumbColor={emailNotifications ? '#333' : '#f4f3f4'}
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Push Notifications</Text>
          <Switch
            testID="pushNotificationsSwitch"
            value={pushNotifications}
            onValueChange={setPushNotifications}
            trackColor={{false: '#CCC', true: '#FCCA19'}}
            thumbColor={pushNotifications ? '#333' : '#f4f3f4'}
          />
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>SMS Notifications</Text>
          <Switch
            testID="smsNotificationsSwitch"
            value={smsNotifications}
            onValueChange={setSmsNotifications}
            trackColor={{false: '#CCC', true: '#FCCA19'}}
            thumbColor={smsNotifications ? '#333' : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>

        <Text style={styles.label}>Language</Text>
        <View style={styles.pickerWrapper} testID="languagePicker">
          <Picker
            selectedValue={language}
            onValueChange={setLanguage}
            testID="languagePickerDropdown"
            enabled={isEditing}>
            {LANGUAGES.map(l => (
              <Picker.Item key={l} label={l} value={l} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Theme</Text>
        <View style={styles.themeRow}>
          {THEMES.map(t => (
            <TouchableOpacity
              key={t}
              testID={`themeOption_${t}`}
              style={[styles.themeBtn, theme === t && styles.themeBtnSelected]}
              onPress={() => isEditing && setTheme(t)}>
              <Text
                style={[
                  styles.themeBtnText,
                  theme === t && styles.themeBtnTextSelected,
                ]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue} testID="profileNameDisplay">
              {name}
            </Text>
            <Text style={styles.statLabel}>Display Name</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{email}</Text>
            <Text style={styles.statLabel}>Email</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        {isEditing ? (
          <>
            <Button
              testID="saveProfileButton"
              style={styles.saveBtn}
              onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save Changes</Text>
            </Button>
            <Button
              testID="cancelEditButton"
              style={styles.cancelBtn}
              onPress={() => setIsEditing(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Button>
          </>
        ) : (
          <Button
            testID="editProfileButton"
            style={styles.editBtn}
            onPress={() => setIsEditing(true)}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </Button>
        )}

        <Button
          testID="clearDataButton"
          style={styles.clearBtn}
          onPress={handleClearData}>
          <Text style={styles.clearBtnText}>Clear Local Data</Text>
        </Button>

        <Button
          testID="logoutButton"
          style={styles.logoutBtn}
          onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>Logout</Text>
        </Button>
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF'},
  header: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#FCCA19',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#FFF',
    marginBottom: 8,
  },
  headerTitle: {fontSize: 20, fontWeight: 'bold', color: '#333025'},
  headerEmail: {fontSize: 13, color: '#666040', marginTop: 2},
  section: {
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#FCCA19',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  multiline: {height: 70, textAlignVertical: 'top'},
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  switchLabel: {fontSize: 15, color: '#333'},
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    overflow: 'hidden',
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  themeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  themeBtnSelected: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
  },
  themeBtnText: {fontSize: 14, color: '#666', fontWeight: '500'},
  themeBtnTextSelected: {color: '#333', fontWeight: '600'},
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  statValue: {fontSize: 15, fontWeight: '700', color: '#333'},
  statLabel: {fontSize: 11, color: '#888', marginTop: 2},
  actions: {padding: 16, gap: 10},
  editBtn: {
    backgroundColor: '#FCCA19',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  editBtnText: {fontWeight: 'bold', color: '#333025', fontSize: 16},
  saveBtn: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  saveBtnText: {fontWeight: 'bold', color: '#FFF', fontSize: 16},
  cancelBtn: {
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#999',
  },
  cancelBtnText: {fontWeight: '600', color: '#666', fontSize: 16},
  clearBtn: {
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FF9800',
  },
  clearBtnText: {fontWeight: '600', color: '#FF9800', fontSize: 16},
  logoutBtn: {
    backgroundColor: '#F44336',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  logoutBtnText: {fontWeight: 'bold', color: '#FFF', fontSize: 16},
  spacer: {height: 40},
});

export default Profile;
