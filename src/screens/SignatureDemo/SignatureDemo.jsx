import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  PanResponder,
  Alert,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Svg, {Path} from 'react-native-svg';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CANVAS_WIDTH = SCREEN_WIDTH - 32;
const CANVAS_HEIGHT = 200;

const PEN_COLORS = [
  '#333',
  '#F44336',
  '#2196F3',
  '#4CAF50',
  '#FF9800',
  '#9C27B0',
];
const PEN_WIDTHS = [2, 3, 5, 8];

const SignatureDemo = () => {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [penColor, setPenColor] = useState('#333');
  const [penWidth, setPenWidth] = useState(3);
  const [savedSignatures, setSavedSignatures] = useState([]);
  const isDrawing = useRef(false);
  const colorRef = useRef(penColor);
  const widthRef = useRef(penWidth);
  colorRef.current = penColor;
  widthRef.current = penWidth;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: evt => {
        const {locationX, locationY} = evt.nativeEvent;
        isDrawing.current = true;
        setCurrentPath([{x: locationX, y: locationY}]);
      },
      onPanResponderMove: evt => {
        if (!isDrawing.current) {
          return;
        }
        const {locationX, locationY} = evt.nativeEvent;
        setCurrentPath(prev => [...prev, {x: locationX, y: locationY}]);
      },
      onPanResponderRelease: () => {
        isDrawing.current = false;
        setCurrentPath(prev => {
          if (prev.length > 1) {
            setPaths(p => [
              ...p,
              {
                id: Date.now().toString(),
                points: prev,
                color: colorRef.current,
                width: widthRef.current,
              },
            ]);
          }
          return [];
        });
      },
    }),
  ).current;

  const buildPathD = points => {
    if (points.length < 2) {
      return '';
    }
    return 'M' + points.map(pt => `${pt.x},${pt.y}`).join(' L');
  };

  const clearCanvas = () => {
    setPaths([]);
    setCurrentPath([]);
  };

  const undoLastStroke = () => {
    setPaths(prev => prev.slice(0, -1));
  };

  const saveSignature = () => {
    if (paths.length === 0) {
      Alert.alert('Nothing to Save', 'Please draw a signature first.');
      return;
    }
    const newSig = {
      id: Date.now().toString(),
      strokes: paths.length,
      color: penColor,
      width: penWidth,
      savedAt: new Date().toLocaleString(),
    };
    setSavedSignatures(prev => [newSig, ...prev]);
    Alert.alert('Signature Saved', 'Saved at ' + newSig.savedAt);
    clearCanvas();
  };

  const deleteSignature = id => {
    Alert.alert('Delete Signature', 'Remove this saved signature?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () =>
          setSavedSignatures(prev => prev.filter(s => s.id !== id)),
      },
    ]);
  };

  return (
    <View style={styles.container} testID="signatureScreen">
      <Text style={styles.title}>Signature Pad</Text>
      <Text style={styles.subtitle}>
        Draw your signature by touching and dragging on the canvas below
      </Text>

      <Text style={styles.sectionTitle}>Pen Color</Text>
      <View style={styles.colorRow} testID="penColorSelector">
        {PEN_COLORS.map(c => (
          <TouchableOpacity
            key={c}
            testID={'penColor_' + c.replace('#', '')}
            style={[
              styles.swatch,
              {backgroundColor: c},
              penColor === c && styles.swatchSel,
            ]}
            onPress={() => setPenColor(c)}
          />
        ))}
      </View>

      <Text style={styles.sectionTitle}>Pen Width</Text>
      <View style={styles.widthRow} testID="penWidthSelector">
        {PEN_WIDTHS.map(w => (
          <TouchableOpacity
            key={w}
            testID={'penWidth_' + w}
            style={[styles.widthBtn, penWidth === w && styles.widthBtnSel]}
            onPress={() => setPenWidth(w)}>
            <View
              style={[
                styles.widthDot,
                {width: w * 2, height: w * 2, borderRadius: w},
              ]}
            />
            <Text
              style={[
                styles.widthLabel,
                penWidth === w && styles.widthLabelSel,
              ]}>
              {w}px
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Drawing Canvas</Text>
      <View
        testID="signatureCanvas"
        style={styles.canvas}
        {...panResponder.panHandlers}>
        <Svg
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}>
          {paths.map(p => (
            <Path
              key={p.id}
              d={buildPathD(p.points)}
              stroke={p.color}
              strokeWidth={p.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          ))}
          {currentPath.length > 0 && (
            <Path
              d={buildPathD(currentPath)}
              stroke={penColor}
              strokeWidth={penWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          )}
        </Svg>
        {paths.length === 0 && currentPath.length === 0 && (
          <Text style={styles.placeholder}>Draw here</Text>
        )}
      </View>

      <Text style={styles.status} testID="signatureStatus">
        Strokes: {paths.length} {currentPath.length > 0 ? '(Drawing...)' : ''}
      </Text>

      <View style={styles.actionRow}>
        <TouchableOpacity
          testID="undoStrokeButton"
          style={styles.actionBtn}
          onPress={undoLastStroke}>
          <Text style={styles.actionBtnText}>Undo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="clearCanvasButton"
          style={styles.actionBtn}
          onPress={clearCanvas}>
          <Text style={styles.actionBtnText}>Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="saveSignatureButton"
          style={[styles.actionBtn, styles.saveBtn]}
          onPress={saveSignature}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      {savedSignatures.length > 0 && (
        <View style={styles.savedSection}>
          <Text style={styles.sectionTitle}>
            Saved Signatures ({savedSignatures.length})
          </Text>
          {savedSignatures.map(sig => (
            <View
              key={sig.id}
              style={styles.savedItem}
              testID={'savedSignature_' + sig.id}>
              <View style={styles.savedInfo}>
                <Text style={styles.savedTime}>{sig.savedAt}</Text>
                <Text style={styles.savedDetail}>
                  {sig.strokes} stroke(s) | {sig.width}px
                </Text>
              </View>
              <TouchableOpacity
                testID={'deleteSignature_' + sig.id}
                style={styles.deleteBtn}
                onPress={() => deleteSignature(sig.id)}>
                <Text style={styles.deleteText}>X</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF', padding: 16},
  title: {fontSize: 22, fontWeight: 'bold', color: '#333'},
  subtitle: {fontSize: 12, color: '#888', marginTop: 4, marginBottom: 16},
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
    marginTop: 12,
    marginBottom: 6,
    paddingBottom: 3,
    borderBottomWidth: 2,
    borderBottomColor: '#FCCA19',
  },
  colorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingVertical: 8,
  },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  swatchSel: {borderColor: '#333'},
  widthRow: {flexDirection: 'row', gap: 10, paddingVertical: 8},
  widthBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  widthBtnSel: {backgroundColor: '#FCCA19', borderColor: '#FCCA19'},
  widthDot: {backgroundColor: '#333'},
  widthLabel: {fontSize: 12, color: '#666', fontWeight: '500'},
  widthLabelSel: {color: '#333', fontWeight: '600'},
  canvas: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    borderWidth: 2,
    borderColor: '#DDD',
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 8,
  },
  placeholder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    textAlign: 'center',
    textAlignVertical: 'center',
    color: '#CCC',
    fontSize: 18,
    lineHeight: CANVAS_HEIGHT,
  },
  status: {fontSize: 12, color: '#888', textAlign: 'center', marginBottom: 8},
  actionRow: {flexDirection: 'row', gap: 10, marginBottom: 16},
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  actionBtnText: {fontWeight: '600', color: '#333'},
  saveBtn: {backgroundColor: '#4CAF50', borderColor: '#4CAF50'},
  saveBtnText: {fontWeight: '600', color: '#FFF'},
  savedSection: {marginTop: 8},
  savedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  savedInfo: {flex: 1},
  savedTime: {fontSize: 13, fontWeight: '600', color: '#333'},
  savedDetail: {fontSize: 11, color: '#888', marginTop: 2},
  deleteBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFCDD2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {color: '#C62828', fontWeight: 'bold', fontSize: 12},
});

export default SignatureDemo;
