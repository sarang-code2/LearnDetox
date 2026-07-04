import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const EVENT_COLORS = [
  '#FCCA19',
  '#4CAF50',
  '#2196F3',
  '#FF5722',
  '#9C27B0',
  '#E91E63',
];
const STORAGE_KEY = 'calendar_events';

const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
const formatDateKey = (year, month, day) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(
    2,
    '0',
  )}`;
const CalendarDemo = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [events, setEvents] = useState({});
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventColor, setNewEventColor] = useState(EVENT_COLORS[0]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (selectedDateKey && events[selectedDateKey]) {
    }
  }, [events, selectedDateKey]);

  const loadEvents = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        setEvents(JSON.parse(raw));
      }
    } catch {}
  };

  const saveEvents = async newEvents => {
    setEvents(newEvents);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
  };

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
    const t = new Date();
    const key = formatDateKey(t.getFullYear(), t.getMonth(), t.getDate());
    setSelectedDate(t.getDate());
    setSelectedDateKey(key);
  };

  const handleDayPress = day => {
    const key = formatDateKey(year, month, day);
    setSelectedDate(day);
    setSelectedDateKey(key);
  };

  const addEvent = () => {
    if (!newEventTitle.trim()) {
      Alert.alert('Validation', 'Please enter an event title.');
      return;
    }
    if (!selectedDateKey) {
      Alert.alert('Validation', 'Please select a date first.');
      return;
    }
    const updated = {...events};
    if (!updated[selectedDateKey]) {
      updated[selectedDateKey] = [];
    }
    updated[selectedDateKey] = [
      ...updated[selectedDateKey],
      {
        id: Date.now().toString(),
        title: newEventTitle.trim(),
        color: newEventColor,
      },
    ];
    saveEvents(updated);
    setNewEventTitle('');
  };

  const deleteEvent = (dateKey, eventId) => {
    Alert.alert('Delete Event', 'Are you sure?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const updated = {...events};
          if (updated[dateKey]) {
            updated[dateKey] = updated[dateKey].filter(e => e.id !== eventId);
            if (updated[dateKey].length === 0) {
              delete updated[dateKey];
            }
          }
          saveEvents(updated);
        },
      },
    ]);
  };

  const getEventsForDate = dateKey => events[dateKey] || [];

  const renderWeekdayHeaders = () => (
    <View style={styles.weekdayRow} testID="weekdayHeaders">
      {DAYS_OF_WEEK.map(day => (
        <View key={day} style={styles.weekdayCell}>
          <Text style={styles.weekdayText}>{day}</Text>
        </View>
      ))}
    </View>
  );

  const renderDayGrid = () => {
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const todayKey = formatDateKey(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
    );
    const cells = [];

    for (let i = 0; i < firstDay; i++) {
      cells.push(<View key={`empty-${i}`} style={styles.dayCell} />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = formatDateKey(year, month, day);
      const dayEvents = getEventsForDate(dateKey);
      const isSelected = day === selectedDate;
      const isTodayDate = dateKey === todayKey;

      cells.push(
        <TouchableOpacity
          key={dateKey}
          testID={`calendarDay_${day}`}
          style={[
            styles.dayCell,
            isSelected && styles.dayCellSelected,
            isTodayDate && styles.dayCellToday,
          ]}
          onPress={() => handleDayPress(day)}
          activeOpacity={0.7}>
          <Text
            style={[
              styles.dayText,
              isSelected && styles.dayTextSelected,
              isTodayDate && styles.dayTextToday,
            ]}>
            {day}
          </Text>
          {dayEvents.length > 0 && (
            <View style={styles.eventDots} testID={`eventDots_${day}`}>
              {dayEvents.slice(0, 3).map((evt, idx) => (
                <View
                  key={evt.id}
                  style={[styles.eventDot, {backgroundColor: evt.color}]}
                />
              ))}
              {dayEvents.length > 3 && (
                <Text style={styles.moreDot}>+{dayEvents.length - 3}</Text>
              )}
            </View>
          )}
        </TouchableOpacity>,
      );
    }

    const totalCells = Math.ceil(cells.length / 7) * 7;
    while (cells.length < totalCells) {
      cells.push(
        <View key={`empty-end-${cells.length}`} style={styles.dayCell} />,
      );
    }

    const rows = [];
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(
        <View key={`row-${i}`} style={styles.weekRow}>
          {cells.slice(i, i + 7)}
        </View>,
      );
    }

    return <View testID="calendarGrid">{rows}</View>;
  };

  const selectedEvents = selectedDateKey
    ? getEventsForDate(selectedDateKey)
    : [];

  return (
    <ScrollView style={styles.container} testID="calendarScreen">
      <View style={styles.navigationRow}>
        <TouchableOpacity
          testID="prevMonthButton"
          onPress={goToPrevMonth}
          style={styles.navBtn}>
          <Text style={styles.navBtnText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.monthTitle} testID="calendarMonthTitle">
          {MONTHS[month]} {year}
        </Text>
        <TouchableOpacity
          testID="nextMonthButton"
          onPress={goToNextMonth}
          style={styles.navBtn}>
          <Text style={styles.navBtnText}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        testID="todayButton"
        style={styles.todayBtn}
        onPress={goToToday}>
        <Text style={styles.todayBtnText}>Today</Text>
      </TouchableOpacity>

      {renderWeekdayHeaders()}
      {renderDayGrid()}

      <View style={styles.eventsSection}>
        <Text style={styles.sectionTitle}>
          {selectedDateKey ? `Events for ${selectedDateKey}` : 'Select a date'}
        </Text>

        {selectedDateKey && (
          <View style={styles.addEventRow}>
            <TextInput
              testID="eventTitleInput"
              style={styles.eventInput}
              placeholder="Event title..."
              placeholderTextColor="#C8C8C8"
              value={newEventTitle}
              onChangeText={setNewEventTitle}
            />
            <TouchableOpacity
              testID="addEventButton"
              style={styles.addEventBtn}
              onPress={addEvent}>
              <Text style={styles.addEventBtnText}>Add</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.colorPicker} testID="eventColorPicker">
          {EVENT_COLORS.map(color => (
            <TouchableOpacity
              key={color}
              testID={`eventColor_${color.replace('#', '')}`}
              style={[
                styles.colorSwatch,
                {backgroundColor: color},
                newEventColor === color && styles.colorSwatchSelected,
              ]}
              onPress={() => setNewEventColor(color)}
            />
          ))}
        </View>

        {selectedEvents.length === 0 ? (
          <View style={styles.emptyEvents} testID="emptyEventsMessage">
            <Text style={styles.emptyEventsText}>No events for this date</Text>
          </View>
        ) : (
          selectedEvents.map((evt, idx) => (
            <View
              key={evt.id}
              testID={`eventItem_${idx}`}
              style={[styles.eventItem, {borderLeftColor: evt.color}]}>
              <View
                style={[styles.eventColorDot, {backgroundColor: evt.color}]}
              />
              <Text style={styles.eventTitle}>{evt.title}</Text>
              <TouchableOpacity
                testID={`deleteEvent_${idx}`}
                style={styles.deleteEventBtn}
                onPress={() => deleteEvent(selectedDateKey, evt.id)}>
                <Text style={styles.deleteEventText}>✕</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <Text style={styles.eventStats} testID="eventStats">
          Total events: {Object.values(events).flat().length}
        </Text>
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 12,
  },
  navigationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  navBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navBtnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  monthTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  todayBtn: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 6,
    backgroundColor: '#FCCA19',
    borderRadius: 16,
    marginBottom: 8,
  },
  todayBtnText: {
    fontWeight: '600',
    color: '#333',
    fontSize: 13,
  },
  weekdayRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 4,
    marginBottom: 4,
  },
  weekdayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  weekdayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
  },
  weekRow: {
    flexDirection: 'row',
  },
  dayCell: {
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
    borderRadius: 8,
  },
  dayCellSelected: {
    backgroundColor: '#FCCA19',
  },
  dayCellToday: {
    borderWidth: 2,
    borderColor: '#FCCA19',
  },
  dayText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  dayTextSelected: {
    color: '#333',
    fontWeight: '700',
  },
  dayTextToday: {
    fontWeight: '700',
  },
  eventDots: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 2,
  },
  eventDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
  },
  moreDot: {
    fontSize: 7,
    color: '#888',
    fontWeight: '600',
  },
  eventsSection: {
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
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
  addEventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  eventInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  addEventBtn: {
    backgroundColor: '#FCCA19',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addEventBtnText: {
    fontWeight: '600',
    color: '#333',
  },
  colorPicker: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  colorSwatch: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  colorSwatchSelected: {
    borderWidth: 3,
    borderColor: '#333',
  },
  emptyEvents: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
  },
  emptyEventsText: {
    color: '#999',
    fontSize: 14,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 6,
    borderLeftWidth: 4,
  },
  eventColorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  eventTitle: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  deleteEventBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFCDD2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteEventText: {
    color: '#C62828',
    fontWeight: 'bold',
    fontSize: 12,
  },
  eventStats: {
    textAlign: 'center',
    color: '#AAA',
    fontSize: 12,
    marginTop: 8,
  },
  spacer: {
    height: 40,
  },
});

export default CalendarDemo;
