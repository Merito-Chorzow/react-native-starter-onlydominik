import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Alert, PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

function App() {
  const [screen, setScreen] = useState('list');
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [networkError, setNetworkError] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(response => response.json())
      .then(data => {
        const loaded = data.map(item => ({
          id: item.id,
          title: item.title,
          description: item.body,
          date: new Date().toLocaleDateString(),
          location: null
        }));
        setNotes(loaded);
        setNetworkError(false);
      })
      .catch(error => {
        console.log('Network error loading notes:', error);
        setNotes([]);
        setNetworkError(true);
      });
  }, []);

  const getLocation = async () => {
    try {
      setLoading(true);
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Error', 'Location permission denied');
          setLoading(false);
          return;
        }
      }
      Geolocation.getCurrentPosition(
        position => {
          setLocation({
            lat: position.coords.latitude.toFixed(6),
            lon: position.coords.longitude.toFixed(6)
          });
          setLoading(false);
          Alert.alert('Success', 'Location retrieved');
        },
        error => {
          Alert.alert('Error', error.message);
          setLoading(false);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    } catch (err) {
      Alert.alert('Error', 'Failed to get location');
      setLoading(false);
    }
  };

  const saveNote = () => {
    if (editingNote) {
      const updated = notes.map(note =>
        note.id === editingNote.id
          ? { ...note, title: title, description: description, location: location }
          : note
      );
      setNotes(updated);
      setEditingNote(null);
    } else {
      const newNote = {
        id: Date.now(),
        title: title,
        description: description,
        date: new Date().toLocaleDateString(),
        location: location
      };
      setNotes([...notes, newNote]);
    }
    setTitle('');
    setDescription('');
    setLocation(null);
    setScreen('list');
  };

  const startEdit = (note) => {
    setEditingNote(note);
    setTitle(note.title);
    setDescription(note.description);
    setLocation(note.location);
    setScreen('add');
  };

  if (screen === 'list') {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Notes List</Text>
        {networkError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Network error: Unable to load notes from server</Text>
          </View>
        )}
        <FlatList
          data={notes}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.noteItem}
              onPress={() => {
                setSelectedNote(item);
                setScreen('details');
              }}
              accessible={true}
              accessibilityLabel={`Note: ${item.title}`}
              accessibilityHint="Tap to view note details"
            >
              <Text style={styles.noteTitle}>{item.title}</Text>
              <View style={styles.noteRow}>
                <Text style={styles.noteDate}>{item.date}</Text>
                {item.location && <Text style={styles.gpsTag}>GPS</Text>}
              </View>
            </TouchableOpacity>
          )}
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setEditingNote(null);
            setTitle('');
            setDescription('');
            setLocation(null);
            setScreen('add');
          }}
          accessible={true}
          accessibilityLabel="Add note"
          accessibilityHint="Tap to create a new note"
        >
          <Text style={styles.buttonText}>Add Note</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'details') {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Note Details</Text>
        <View style={styles.detailsBox}>
          <Text style={styles.noteTitle}>{selectedNote.title}</Text>
          <Text style={styles.detailsText}>{selectedNote.description}</Text>
          <Text style={styles.detailsDate}>Date: {selectedNote.date}</Text>
          {selectedNote.location && (
            <Text style={styles.detailsLocation}>
              Location: {selectedNote.location.lat}, {selectedNote.location.lon}
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => startEdit(selectedNote)}
          accessible={true}
          accessibilityLabel="Edit note"
          accessibilityHint="Tap to edit this note"
        >
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <View style={styles.spacer} />
        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen('list')}
          accessible={true}
          accessibilityLabel="Back to list"
          accessibilityHint="Tap to return to notes list"
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'add') {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>{editingNote ? 'Edit Note' : 'Add Note'}</Text>
        <TextInput
          style={styles.input}
          placeholder="Title"
          value={title}
          onChangeText={setTitle}
          accessible={true}
          accessibilityLabel="Note title"
          accessibilityHint="Enter note title"
        />
        <TextInput
          style={styles.input}
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          accessible={true}
          accessibilityLabel="Note description"
          accessibilityHint="Enter note description"
        />
        <TouchableOpacity
          style={[styles.button, styles.locationButton]}
          onPress={getLocation}
          disabled={loading}
          accessible={true}
          accessibilityLabel="Get location"
          accessibilityHint="Tap to retrieve GPS location"
        >
          <Text style={styles.buttonText}>
            {loading ? 'Loading...' : 'Get Location'}
          </Text>
        </TouchableOpacity>
        {location && (
          <View style={styles.locationBox}>
            <Text style={styles.locationText}>
              Location: {location.lat}, {location.lon}
            </Text>
          </View>
        )}
        <View style={styles.spacer} />
        <TouchableOpacity
          style={styles.button}
          onPress={saveNote}
          accessible={true}
          accessibilityLabel="Save note"
          accessibilityHint="Tap to save note"
        >
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
        <View style={styles.spacer} />
        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => {
            setEditingNote(null);
            setTitle('');
            setDescription('');
            setLocation(null);
            setScreen('list');
          }}
          accessible={true}
          accessibilityLabel="Cancel"
          accessibilityHint="Tap to cancel and return to list"
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
    color: '#333'
  },
  noteItem: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    minHeight: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5
  },
  noteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  noteDate: {
    fontSize: 14,
    color: '#666'
  },
  gpsTag: {
    fontSize: 12,
    color: '#fff',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontWeight: 'bold'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    minHeight: 48,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    minHeight: 48
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  locationButton: {
    backgroundColor: '#FF9800',
    marginBottom: 10
  },
  editButton: {
    backgroundColor: '#9C27B0'
  },
  cancelButton: {
    backgroundColor: '#f44336'
  },
  spacer: {
    height: 10
  },
  detailsBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  detailsText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
    lineHeight: 24
  },
  detailsDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5
  },
  detailsLocation: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold'
  },
  locationBox: {
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10
  },
  locationText: {
    fontSize: 14,
    color: '#2e7d32',
    fontWeight: 'bold'
  },
  errorBox: {
    backgroundColor: '#ffebee',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#f44336'
  },
  errorText: {
    fontSize: 14,
    color: '#c62828',
    fontWeight: 'bold'
  }
});

export default App;
