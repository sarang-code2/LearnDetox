import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
  StyleSheet,
  Dimensions,
  TextInput,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const COL_COUNT = 3;
const ITEM_SIZE = (SCREEN_WIDTH - 32 - (COL_COUNT - 1) * 6) / COL_COUNT;

const PLACEHOLDER_IMAGES = [
  {id: '1', color: '#FFCDD2', label: 'Sunset'},
  {id: '2', color: '#C8E6C9', label: 'Forest'},
  {id: '3', color: '#BBDEFB', label: 'Ocean'},
  {id: '4', color: '#FFF9C4', label: 'Desert'},
  {id: '5', color: '#E1BEE7', label: 'Lavender'},
  {id: '6', color: '#FFE0B2', label: 'Autumn'},
  {id: '7', color: '#B2DFDB', label: 'River'},
  {id: '8', color: '#F8BBD0', label: 'Blossom'},
  {id: '9', color: '#D7CCC8', label: 'Mountain'},
];

const FILES = [
  {id: '1', name: 'report.pdf', size: '2.4 MB', type: 'pdf'},
  {id: '2', name: 'photo.jpeg', size: '1.1 MB', type: 'image'},
  {id: '3', name: 'notes.txt', size: '0.2 MB', type: 'text'},
  {id: '4', name: 'video.mp4', size: '15.8 MB', type: 'video'},
  {id: '5', name: 'archive.zip', size: '4.6 MB', type: 'archive'},
];

const MediaDemo = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePickImage = () => {
    Alert.alert('Image Source', 'Choose an image source', [
      {
        text: 'Camera',
        onPress: () => Alert.alert('Camera', 'Camera opened (simulated)'),
      },
      {
        text: 'Gallery',
        onPress: () => Alert.alert('Gallery', 'Gallery opened (simulated)'),
      },
      {text: 'Cancel', style: 'cancel'},
    ]);
  };

  const handleImagePress = img => {
    setSelectedImage(img);
    setZoomLevel(1);
  };

  const simulateUpload = () => {
    if (isUploading) {
      return;
    }
    setIsUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          Alert.alert(
            'Upload Complete',
            'File has been uploaded successfully!',
          );
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 0.5));

  const filteredFiles = FILES.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderGalleryItem = ({item}) => (
    <TouchableOpacity
      testID={`galleryImage_${item.id}`}
      style={styles.galleryItem}
      onPress={() => handleImagePress(item)}
      activeOpacity={0.7}>
      <View style={[styles.galleryPlaceholder, {backgroundColor: item.color}]}>
        <Text style={styles.galleryPlaceholderText}>{item.label}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} testID="mediaScreen">
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Image Picker Simulation</Text>
        <TouchableOpacity
          testID="pickImageButton"
          style={styles.pickBtn}
          onPress={handlePickImage}>
          <Text style={styles.pickBtnIcon}>📷</Text>
          <Text style={styles.pickBtnText}>Pick Image</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Gallery Grid</Text>
        <FlatList
          testID="galleryGrid"
          data={PLACEHOLDER_IMAGES}
          renderItem={renderGalleryItem}
          keyExtractor={item => item.id}
          numColumns={COL_COUNT}
          scrollEnabled={false}
          columnWrapperStyle={styles.galleryRow}
        />

        {selectedImage && (
          <View style={styles.imagePreview} testID="imagePreview">
            <Text style={styles.previewLabel}>
              Preview: {selectedImage.label}
            </Text>
            <View
              style={[
                styles.previewBox,
                {backgroundColor: selectedImage.color},
              ]}>
              <Text
                style={[styles.previewText, {transform: [{scale: zoomLevel}]}]}>
                {selectedImage.label}
              </Text>
            </View>
            <View style={styles.zoomControls}>
              <TouchableOpacity
                testID="zoomOutButton"
                style={styles.zoomBtn}
                onPress={handleZoomOut}>
                <Text style={styles.zoomBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.zoomLabel} testID="zoomLevel">
                {Math.round(zoomLevel * 100)}%
              </Text>
              <TouchableOpacity
                testID="zoomInButton"
                style={styles.zoomBtn}
                onPress={handleZoomIn}>
                <Text style={styles.zoomBtnText}>+</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              testID="closePreviewButton"
              style={styles.closePreviewBtn}
              onPress={() => setSelectedImage(null)}>
              <Text style={styles.closePreviewText}>Close Preview</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>File Upload Simulation</Text>

        <TextInput
          testID="fileSearchInput"
          style={styles.searchInput}
          placeholder="Search files..."
          placeholderTextColor="#C8C8C8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {filteredFiles.map(file => (
          <View
            key={file.id}
            style={styles.fileItem}
            testID={`fileItem_${file.id}`}>
            <View style={styles.fileIcon}>
              <Text style={styles.fileIconText}>
                {file.type === 'pdf'
                  ? '📄'
                  : file.type === 'image'
                  ? '🖼'
                  : file.type === 'text'
                  ? '📝'
                  : file.type === 'video'
                  ? '🎬'
                  : '📦'}
              </Text>
            </View>
            <View style={styles.fileInfo}>
              <Text style={styles.fileName}>{file.name}</Text>
              <Text style={styles.fileSize}>{file.size}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          testID="uploadButton"
          style={[styles.uploadBtn, isUploading && styles.uploadBtnDisabled]}
          onPress={simulateUpload}
          disabled={isUploading}
          activeOpacity={0.7}>
          <Text style={styles.uploadBtnText}>
            {isUploading ? 'Uploading...' : 'Simulate Upload'}
          </Text>
        </TouchableOpacity>

        {(isUploading || uploadProgress === 100) && (
          <View style={styles.progressContainer} testID="uploadProgressBar">
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  {width: `${uploadProgress}%`},
                  uploadProgress === 100 && styles.progressComplete,
                ]}
              />
            </View>
            <Text style={styles.progressText} testID="uploadProgressText">
              {uploadProgress}%
            </Text>
          </View>
        )}
      </View>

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
  section: {
    marginBottom: 24,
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
  pickBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 16,
    borderWidth: 2,
    borderColor: '#DDD',
    borderStyle: 'dashed',
  },
  pickBtnIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  pickBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  galleryRow: {
    gap: 6,
    marginBottom: 6,
  },
  galleryItem: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: 8,
    overflow: 'hidden',
  },
  galleryPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  galleryPlaceholderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
  },
  imagePreview: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    alignItems: 'center',
  },
  previewLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  previewBox: {
    width: 120,
    height: 120,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  previewText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  zoomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 12,
  },
  zoomBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FCCA19',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  zoomLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    width: 60,
    textAlign: 'center',
  },
  closePreviewBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  closePreviewText: {
    fontWeight: '600',
    color: '#666',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
    marginBottom: 10,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
  },
  fileIcon: {
    marginRight: 12,
  },
  fileIconText: {
    fontSize: 24,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  fileSize: {
    fontSize: 12,
    color: '#888',
    marginTop: 1,
  },
  uploadBtn: {
    marginTop: 12,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  uploadBtnDisabled: {
    backgroundColor: '#A5D6A7',
  },
  uploadBtnText: {
    fontWeight: '600',
    color: '#FFF',
    fontSize: 16,
  },
  progressContainer: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressTrack: {
    flex: 1,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  progressComplete: {
    backgroundColor: '#2E7D32',
  },
  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    width: 40,
    textAlign: 'right',
  },
  spacer: {
    height: 40,
  },
});

export default MediaDemo;
