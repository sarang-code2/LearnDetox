import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  Modal,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  ActivityIndicator,
  Animated,
  ActionSheetIOS,
} from 'react-native';
import {Button} from '../../components';

const TOAST_COLORS = {
  success: {bg: '#E8F5E9', text: '#2E7D32', icon: '✓'},
  error: {bg: '#FFEBEE', text: '#C62828', icon: '✕'},
  info: {bg: '#E3F2FD', text: '#1565C0', icon: 'ℹ'},
  warning: {bg: '#FFF8E1', text: '#F57F17', icon: '⚠'},
};

const AlertsDemo = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalText, setModalText] = useState('');
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isProgressing, setIsProgressing] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isCounting, setIsCounting] = useState(false);
  const [bottomSheetVisible, setBottomSheetVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const countdownRef = useRef(null);

  useEffect(() => {
    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, []);

  const showToast = (type, message) => {
    setToast({type, message, ...TOAST_COLORS[type]});
    setTimeout(() => setToast(null), 2500);
  };

  const showBasicAlert = () => {
    Alert.alert('Basic Alert', 'This is a basic alert dialog.', [
      {text: 'OK', onPress: () => showToast('info', 'Alert dismissed')},
    ]);
  };

  const showConfirmAlert = () => {
    Alert.alert('Confirm Action', 'Are you sure you want to proceed?', [
      {
        text: 'Cancel',
        style: 'cancel',
        onPress: () => showToast('info', 'Action cancelled'),
      },
      {
        text: 'Confirm',
        style: 'destructive',
        onPress: () => showToast('success', 'Action confirmed!'),
      },
    ]);
  };

  const showThreeButtonAlert = () => {
    Alert.alert('Choose an Option', 'Select one of the options below.', [
      {text: 'Option A', onPress: () => showToast('info', 'Option A selected')},
      {text: 'Option B', onPress: () => showToast('info', 'Option B selected')},
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const showPromptAlert = () => {
    if (Platform.OS === 'ios') {
      Alert.prompt('Enter your name', 'Please enter your name below', text =>
        showToast('success', `Hello, ${text || 'unknown'}!`),
      );
    } else {
      showToast('error', 'Alert.prompt is iOS only');
    }
  };

  const showActionSheet = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['Share', 'Edit', 'Delete', 'Cancel'],
          destructiveButtonIndex: 2,
          cancelButtonIndex: 3,
        },
        buttonIndex => {
          const actions = ['Share', 'Edit', 'Delete', 'Cancel'];
          showToast(
            buttonIndex === 2 ? 'error' : 'info',
            `${actions[buttonIndex]} selected`,
          );
        },
      );
    } else {
      Alert.alert('Actions', 'Choose an action', [
        {text: 'Share', onPress: () => showToast('info', 'Share selected')},
        {text: 'Edit', onPress: () => showToast('info', 'Edit selected')},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => showToast('error', 'Delete selected'),
        },
        {text: 'Cancel', style: 'cancel'},
      ]);
    }
  };

  const simulateLoading = () => {
    setLoading(true);
    showToast('info', 'Loading started...');
    setTimeout(() => {
      setLoading(false);
      showToast('success', 'Loading complete!');
    }, 2000);
  };

  const startProgress = () => {
    if (isProgressing) {
      return;
    }
    setIsProgressing(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProgressing(false);
          showToast('success', 'Progress complete!');
          return 100;
        }
        return prev + 5;
      });
    }, 150);
  };

  const startCountdown = () => {
    if (isCounting) {
      return;
    }
    setIsCounting(true);
    setCountdown(10);
    showToast('info', 'Countdown started!');
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          setIsCounting(false);
          showToast('success', 'Countdown finished!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const openBottomSheet = () => {
    setBottomSheetVisible(true);
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
    }).start();
  };

  const closeBottomSheet = () => {
    Animated.timing(slideAnim, {
      toValue: 300,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setBottomSheetVisible(false));
  };

  return (
    <ScrollView style={styles.container} testID="alertsScreen">
      <Text style={styles.title}>Alerts, Modals & Feedback</Text>
      <Text style={styles.subtitle}>
        Alert.alert, ActionSheet, Modal, Bottom Sheet, Toast, Progress,
        Countdown, ActivityIndicator
      </Text>

      {toast && (
        <View
          testID={`toast_${toast.type}`}
          style={[styles.toast, {backgroundColor: toast.bg}]}>
          <Text style={styles.toastIcon}>{toast.icon}</Text>
          <Text style={[styles.toastText, {color: toast.text}]}>
            {toast.message}
          </Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Alert.alert Variations</Text>
      <Button
        testID="basicAlertButton"
        style={styles.demoBtn}
        onPress={showBasicAlert}>
        <Text style={styles.demoBtnText}>Basic Alert</Text>
      </Button>
      <Button
        testID="confirmAlertButton"
        style={styles.demoBtn}
        onPress={showConfirmAlert}>
        <Text style={styles.demoBtnText}>Confirm Alert</Text>
      </Button>
      <Button
        testID="threeButtonAlertButton"
        style={styles.demoBtn}
        onPress={showThreeButtonAlert}>
        <Text style={styles.demoBtnText}>Three-Button Alert</Text>
      </Button>
      <Button
        testID="promptAlertButton"
        style={styles.demoBtn}
        onPress={showPromptAlert}>
        <Text style={styles.demoBtnText}>Prompt Alert (iOS)</Text>
      </Button>

      <Text style={styles.sectionTitle}>Action Sheet</Text>
      <Button
        testID="actionSheetButton"
        style={styles.demoBtn}
        onPress={showActionSheet}>
        <Text style={styles.demoBtnText}>Show Action Sheet</Text>
      </Button>

      <Text style={styles.sectionTitle}>Progress Bar</Text>
      <Button
        testID="startProgressButton"
        style={styles.demoBtn}
        onPress={startProgress}
        disabled={isProgressing}>
        <Text style={styles.demoBtnText}>
          {isProgressing ? `${progress}%` : 'Start Progress'}
        </Text>
      </Button>
      {(isProgressing || progress === 100) && (
        <View style={styles.progressContainer} testID="progressBar">
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, {width: `${progress}%`}]} />
          </View>
          <Text style={styles.progressText}>{progress}%</Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Countdown Timer</Text>
      <Button
        testID="startCountdownButton"
        style={styles.demoBtn}
        onPress={startCountdown}
        disabled={isCounting}>
        <Text style={styles.demoBtnText}>
          {isCounting ? `${countdown}s` : 'Start Countdown (10s)'}
        </Text>
      </Button>
      {isCounting && (
        <View style={styles.countdownDisplay} testID="countdownDisplay">
          <Text style={styles.countdownText}>{countdown}</Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Bottom Sheet</Text>
      <Button
        testID="openBottomSheetButton"
        style={styles.demoBtn}
        onPress={openBottomSheet}>
        <Text style={styles.demoBtnText}>Open Bottom Sheet</Text>
      </Button>

      <Text style={styles.sectionTitle}>Activity Indicator</Text>
      <Button
        testID="loadingButton"
        style={styles.demoBtn}
        onPress={simulateLoading}>
        <Text style={styles.demoBtnText}>
          {loading ? 'Loading...' : 'Simulate Loading'}
        </Text>
      </Button>
      {loading && (
        <ActivityIndicator
          testID="activityIndicator"
          size="large"
          color="#FCCA19"
          style={styles.spinner}
        />
      )}

      <Text style={styles.sectionTitle}>Modal</Text>
      <Button
        testID="openModalButton"
        style={styles.demoBtn}
        onPress={() => setModalVisible(true)}>
        <Text style={styles.demoBtnText}>Open Modal</Text>
      </Button>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent} testID="modalContent">
            <Text style={styles.modalTitle}>Modal Dialog</Text>
            <Text style={styles.modalText}>
              This is a modal overlay. Modals are useful for focused tasks.
            </Text>
            <TextInput
              testID="modalTextInput"
              style={styles.modalInput}
              placeholder="Type something..."
              placeholderTextColor="#C8C8C8"
              value={modalText}
              onChangeText={setModalText}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                testID="modalCancelButton"
                style={styles.modalCancelBtn}
                onPress={() => {
                  setModalVisible(false);
                  showToast('info', 'Modal cancelled');
                }}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                testID="modalConfirmButton"
                style={styles.modalConfirmBtn}
                onPress={() => {
                  setModalVisible(false);
                  setModalText('');
                  showToast(
                    'success',
                    `Modal confirmed: "${modalText || 'empty'}"`,
                  );
                }}>
                <Text style={styles.modalConfirmText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {bottomSheetVisible && (
        <Modal
          transparent
          visible={bottomSheetVisible}
          onRequestClose={closeBottomSheet}>
          <TouchableOpacity
            style={styles.bottomSheetOverlay}
            activeOpacity={1}
            onPress={closeBottomSheet}>
            <Animated.View
              style={[
                styles.bottomSheetContent,
                {transform: [{translateY: slideAnim}]},
              ]}
              testID="bottomSheetContent">
              <View style={styles.bottomSheetHandle} />
              <Text style={styles.bottomSheetTitle}>Actions</Text>
              {['Edit Item', 'Share', 'Duplicate', 'Delete', 'Cancel'].map(
                (action, idx) => (
                  <TouchableOpacity
                    key={action}
                    testID={`bottomSheetAction_${idx}`}
                    style={[
                      styles.bottomSheetAction,
                      idx === 3 && styles.bottomSheetActionDanger,
                      idx === 4 && styles.bottomSheetActionCancel,
                    ]}
                    onPress={() => {
                      closeBottomSheet();
                      const type = idx === 3 ? 'error' : 'info';
                      showToast(type, `${action} selected`);
                    }}>
                    <Text
                      style={[
                        styles.bottomSheetActionText,
                        idx === 3 && styles.bottomSheetActionTextDanger,
                        idx === 4 && styles.bottomSheetActionTextCancel,
                      ]}>
                      {action}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </Animated.View>
          </TouchableOpacity>
        </Modal>
      )}

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF', padding: 16},
  title: {fontSize: 22, fontWeight: 'bold', color: '#333'},
  subtitle: {fontSize: 12, color: '#888', marginTop: 4, marginBottom: 16},
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  toastIcon: {fontSize: 18, marginRight: 8},
  toastText: {fontSize: 14, fontWeight: '500', flex: 1},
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
  demoBtn: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 14,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  demoBtnText: {fontSize: 15, fontWeight: '600', color: '#333'},
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  progressTrack: {
    flex: 1,
    height: 10,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {height: '100%', backgroundColor: '#4CAF50', borderRadius: 5},
  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    width: 40,
    textAlign: 'right',
  },
  countdownDisplay: {
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
  },
  countdownText: {fontSize: 48, fontWeight: 'bold', color: '#333'},
  spinner: {marginVertical: 16},
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  modalText: {fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 16},
  modalInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    marginBottom: 16,
  },
  modalActions: {flexDirection: 'row', justifyContent: 'flex-end', gap: 10},
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  modalCancelText: {fontWeight: '600', color: '#666'},
  modalConfirmBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#FCCA19',
  },
  modalConfirmText: {fontWeight: '600', color: '#333'},
  bottomSheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bottomSheetContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  bottomSheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  bottomSheetAction: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
  },
  bottomSheetActionDanger: {},
  bottomSheetActionCancel: {
    marginTop: 8,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
  },
  bottomSheetActionText: {fontSize: 16, color: '#333'},
  bottomSheetActionTextDanger: {color: '#C62828', fontWeight: '600'},
  bottomSheetActionTextCancel: {color: '#666', textAlign: 'center'},
  spacer: {height: 40},
});

export default AlertsDemo;
