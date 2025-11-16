import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Switch,
    TouchableOpacity,
    Image,
    ScrollView,
    ActivityIndicator,
} from 'react-native';

import Slider from '@react-native-community/slider';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import CheckBox from '@react-native-community/checkbox';
import { Button } from '../../components';
import DocumentPicker from 'react-native-document-picker';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const FormScreen = () => {
    const navigation = useNavigation();

    // ------------------- STATES -------------------
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const [isEnabled, setIsEnabled] = useState(false);
    const [checked, setChecked] = useState(false);

    const [sliderValue, setSliderValue] = useState(0);
    const [selectedPlatform, setSelectedPlatform] = useState('ios');
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');
    const [gender, setGender] = useState('male');
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [selectedTime, setSelectedTime] = useState(new Date());
    const [quantity, setQuantity] = useState(1);
    const [fileName, setFileName] = useState('');
    const [pickedImage, setPickedImage] = useState(null);
    const [cameraImage, setCameraImage] = useState(null);
    const [searchText, setSearchText] = useState('');
    const [rating, setRating] = useState(0);
    const [color, setColor] = useState('#ff0000');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [loading, setLoading] = useState(false);

    // ---------------- ERRORS -------------------
    const [errors, setErrors] = useState({});

    // ------------- FILE PICKER -------------------
    const pickFile = async () => {
        try {
            const res = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.allFiles],
            });
            setFileName(res.name);
        } catch (err) {
            if (!DocumentPicker.isCancel(err)) console.warn(err);
        }
    };

    // ------------- IMAGE PICKERS -------------------
    const pickImage = () => {
        launchImageLibrary({ mediaType: 'photo' }, (res) => {
            const img = res.assets?.[0];
            img && setPickedImage(img.uri);
        });
    };

    const captureImage = () => {
        launchCamera({ mediaType: 'photo' }, (res) => {
            const img = res.assets?.[0];
            img && setCameraImage(img.uri);
        });
    };

    const handleOtpChange = (index, value) => {
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
    };

    // ---------------- VALIDATION -------------------
    const validateForm = () => {
        const newErrors = {};

        if (!name.trim()) newErrors.name = 'Name is required';

        if (!email.trim()) newErrors.email = 'Email is required';
        else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) newErrors.email = 'Enter a valid email';
        }

        if (!password.trim()) newErrors.password = 'Password is required';
        else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';

        if (!age.trim()) newErrors.age = 'Age is required';
        else if (isNaN(age) || parseInt(age) <= 0) newErrors.age = 'Enter a valid age';

        if (!address.trim()) newErrors.address = 'Address is required';

        if (otp.some(d => d === '')) newErrors.otp = 'All OTP digits are required';

        if (!checked) newErrors.checked = 'You must accept terms';

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const onSubmit = () => {
        if (!validateForm()) return;

        setLoading(true);

        const formData = {
            name,
            email,
            password,
            isEnabled,
            checked,
            sliderValue,
            selectedPlatform,
            date: date.toDateString(),
            time: `${selectedTime.getHours()}:${selectedTime.getMinutes()}`,
            age,
            address,
            gender,
            quantity,
            fileName,
            pickedImage,
            cameraImage,
            color,
            rating,
            otp: otp.join(""),
            searchText
        };

        setTimeout(() => {
            setLoading(false);
            navigation.navigate("SubmittedData", { form: formData });
        }, 1500);
    };

    const getBorder = (field) => errors[field] ? 'red' : '#000';

    return (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
            <Text style={{ fontSize: 22, marginBottom: 20 }}>Full Form</Text>

            {/* ---------------- SEARCH BAR --------------- */}
            <Text>Search</Text>
            <TextInput
                value={searchText}
                onChangeText={setSearchText}
                placeholder="Search something..."
                style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
            />

            {/* ---------------- NAME ---------------- */}
            <Text>Name</Text>
            <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                style={{ borderWidth: 1, padding: 10, marginBottom: 5, borderColor: getBorder('name') }}
            />
            {errors.name && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.name}</Text>}

            {/* ---------------- EMAIL ---------------- */}
            <Text>Email</Text>
            <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter email"
                keyboardType="email-address"
                style={{ borderWidth: 1, padding: 10, marginBottom: 5, borderColor: getBorder('email') }}
            />
            {errors.email && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.email}</Text>}

            {/* -------- PASSWORD + TOGGLE -------- */}
            <Text>Password</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Enter password"
                    secureTextEntry={!showPassword}
                    style={{ flex: 1, borderWidth: 1, padding: 10, marginBottom: 5, borderColor: getBorder('password') }}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Text style={{ marginLeft: 10 }}>{showPassword ? "Hide" : "Show"}</Text>
                </TouchableOpacity>
            </View>
            {errors.password && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.password}</Text>}

            {/* --------------- SWITCH ---------------- */}
            <Text>Enable Notifications</Text>
            <Switch value={isEnabled} onValueChange={setIsEnabled} />
            <View style={{ height: 20 }} />

            {/* --------------- CHECKBOX ---------------- */}
            <Text>Accept Terms</Text>
            <CheckBox value={checked} onValueChange={setChecked} />
            {errors.checked && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.checked}</Text>}
            <View style={{ height: 20 }} />

            {/* ---------------- SLIDER ---------------- */}
            <Text>Volume: {sliderValue}</Text>
            <Slider
                value={sliderValue}
                onValueChange={setSliderValue}
                minimumValue={0}
                maximumValue={100}
                style={{ marginBottom: 20 }}
            />

            {/* ---------------- PICKER ---------------- */}
            <Text>Select Platform</Text>
            <Picker
                selectedValue={selectedPlatform}
                onValueChange={setSelectedPlatform}
                style={{ borderWidth: 1, marginBottom: 20 }}
            >
                <Picker.Item label="iOS" value="ios" />
                <Picker.Item label="Android" value="android" />
                <Picker.Item label="Windows" value="windows" />
            </Picker>

            {/* ---------------- COLOR PICKER ---------------- */}
            <Text>Pick Color</Text>
            <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                {['#ff0000', '#00ff00', '#0000ff', '#ff9900'].map(c => (
                    <TouchableOpacity
                        key={c}
                        onPress={() => setColor(c)}
                        style={{
                            width: 30,
                            height: 30,
                            borderRadius: 15,
                            marginRight: 10,
                            backgroundColor: c,
                            borderWidth: color === c ? 3 : 1
                        }}
                    />
                ))}
            </View>

            {/* ---------------- RATING ---------------- */}
            <Text>Rating</Text>
            <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                {[1, 2, 3, 4, 5].map(star => (
                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                        <Text style={{ fontSize: 30 }}>{rating >= star ? "⭐" : "☆"}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* ---------------- OTP ---------------- */}
            <Text>OTP Code</Text>
            <View style={{ flexDirection: 'row', marginBottom: 5 }}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        value={digit}
                        onChangeText={(value) => handleOtpChange(index, value)}
                        maxLength={1}
                        keyboardType="numeric"
                        style={{
                            width: 50,
                            height: 50,
                            borderWidth: 1,
                            marginRight: 10,
                            textAlign: 'center',
                            fontSize: 20,
                            borderColor: getBorder('otp')
                        }}
                    />
                ))}
            </View>
            {errors.otp && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.otp}</Text>}

            {/* ---------------- CAMERA ---------------- */}
            <Text>Camera Image:</Text>
            {cameraImage && <Image source={{ uri: cameraImage }} style={{ width: 100, height: 100 }} />}
            <TouchableOpacity
                onPress={captureImage}
                style={{ padding: 10, backgroundColor: '#ddd', marginVertical: 20 }}
            >
                <Text>Capture Image</Text>
            </TouchableOpacity>

            {/* ---------------- GALLERY ---------------- */}
            <Text>Pick Image:</Text>
            {pickedImage && <Image source={{ uri: pickedImage }} style={{ width: 100, height: 100 }} />}
            <TouchableOpacity
                onPress={pickImage}
                style={{ padding: 10, backgroundColor: '#ddd', marginVertical: 20 }}
            >
                <Text>Select From Gallery</Text>
            </TouchableOpacity>

            {/* ---------------- FILE PICKER ---------------- */}
            <Text>File: {fileName || "No file chosen"}</Text>
            <TouchableOpacity
                onPress={pickFile}
                style={{ padding: 10, backgroundColor: '#ccc', marginVertical: 20 }}
            >
                <Text>Pick File</Text>
            </TouchableOpacity>

            {/* ---------------- DATE PICKER ---------------- */}
            <Text>Select Date</Text>
            <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                style={{ padding: 10, borderWidth: 1, marginBottom: 20 }}
            >
                <Text>{date.toDateString()}</Text>
            </TouchableOpacity>

            {showDatePicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    onChange={(e, selected) => {
                        setShowDatePicker(false);
                        selected && setDate(selected);
                    }}
                />
            )}

            {/* ---------------- TIME PICKER ---------------- */}
            <Text>Select Time</Text>
            <TouchableOpacity
                onPress={() => setShowTimePicker(true)}
                style={{ padding: 10, borderWidth: 1, marginBottom: 20 }}
            >
                <Text>
                    {selectedTime.getHours()} : {selectedTime.getMinutes()}
                </Text>
            </TouchableOpacity>

            {showTimePicker && (
                <DateTimePicker
                    value={selectedTime}
                    mode="time"
                    onChange={(e, selected) => {
                        setShowTimePicker(false);
                        selected && setSelectedTime(selected);
                    }}
                />
            )}

            {/* ---------------- NUMBER INPUT ---------------- */}
            <Text>Age</Text>
            <TextInput
                value={age}
                onChangeText={setAge}
                placeholder="Enter age"
                keyboardType="numeric"
                style={{ borderWidth: 1, padding: 10, marginBottom: 5, borderColor: getBorder('age') }}
            />
            {errors.age && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.age}</Text>}

            {/* ---------------- TEXT AREA ---------------- */}
            <Text>Address</Text>
            <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Enter address"
                multiline
                numberOfLines={4}
                style={{ borderWidth: 1, padding: 10, marginBottom: 5, height: 100, borderColor: getBorder('address') }}
            />
            {errors.address && <Text style={{ color: 'red', marginBottom: 15 }}>{errors.address}</Text>}

            {/* ---------------- RADIO BUTTONS ---------------- */}
            <Text>Gender</Text>
            <View style={{ flexDirection: 'row', marginBottom: 20 }}>
                {['male', 'female', 'other'].map(option => (
                    <TouchableOpacity
                        key={option}
                        onPress={() => setGender(option)}
                        style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}
                    >
                        <View
                            style={{
                                width: 20,
                                height: 20,
                                borderRadius: 10,
                                borderWidth: 1,
                                marginRight: 6,
                                backgroundColor: gender === option ? 'blue' : '#fff'
                            }}
                        />
                        <Text>{option}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* ---------------- STEPPER ---------------- */}
            <Text>Quantity</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <TouchableOpacity
                    onPress={() => setQuantity(q => Math.max(1, q - 1))}
                    style={{ padding: 10, backgroundColor: '#ddd' }}
                >
                    <Text>-</Text>
                </TouchableOpacity>

                <Text style={{ marginHorizontal: 15, fontSize: 18 }}>{quantity}</Text>

                <TouchableOpacity
                    onPress={() => setQuantity(q => q + 1)}
                    style={{ padding: 10, backgroundColor: '#ddd' }}
                >
                    <Text>+</Text>
                </TouchableOpacity>
            </View>

            {/* ---------------- LOADER ---------------- */}
            {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

            {/* ---------------- SUBMIT BUTTON ---------------- */}
            <Button
                onPress={onSubmit}
                style={{ padding: 15, marginTop: 30, backgroundColor: '#28a745' }}
            >
                <Text style={{ color: '#fff', textAlign: 'center' }}>Submit Form</Text>
            </Button>
        </ScrollView>
    );
};

export default FormScreen;
