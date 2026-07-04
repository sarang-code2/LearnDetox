import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const COL_COUNT = 3;
const GRID_SIZE = (SCREEN_WIDTH - 32 - (COL_COUNT - 1) * 6) / COL_COUNT;

const INITIAL_DATA = Array.from({length: 30}, (_, i) => ({
  id: String(i + 1),
  name: `Item ${i + 1}`,
  description: `This is the description for item ${i + 1}.`,
}));

const SECTION_DATA = [
  {
    title: 'Fruits',
    data: ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape'],
  },
  {
    title: 'Vegetables',
    data: ['Asparagus', 'Broccoli', 'Carrot', 'Daikon', 'Eggplant'],
  },
  {title: 'Dairy', data: ['Milk', 'Yogurt', 'Cheese', 'Butter', 'Cream']},
  {title: 'Grains', data: ['Rice', 'Wheat', 'Oats', 'Barley', 'Quinoa']},
];

const CAROUSEL_DATA = Array.from({length: 10}, (_, i) => ({
  id: String(i + 1),
  title: `Slide ${i + 1}`,
  color: [
    '#FCCA19',
    '#4CAF50',
    '#2196F3',
    '#FF5722',
    '#9C27B0',
    '#E91E63',
    '#00BCD4',
    '#FF9800',
    '#795548',
    '#607D8B',
  ][i],
}));

const EXPANDABLE_DATA = [
  {
    id: '1',
    title: 'Getting Started',
    content:
      'Learn how to set up Detox in your project. Install the CLI and configure your first test.',
  },
  {
    id: '2',
    title: 'Matchers',
    content:
      'Use matchers like by.id(), by.text(), by.label() to find elements on screen.',
  },
  {
    id: '3',
    title: 'Actions',
    content:
      'Perform actions like tap(), typeText(), scrollTo(), swipe() on matched elements.',
  },
  {
    id: '4',
    title: 'Assertions',
    content:
      'Use expect() with toExist(), toBeVisible(), toHaveText() to verify state.',
  },
  {
    id: '5',
    title: 'Mocking',
    content:
      'Mock network requests and device features to create deterministic test environments.',
  },
];

const ListsDemo = () => {
  const [data] = useState(INITIAL_DATA);
  const [search, setSearch] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [deletedItems, setDeletedItems] = useState(new Set());
  const [loadMoreCount, setLoadMoreCount] = useState(10);
  const [viewMode, setViewMode] = useState('list');
  const [expandedIds, setExpandedIds] = useState(new Set());
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [selectedSections, setSelectedSections] = useState(new Set());

  const filteredData = data.filter(
    item =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      !deletedItems.has(item.id),
  );
  const visibleData = filteredData.slice(0, loadMoreCount);

  const toggleSelect = id => {
    const updated = new Set(selectedItems);
    updated.has(id) ? updated.delete(id) : updated.add(id);
    setSelectedItems(updated);
  };

  const deleteItem = id => {
    Alert.alert('Delete Item', `Delete ${data.find(d => d.id === id)?.name}?`, [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const updated = new Set(deletedItems);
          updated.add(id);
          setDeletedItems(updated);
          const sel = new Set(selectedItems);
          sel.delete(id);
          setSelectedItems(sel);
        },
      },
    ]);
  };

  const loadMore = () =>
    setLoadMoreCount(prev => Math.min(prev + 10, filteredData.length));

  const toggleExpand = id => {
    const updated = new Set(expandedIds);
    updated.has(id) ? updated.delete(id) : updated.add(id);
    setExpandedIds(updated);
  };

  const renderListItem = ({item}) => {
    const selected = selectedItems.has(item.id);
    return (
      <TouchableOpacity
        testID={`listItem_${item.id}`}
        style={[styles.listItem, selected && styles.listItemSelected]}
        onPress={() =>
          multiSelectMode ? toggleSelect(item.id) : toggleSelect(item.id)
        }
        onLongPress={() => deleteItem(item.id)}
        activeOpacity={0.7}>
        {multiSelectMode && (
          <View
            style={[
              styles.checkCircle,
              selected && styles.checkCircleSelected,
            ]}>
            {selected && <Text style={styles.checkMark}>✓</Text>}
          </View>
        )}
        <View style={styles.listItemContent}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDesc}>{item.description}</Text>
        </View>
        <TouchableOpacity
          testID={`deleteBtn_${item.id}`}
          style={styles.deleteBtn}
          onPress={() => deleteItem(item.id)}>
          <Text style={styles.deleteBtnText}>✕</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const renderGridItem = ({item}) => (
    <TouchableOpacity
      testID={`gridItem_${item.id}`}
      style={[
        styles.gridItem,
        selectedItems.has(item.id) && styles.gridItemSelected,
      ]}
      onPress={() => toggleSelect(item.id)}
      onLongPress={() => deleteItem(item.id)}>
      <Text style={styles.gridItemText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderCarouselItem = ({item}) => (
    <View
      testID={`carouselItem_${item.id}`}
      style={[styles.carouselItem, {backgroundColor: item.color}]}>
      <Text style={styles.carouselItemText}>{item.title}</Text>
    </View>
  );

  const renderExpandableItem = item => {
    const expanded = expandedIds.has(item.id);
    return (
      <View key={item.id} style={styles.expandableItem}>
        <TouchableOpacity
          testID={`expandableHeader_${item.id}`}
          style={styles.expandableHeader}
          onPress={() => toggleExpand(item.id)}>
          <Text style={styles.expandableTitle}>{item.title}</Text>
          <Text style={styles.expandableArrow}>{expanded ? '▼' : '▶'}</Text>
        </TouchableOpacity>
        {expanded && (
          <View
            style={styles.expandableContent}
            testID={`expandableContent_${item.id}`}>
            <Text style={styles.expandableText}>{item.content}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <ScrollView
      style={styles.container}
      testID="listsScreen"
      nestedScrollEnabled
      keyboardShouldPersistTaps="handled">
      <TextInput
        testID="searchInput"
        style={styles.searchInput}
        placeholder="Search items..."
        placeholderTextColor="#C8C8C8"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.viewToggle}>
        <TouchableOpacity
          testID="listViewButton"
          style={[
            styles.viewToggleBtn,
            viewMode === 'list' && styles.viewToggleActive,
          ]}
          onPress={() => setViewMode('list')}>
          <Text
            style={[
              styles.viewToggleText,
              viewMode === 'list' && styles.viewToggleTextActive,
            ]}>
            List
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="gridViewButton"
          style={[
            styles.viewToggleBtn,
            viewMode === 'grid' && styles.viewToggleActive,
          ]}
          onPress={() => setViewMode('grid')}>
          <Text
            style={[
              styles.viewToggleText,
              viewMode === 'grid' && styles.viewToggleTextActive,
            ]}>
            Grid
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          testID="multiSelectToggle"
          style={[
            styles.viewToggleBtn,
            multiSelectMode && styles.viewToggleActive,
          ]}
          onPress={() => setMultiSelectMode(!multiSelectMode)}>
          <Text
            style={[
              styles.viewToggleText,
              multiSelectMode && styles.viewToggleTextActive,
            ]}>
            {multiSelectMode ? 'Multi: ON' : 'Multi'}
          </Text>
        </TouchableOpacity>
      </View>

      {multiSelectMode && selectedItems.size > 0 && (
        <View style={styles.multiSelectBanner} testID="multiSelectBanner">
          <Text style={styles.multiSelectText}>
            {selectedItems.size} item(s) selected
          </Text>
        </View>
      )}

      {viewMode === 'grid' ? (
        <View>
          {visibleData.length === 0 ? (
            <View style={styles.emptyState} testID="emptyState">
              <Text style={styles.emptyStateText}>No items found</Text>
            </View>
          ) : (
            <View style={styles.gridContainer}>
              {visibleData.map(item => renderGridItem({item}))}
            </View>
          )}
          {loadMoreCount < filteredData.length && (
            <TouchableOpacity
              testID="loadMoreButton"
              style={styles.loadMoreBtn}
              onPress={loadMore}>
              <Text style={styles.loadMoreText}>Load More</Text>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <View>
          {visibleData.length === 0 ? (
            <View style={styles.emptyState} testID="emptyState">
              <Text style={styles.emptyStateText}>No items found</Text>
            </View>
          ) : (
            visibleData.map(item => renderListItem({item}))
          )}
          {loadMoreCount < filteredData.length && (
            <TouchableOpacity
              testID="loadMoreButton"
              style={styles.loadMoreBtn}
              onPress={loadMore}>
              <Text style={styles.loadMoreText}>Load More</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <Text style={styles.sectionTitle}>Carousel (Horizontal FlatList)</Text>
      <View style={styles.carouselSection}>
        <FlatList
          testID="carouselList"
          data={CAROUSEL_DATA}
          renderItem={renderCarouselItem}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
        />
      </View>

      <Text style={styles.sectionTitle}>Expandable / Accordion</Text>
      <View style={styles.expandableSection}>
        {EXPANDABLE_DATA.map(renderExpandableItem)}
      </View>

      <Text style={styles.sectionTitle}>SectionList</Text>
      <View>
        {SECTION_DATA.map(section => (
          <View key={section.title}>
            <View
              style={styles.sectionHeader}
              testID={`sectionHeader_${section.title}`}>
              <Text style={styles.sectionHeaderText}>{section.title}</Text>
            </View>
            {section.data.map((item, idx) => {
              const sectionKey = `${section.title}_${item}`;
              const isSelected = selectedSections.has(sectionKey);
              return (
                <TouchableOpacity
                  key={sectionKey}
                  style={[
                    styles.sectionItem,
                    isSelected && styles.sectionItemSelected,
                  ]}
                  testID={`sectionItem_${item}`}
                  onPress={() => {
                    const updated = new Set(selectedSections);
                    updated.has(sectionKey)
                      ? updated.delete(sectionKey)
                      : updated.add(sectionKey);
                    setSelectedSections(updated);
                  }}>
                  <Text
                    style={[
                      styles.sectionItemText,
                      isSelected && styles.sectionItemTextSelected,
                    ]}>
                    {item}
                  </Text>
                  {isSelected && <Text style={styles.sectionCheck}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#FFF', padding: 16},
  searchInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#FAFAFA',
    marginBottom: 8,
  },
  viewToggle: {flexDirection: 'row', gap: 6, marginBottom: 8},
  viewToggleBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#DDD',
  },
  viewToggleActive: {backgroundColor: '#FCCA19', borderColor: '#FCCA19'},
  viewToggleText: {fontSize: 13, color: '#666', fontWeight: '500'},
  viewToggleTextActive: {color: '#333', fontWeight: '600'},
  multiSelectBanner: {
    backgroundColor: '#FFF8E1',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  multiSelectText: {fontSize: 13, fontWeight: '600', color: '#333'},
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
  emptyState: {padding: 20, alignItems: 'center'},
  emptyStateText: {fontSize: 14, color: '#999'},
  gridContainer: {flexDirection: 'row', flexWrap: 'wrap', gap: 6},
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
  },
  listItemSelected: {
    backgroundColor: '#FFF8E1',
    borderLeftWidth: 3,
    borderLeftColor: '#FCCA19',
  },
  listItemContent: {flex: 1},
  itemName: {fontSize: 15, fontWeight: '600', color: '#333'},
  itemDesc: {fontSize: 12, color: '#888', marginTop: 2},
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkCircleSelected: {borderColor: '#FCCA19', backgroundColor: '#FCCA19'},
  checkMark: {color: '#333', fontSize: 12, fontWeight: 'bold'},
  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFCDD2',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  deleteBtnText: {color: '#C62828', fontWeight: 'bold', fontSize: 14},
  gridRow: {gap: 6, marginBottom: 6},
  gridItem: {
    width: GRID_SIZE,
    height: GRID_SIZE,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  gridItemSelected: {backgroundColor: '#FFF8E1', borderColor: '#FCCA19'},
  gridItemText: {fontSize: 13, fontWeight: '600', color: '#333'},
  loadMoreBtn: {
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    marginTop: 6,
  },
  loadMoreText: {color: '#FCCA19', fontWeight: '600'},
  carouselSection: {marginBottom: 8, height: 100},
  carouselContent: {gap: 10, paddingRight: 16},
  carouselItem: {
    width: 120,
    height: 80,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselItemText: {color: '#FFF', fontWeight: '700', fontSize: 14},
  expandableSection: {marginBottom: 8},
  expandableItem: {
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 8,
    marginBottom: 4,
    overflow: 'hidden',
  },
  expandableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9F9F9',
  },
  expandableTitle: {fontSize: 14, fontWeight: '600', color: '#333'},
  expandableArrow: {fontSize: 12, color: '#888'},
  expandableContent: {padding: 12, backgroundColor: '#FFF'},
  expandableText: {fontSize: 13, color: '#666', lineHeight: 18},
  sectionHeader: {backgroundColor: '#FCCA19', padding: 8, borderRadius: 6},
  sectionHeaderText: {fontWeight: '700', color: '#333'},
  sectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEE',
  },
  sectionItemSelected: {backgroundColor: '#FFF8E1'},
  sectionItemText: {fontSize: 14, color: '#333'},
  sectionItemTextSelected: {fontWeight: '600'},
  sectionCheck: {fontSize: 14, color: '#FCCA19', fontWeight: 'bold'},
});

export default ListsDemo;
