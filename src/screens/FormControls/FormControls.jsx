import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  ScrollView,
  Pressable,
  Platform,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Slider from '@react-native-community/slider';
import {Picker} from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import {Button} from '../../components';

const GENDERS = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
const COUNTRIES = [
  'USA',
  'Canada',
  'UK',
  'Germany',
  'India',
  'Australia',
  'Japan',
];
const SEGMENT_OPTIONS = ['Day', 'Week', 'Month', 'Year'];
const TAGS_PRESETS = ['work', 'personal', 'urgent', 'todo', 'ideas'];
const RATING_LABELS = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
const COLOR_OPTIONS = [
  '#FF6B6B',
  '#4ECDC4',
  '#45B7D1',
  '#96CEB4',
  '#FFEAA7',
  '#DDA0DD',
  '#F0E68C',
  '#87CEEB',
];

const FormControls = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [creditCard, setCreditCard] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [country, setCountry] = useState('USA');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState(new Date(2000, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [stepperValue, setStepperValue] = useState(0);
  const [rating, setRating] = useState(0);
  const [selectedSegment, setSelectedSegment] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(60);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(new Date());
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date(2025, 0, 1));
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [selectedRecurrence, setSelectedRecurrence] = useState('Once');

  const handleDateChange = (_event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDob(selectedDate);
    }
  };

  const handleTimeChange = (_event, selectedDate) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setSelectedTime(selectedDate);
    }
  };

  const formatDate = date => date.toISOString().split('T')[0];
  const formatTime = date =>
    date.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Email and Password are required.');
      return;
    }
    if (!termsAccepted) {
      Alert.alert('Validation Error', 'You must accept the terms.');
      return;
    }
    setSubmitted(true);
    Alert.alert('Form Submitted', 'All form controls working correctly!');
  };

  const handleReset = () => {
    setEmail('');
    setPassword('');
    setBio('');
    setWebsite('');
    setCreditCard('');
    setPhoneNumber('');
    setNotifications(true);
    setDarkMode(false);
    setSliderValue(50);
    setCountry('USA');
    setGender('');
    setDob(new Date(2000, 0, 1));
    setTermsAccepted(false);
    setSubmitted(false);
    setStepperValue(0);
    setRating(0);
    setSelectedSegment(0);
    setSelectedColor(COLOR_OPTIONS[0]);
    setTags([]);
    setTagInput('');
    setOtp(['', '', '', '']);
    setMinAge(18);
    setMaxAge(60);
    setSelectedTime(new Date());
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text.replace(/[^0-9]/g, '').slice(-1);
    setOtp(newOtp);
    if (text && index < 3) {
      const el = otpRefs[index + 1];
      el?.current?.focus?.();
    }
  };

  const otpRefs = useRef(
    [null, null, null, null].map(() => React.createRef()),
  ).current;

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const removeTag = tag => setTags(tags.filter(t => t !== tag));

  const formatCreditCard = text => {
    const digits = text.replace(/\D/g, '').slice(0, 16);
    const groups = digits.match(/.{1,4}/g);
    setCreditCard(groups ? groups.join(' ') : digits);
  };

  return (
    <ScrollView
      style={styles.container}
      testID="formControlsScreen"
      keyboardShouldPersistTaps="handled">
      <Text style={styles.sectionTitle}>TextInput Controls</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          testID="emailInput"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          placeholderTextColor="#C8C8C8"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          testID="passwordInput"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          placeholderTextColor="#C8C8C8"
          secureTextEntry
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Website / URL</Text>
        <TextInput
          testID="websiteInput"
          style={styles.input}
          value={website}
          onChangeText={setWebsite}
          placeholder="https://example.com"
          placeholderTextColor="#C8C8C8"
          keyboardType="url"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          testID="phoneInput"
          style={styles.input}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          placeholder="+1 (555) 123-4567"
          placeholderTextColor="#C8C8C8"
          keyboardType="phone-pad"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Credit Card</Text>
        <TextInput
          testID="creditCardInput"
          style={styles.input}
          value={creditCard}
          onChangeText={formatCreditCard}
          placeholder="1234 5678 9012 3456"
          placeholderTextColor="#C8C8C8"
          keyboardType="number-pad"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Bio (Multiline)</Text>
        <TextInput
          testID="bioInput"
          style={[styles.input, styles.multiline]}
          value={bio}
          onChangeText={setBio}
          placeholder="Tell us about yourself"
          placeholderTextColor="#C8C8C8"
          multiline
          numberOfLines={4}
        />
      </View>

      <Text style={styles.sectionTitle}>Switch / Toggle Controls</Text>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Enable Notifications</Text>
        <Switch
          testID="notificationsSwitch"
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{false: '#CCC', true: '#FCCA19'}}
          thumbColor={notifications ? '#333' : '#f4f3f4'}
        />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Dark Mode</Text>
        <Switch
          testID="darkModeSwitch"
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{false: '#CCC', true: '#FCCA19'}}
          thumbColor={darkMode ? '#333' : '#f4f3f4'}
        />
      </View>

      <Text style={styles.sectionTitle}>Slider Control</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Volume: {Math.round(sliderValue)}%</Text>
        <Slider
          testID="volumeSlider"
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={sliderValue}
          onValueChange={setSliderValue}
          minimumTrackTintColor="#FCCA19"
          maximumTrackTintColor="#CCC"
          thumbTintColor="#333"
        />
      </View>

      <Text style={styles.sectionTitle}>Age Range (Dual Slider)</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Min Age: {minAge}</Text>
        <Slider
          testID="minAgeSlider"
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={minAge}
          onValueChange={setMinAge}
          minimumTrackTintColor="#4CAF50"
          maximumTrackTintColor="#CCC"
          thumbTintColor="#4CAF50"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Max Age: {maxAge}</Text>
        <Slider
          testID="maxAgeSlider"
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={maxAge}
          onValueChange={setMaxAge}
          minimumTrackTintColor="#F44336"
          maximumTrackTintColor="#CCC"
          thumbTintColor="#F44336"
        />
      </View>

      <Text style={styles.sectionTitle}>Stepper</Text>

      <View style={styles.stepperRow} testID="stepperControl">
        <TouchableOpacity
          testID="stepperDecrement"
          style={styles.stepperBtn}
          onPress={() => setStepperValue(prev => Math.max(-10, prev - 1))}>
          <Text style={styles.stepperBtnText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.stepperValue} testID="stepperValue">
          {stepperValue}
        </Text>
        <TouchableOpacity
          testID="stepperIncrement"
          style={styles.stepperBtn}
          onPress={() => setStepperValue(prev => Math.min(10, prev + 1))}>
          <Text style={styles.stepperBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Star Rating</Text>

      <View style={styles.ratingRow} testID="ratingControl">
        {[1, 2, 3, 4, 5].map(star => (
          <TouchableOpacity
            key={star}
            testID={`star_${star}`}
            onPress={() => setRating(star)}
            activeOpacity={0.7}
            style={styles.starBtn}>
            <Text style={[styles.star, star <= rating && styles.starActive]}>
              {star <= rating ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.ratingLabel} testID="ratingLabel">
          {rating > 0 ? RATING_LABELS[rating - 1] : 'Tap to rate'}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Segmented Control</Text>

      <View style={styles.segmentedRow} testID="segmentedControl">
        {SEGMENT_OPTIONS.map((opt, idx) => (
          <TouchableOpacity
            key={opt}
            testID={`segment_${opt}`}
            style={[
              styles.segmentBtn,
              selectedSegment === idx && styles.segmentBtnSelected,
              idx === 0 && styles.segmentFirst,
              idx === SEGMENT_OPTIONS.length - 1 && styles.segmentLast,
            ]}
            onPress={() => setSelectedSegment(idx)}>
            <Text
              style={[
                styles.segmentText,
                selectedSegment === idx && styles.segmentTextSelected,
              ]}>
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Picker / Dropdown</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Country</Text>
        <View style={styles.pickerWrapper} testID="countryPicker">
          <Picker
            selectedValue={country}
            onValueChange={setCountry}
            testID="countryPickerDropdown">
            {COUNTRIES.map(c => (
              <Picker.Item key={c} label={c} value={c} />
            ))}
          </Picker>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Date Picker</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Date of Birth</Text>
        <Pressable
          testID="datePickerButton"
          onPress={() => setShowDatePicker(true)}
          style={styles.dateButton}>
          <Text style={styles.dateText}>{formatDate(dob)}</Text>
        </Pressable>
        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={dob}
            mode="date"
            display="default"
            onChange={handleDateChange}
          />
        )}
      </View>

      <Text style={styles.sectionTitle}>Time Picker</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Selected Time</Text>
        <Pressable
          testID="timePickerButton"
          onPress={() => setShowTimePicker(true)}
          style={styles.dateButton}>
          <Text style={styles.dateText}>{formatTime(selectedTime)}</Text>
        </Pressable>
        {showTimePicker && (
          <DateTimePicker
            testID="timePicker"
            value={selectedTime}
            mode="time"
            display="default"
            onChange={handleTimeChange}
          />
        )}
      </View>

      <Text style={styles.sectionTitle}>Date Range Picker</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Start Date</Text>
        <Pressable
          testID="startDatePickerButton"
          onPress={() => setShowStartDatePicker(true)}
          style={styles.dateButton}>
          <Text style={styles.dateText}>{formatDate(startDate)}</Text>
        </Pressable>
        {showStartDatePicker && (
          <DateTimePicker
            testID="startDateTimePicker"
            value={startDate}
            mode="date"
            display="default"
            onChange={(_event, selected) => {
              setShowStartDatePicker(Platform.OS === 'ios');
              if (selected) {
                setStartDate(selected);
              }
            }}
          />
        )}
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>End Date</Text>
        <Pressable
          testID="endDatePickerButton"
          onPress={() => setShowEndDatePicker(true)}
          style={styles.dateButton}>
          <Text style={styles.dateText}>{formatDate(endDate)}</Text>
        </Pressable>
        {showEndDatePicker && (
          <DateTimePicker
            testID="endDateTimePicker"
            value={endDate}
            mode="date"
            display="default"
            onChange={(_event, selected) => {
              setShowEndDatePicker(Platform.OS === 'ios');
              if (selected) {
                setEndDate(selected);
              }
            }}
          />
        )}
      </View>

      <Text style={styles.sectionTitle}>Time Slot Selector</Text>

      <View style={styles.timeSlotRow} testID="timeSlotSelector">
        {['Morning', 'Afternoon', 'Evening', 'Night'].map(slot => (
          <TouchableOpacity
            key={slot}
            testID={`timeSlot_${slot}`}
            style={[
              styles.timeSlotBtn,
              selectedTimeSlot === slot && styles.timeSlotBtnSelected,
            ]}
            onPress={() => setSelectedTimeSlot(slot)}>
            <Text
              style={[
                styles.timeSlotText,
                selectedTimeSlot === slot && styles.timeSlotTextSelected,
              ]}>
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Recurrence</Text>

      <View style={styles.recurrenceRow} testID="recurrenceSelector">
        {['Once', 'Daily', 'Weekly', 'Monthly', 'Yearly'].map(pattern => (
          <TouchableOpacity
            key={pattern}
            testID={`recurrence_${pattern}`}
            style={[
              styles.recurrenceBtn,
              selectedRecurrence === pattern && styles.recurrenceBtnSelected,
            ]}
            onPress={() => setSelectedRecurrence(pattern)}>
            <Text
              style={[
                styles.recurrenceText,
                selectedRecurrence === pattern && styles.recurrenceTextSelected,
              ]}>
              {pattern}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>OTP / Verification Code</Text>

      <View style={styles.otpRow} testID="otpControl">
        {otp.map((digit, idx) => (
          <TextInput
            key={idx}
            testID={`otpInput_${idx}`}
            ref={otpRefs[idx]}
            style={styles.otpInput}
            value={digit}
            onChangeText={text => handleOtpChange(text, idx)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Color Selector</Text>

      <View style={styles.colorRow} testID="colorSelector">
        {COLOR_OPTIONS.map(color => (
          <TouchableOpacity
            key={color}
            testID={`colorSwatch_${color.replace('#', '')}`}
            style={[
              styles.colorSwatch,
              {backgroundColor: color},
              selectedColor === color && styles.colorSwatchSelected,
            ]}
            onPress={() => setSelectedColor(color)}
          />
        ))}
      </View>
      <Text style={styles.colorLabel} testID="selectedColorLabel">
        Selected: {selectedColor}
      </Text>

      <Text style={styles.sectionTitle}>Tags Input</Text>

      <View style={styles.tagsRow}>
        {TAGS_PRESETS.map(tag => (
          <TouchableOpacity
            key={tag}
            testID={`tagPreset_${tag}`}
            style={[
              styles.tagPreset,
              tags.includes(tag) && styles.tagPresetActive,
            ]}
            onPress={() =>
              setTags(prev =>
                prev.includes(tag)
                  ? prev.filter(t => t !== tag)
                  : [...prev, tag],
              )
            }>
            <Text
              style={[
                styles.tagPresetText,
                tags.includes(tag) && styles.tagPresetTextActive,
              ]}>
              {tag}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tagInputRow}>
        <TextInput
          testID="tagInput"
          style={[styles.input, styles.tagInputField]}
          value={tagInput}
          onChangeText={setTagInput}
          placeholder="Type a tag..."
          placeholderTextColor="#C8C8C8"
          onSubmitEditing={addTag}
        />
        <TouchableOpacity
          testID="addTagButton"
          style={styles.addTagBtn}
          onPress={addTag}>
          <Text style={styles.addTagBtnText}>Add</Text>
        </TouchableOpacity>
      </View>

      {tags.length > 0 && (
        <View style={styles.tagsList} testID="tagsList">
          {tags.map(tag => (
            <View key={tag} style={styles.tagChip} testID={`tagChip_${tag}`}>
              <Text style={styles.tagChipText}>{tag}</Text>
              <TouchableOpacity
                testID={`removeTag_${tag}`}
                onPress={() => removeTag(tag)}>
                <Text style={styles.tagRemoveText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.sectionTitle}>Radio / Select Controls</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Gender</Text>
        {GENDERS.map(g => (
          <Pressable
            key={g}
            testID={`genderOption_${g}`}
            style={styles.radioRow}
            onPress={() => setGender(g)}>
            <View style={[styles.radio, gender === g && styles.radioSelected]}>
              {gender === g && <View style={styles.radioInner} />}
            </View>
            <Text style={styles.radioLabel}>{g}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Checkbox</Text>

      <Pressable
        testID="termsCheckbox"
        style={styles.checkboxRow}
        onPress={() => setTermsAccepted(!termsAccepted)}>
        <View
          style={[styles.checkbox, termsAccepted && styles.checkboxChecked]}>
          {termsAccepted && <Text style={styles.checkMark}>✓</Text>}
        </View>
        <Text style={styles.checkboxLabel}>
          I accept the Terms and Conditions
        </Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Button Controls</Text>

      <Button
        testID="submitButton"
        style={styles.submitBtn}
        onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit Form</Text>
      </Button>

      <Button
        testID="resetButton"
        style={styles.resetBtn}
        onPress={handleReset}>
        <Text style={styles.resetText}>Reset Form</Text>
      </Button>

      {submitted && (
        <View style={styles.submittedBanner} testID="submittedBanner">
          <Text style={styles.submittedText}>Form submitted successfully!</Text>
        </View>
      )}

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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginTop: 24,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#FCCA19',
  },
  field: {
    marginTop: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
  },
  switchLabel: {
    fontSize: 15,
    color: '#333',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingVertical: 12,
  },
  stepperBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FCCA19',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperBtnText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  stepperValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    minWidth: 40,
    textAlign: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  starBtn: {
    padding: 2,
  },
  star: {
    fontSize: 32,
    color: '#DDD',
  },
  starActive: {
    color: '#FCCA19',
  },
  ratingLabel: {
    marginLeft: 12,
    fontSize: 14,
    color: '#888',
    fontWeight: '500',
  },
  segmentedRow: {
    flexDirection: 'row',
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#FCCA19',
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: '#FCCA19',
  },
  segmentFirst: {},
  segmentLast: {
    borderRightWidth: 0,
  },
  segmentBtnSelected: {
    backgroundColor: '#FCCA19',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  segmentTextSelected: {
    color: '#333',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
    overflow: 'hidden',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FAFAFA',
  },
  dateText: {
    fontSize: 15,
    color: '#333',
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 12,
  },
  otpInput: {
    width: 50,
    height: 56,
    borderWidth: 2,
    borderColor: '#DDD',
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingVertical: 8,
  },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorSwatchSelected: {
    borderColor: '#333',
  },
  colorLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  tagPreset: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  tagPresetActive: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
  },
  tagPresetText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  tagPresetTextActive: {
    color: '#333',
    fontWeight: '600',
  },
  tagInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  tagInputField: {
    flex: 1,
  },
  addTagBtn: {
    backgroundColor: '#FCCA19',
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addTagBtnText: {
    fontWeight: '600',
    color: '#333',
  },
  tagsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingLeft: 12,
    paddingRight: 8,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FCCA19',
    gap: 6,
  },
  tagChipText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  tagRemoveText: {
    fontSize: 12,
    color: '#C62828',
    fontWeight: 'bold',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  radioSelected: {
    borderColor: '#FCCA19',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FCCA19',
  },
  radioLabel: {
    fontSize: 15,
    color: '#333',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
  },
  checkMark: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  submitBtn: {
    marginTop: 20,
    backgroundColor: '#FCCA19',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 10,
  },
  submitText: {
    color: '#333025',
    fontWeight: 'bold',
    fontSize: 18,
  },
  resetBtn: {
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FCCA19',
  },
  resetText: {
    color: '#333025',
    fontWeight: '600',
    fontSize: 16,
  },
  submittedBanner: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    alignItems: 'center',
  },
  submittedText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  spacer: {
    height: 40,
  },
  timeSlotRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 8,
  },
  timeSlotBtn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  timeSlotBtnSelected: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
  },
  timeSlotText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  timeSlotTextSelected: {
    color: '#333',
    fontWeight: '600',
  },
  recurrenceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingVertical: 8,
  },
  recurrenceBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  recurrenceBtnSelected: {
    backgroundColor: '#FCCA19',
    borderColor: '#FCCA19',
  },
  recurrenceText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  recurrenceTextSelected: {
    color: '#333',
    fontWeight: '600',
  },
});

export default FormControls;
