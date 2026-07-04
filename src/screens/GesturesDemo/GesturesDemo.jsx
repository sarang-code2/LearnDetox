import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  Animated,
  TouchableOpacity,
  PanResponder,
  StyleSheet,
} from 'react-native';

const DRAGGABLE_SQUARES = [
  {id: '1', color: '#FCCA19', label: 'A'},
  {id: '2', color: '#4CAF50', label: 'B'},
  {id: '3', color: '#2196F3', label: 'C'},
];

const GesturesDemo = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [swipedItems, setSwipedItems] = useState([false, false, false, false]);
  const [lastGesture, setLastGesture] = useState('None yet');
  const [longPressed, setLongPressed] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [dragPositions, setDragPositions] = useState(
    DRAGGABLE_SQUARES.reduce((acc, s) => ({...acc, [s.id]: {x: 0, y: 0}}), {}),
  );
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const onRefresh = () => {
    setRefreshing(true);
    setLastGesture('Pull-to-Refresh triggered');
    setTimeout(() => setRefreshing(false), 1500);
  };

  const toggleSwipe = index => {
    const updated = [...swipedItems];
    updated[index] = !updated[index];
    setSwipedItems(updated);
    setLastGesture(`Swiped item ${index + 1}`);
  };

  const handlePinch = direction => {
    const scaleTo = direction === 'in' ? 1.5 : 0.8;
    Animated.spring(scaleAnim, {
      toValue: scaleTo,
      useNativeDriver: true,
    }).start();
    setLastGesture(`Pinch ${direction}`);
  };

  const handleLongPress = () => {
    setLongPressed(true);
    setLastGesture('Long press detected');
    setTimeout(() => setLongPressed(false), 1000);
  };

  const handleDoubleTap = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
    setLastGesture('Double tap detected');
  };

  const handleRotateRight = () => {
    const newRotation = rotation + 45;
    setRotation(newRotation);
    Animated.timing(rotateAnim, {
      toValue: newRotation,
      duration: 400,
      useNativeDriver: true,
    }).start();
    setLastGesture(`Rotated to ${newRotation}°`);
  };

  const handleRotateLeft = () => {
    const newRotation = rotation - 45;
    setRotation(newRotation);
    Animated.timing(rotateAnim, {
      toValue: newRotation,
      duration: 400,
      useNativeDriver: true,
    }).start();
    setLastGesture(`Rotated to ${newRotation}°`);
  };

  const createPanResponder = id =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        setLastGesture(`Dragging ${id} started`);
      },
      onPanResponderMove: (_, gestureState) => {
        setDragPositions(prev => ({
          ...prev,
          [id]: {
            x: prev[id].x + gestureState.dx * 0.02,
            y: prev[id].y + gestureState.dy * 0.02,
          },
        }));
      },
      onPanResponderRelease: () => {
        setLastGesture(`Dropped ${id}`);
      },
    });

  const panResponders = useRef(
    DRAGGABLE_SQUARES.reduce(
      (acc, s) => ({...acc, [s.id]: createPanResponder(s.id)}),
      {},
    ),
  ).current;

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [-360, 0, 360],
    outputRange: ['-360deg', '0deg', '360deg'],
  });

  return (
    <ScrollView
      style={styles.container}
      testID="gesturesScreen"
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          testID="pullToRefresh"
        />
      }>
      <Text style={styles.title}>Gesture & Touch Interactions</Text>
      <Text style={styles.subtitle}>
        Pull to refresh, swipe, long press, double tap, pinch, drag & drop,
        rotation
      </Text>

      <View style={styles.statusBox} testID="gestureStatus">
        <Text style={styles.statusLabel}>Last Gesture:</Text>
        <Text style={styles.statusValue} testID="lastGestureText">
          {lastGesture}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Scroll & Pull-to-Refresh</Text>
      <View style={styles.demoBox} testID="scrollDemo">
        <Text style={styles.demoText}>
          Pull down to refresh. The RefreshControl above handles this gesture.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Swipe / Tap</Text>
      {[1, 2, 3, 4].map(item => (
        <TouchableOpacity
          key={item}
          testID={`swipeItem_${item}`}
          style={[
            styles.swipeItem,
            swipedItems[item - 1] && styles.swipeItemActive,
          ]}
          onPress={() => toggleSwipe(item - 1)}
          activeOpacity={0.7}>
          <Text style={styles.swipeText}>
            Item {item} — tap to toggle state
          </Text>
          <Text style={styles.swipeArrow}>
            {swipedItems[item - 1] ? '✓ Done' : '→ Tap'}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Drag & Drop</Text>
      <Text style={styles.hintText}>
        Touch and drag the colored squares below
      </Text>
      <View style={styles.dragArea} testID="dragArea">
        {DRAGGABLE_SQUARES.map(square => {
          const pos = dragPositions[square.id];
          return (
            <Animated.View
              key={square.id}
              testID={`draggable_${square.id}`}
              style={[
                styles.draggableBox,
                {
                  backgroundColor: square.color,
                  transform: [{translateX: pos.x}, {translateY: pos.y}],
                },
              ]}
              {...panResponders[square.id].panHandlers}>
              <Text style={styles.draggableText}>{square.label}</Text>
            </Animated.View>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>Pinch-to-Zoom (Simulated)</Text>
      <View style={styles.pinchRow}>
        <TouchableOpacity
          testID="pinchInButton"
          style={styles.pinchBtn}
          onPress={() => handlePinch('in')}>
          <Text style={styles.pinchBtnText}>Zoom In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="pinchOutButton"
          style={styles.pinchBtn}
          onPress={() => handlePinch('out')}>
          <Text style={styles.pinchBtnText}>Zoom Out</Text>
        </TouchableOpacity>
      </View>
      <Animated.View
        style={[styles.zoomBox, {transform: [{scale: scaleAnim}]}]}>
        <Text style={styles.zoomText}>Animated Box</Text>
      </Animated.View>

      <Text style={styles.sectionTitle}>Rotation Gesture</Text>
      <View style={styles.pinchRow}>
        <TouchableOpacity
          testID="rotateLeftButton"
          style={styles.pinchBtn}
          onPress={handleRotateLeft}>
          <Text style={styles.pinchBtnText}>Rotate Left</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="rotateRightButton"
          style={styles.pinchBtn}
          onPress={handleRotateRight}>
          <Text style={styles.pinchBtnText}>Rotate Right</Text>
        </TouchableOpacity>
      </View>
      <Animated.View
        style={[
          styles.rotateBox,
          {transform: [{rotate: rotateInterpolation}]},
        ]}>
        <Text style={styles.rotateText}>{rotation}°</Text>
      </Animated.View>

      <Text style={styles.sectionTitle}>Long Press</Text>
      <TouchableOpacity
        testID="longPressTarget"
        style={[styles.longPressBox, longPressed && styles.longPressActive]}
        onLongPress={handleLongPress}
        activeOpacity={0.7}>
        <Text style={styles.longPressText}>
          {longPressed ? 'Long Pressed!' : 'Hold me down'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Double Tap (Tap to fade)</Text>
      <TouchableOpacity
        testID="doubleTapTarget"
        onPress={handleDoubleTap}
        activeOpacity={0.9}>
        <Animated.View style={[styles.doubleTapBox, {opacity: fadeAnim}]}>
          <Text style={styles.doubleTapText}>Tap rapidly to fade</Text>
        </Animated.View>
      </TouchableOpacity>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF', padding: 16},
  title: {fontSize: 22, fontWeight: 'bold', color: '#333'},
  subtitle: {fontSize: 12, color: '#888', marginTop: 4, marginBottom: 16},
  hintText: {fontSize: 12, color: '#888', marginBottom: 8},
  statusBox: {
    backgroundColor: '#FFF8E1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FCCA19',
  },
  statusLabel: {fontSize: 12, color: '#999', fontWeight: '600'},
  statusValue: {fontSize: 16, color: '#333', fontWeight: '500', marginTop: 2},
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
    paddingBottom: 4,
    borderBottomWidth: 2,
    borderBottomColor: '#FCCA19',
  },
  demoBox: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  demoText: {fontSize: 14, color: '#666', textAlign: 'center'},
  swipeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 14,
    marginBottom: 8,
  },
  swipeItemActive: {backgroundColor: '#E8F5E9'},
  swipeText: {fontSize: 14, color: '#333', flex: 1},
  swipeArrow: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FCCA19',
    marginLeft: 8,
  },
  dragArea: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    minHeight: 100,
    marginBottom: 8,
  },
  draggableBox: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  draggableText: {color: '#FFF', fontWeight: 'bold', fontSize: 18},
  pinchRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  pinchBtn: {
    backgroundColor: '#FCCA19',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  pinchBtnText: {fontWeight: '600', color: '#333'},
  zoomBox: {
    width: 100,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#FFD54F',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  zoomText: {fontWeight: '600', color: '#333'},
  rotateBox: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: '#CE93D8',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
  },
  rotateText: {color: '#FFF', fontWeight: '700', fontSize: 16},
  longPressBox: {
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  longPressActive: {backgroundColor: '#C8E6C9'},
  longPressText: {fontSize: 16, fontWeight: '600', color: '#333'},
  doubleTapBox: {
    backgroundColor: '#F3E5F5',
    borderRadius: 8,
    padding: 20,
    alignItems: 'center',
  },
  doubleTapText: {fontSize: 16, fontWeight: '600', color: '#333'},
  spacer: {height: 40},
});

export default GesturesDemo;
