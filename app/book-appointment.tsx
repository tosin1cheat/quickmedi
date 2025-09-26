import { useState } from 'react';
import { StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';

const specialties = [
  { label: 'Cardiologist', value: 'cardiologist' },
  { label: 'Dermatologist', value: 'dermatologist' },
  { label: 'Pediatrician', value: 'pediatrician' },
  { label: 'Neurologist', value: 'neurologist' },
];

const doctors = {
  cardiologist: [
    { id: '1', name: 'Dr. Smith' },
    { id: '2', name: 'Dr. Johnson' },
  ],
  dermatologist: [
    { id: '3', name: 'Dr. Williams' },
    { id: '4', name: 'Dr. Brown' },
  ],
  pediatrician: [
    { id: '5', name: 'Dr. Davis' },
    { id: '6', name: 'Dr. Miller' },
  ],
  neurologist: [
    { id: '7', name: 'Dr. Wilson' },
    { id: '8', name: 'Dr. Moore' },
  ],
};

export default function BookAppointmentScreen() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const router = useRouter();

  const handleBooking = () => {
    if (selectedSpecialty && selectedDoctor && selectedDate) {
      Alert.alert(
        'Booking Confirmed',
        `You have successfully booked an appointment with ${selectedDoctor} on ${selectedDate}.`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } else {
      Alert.alert('Incomplete Information', 'Please select a specialty, doctor, and date.');
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Book an Appointment</ThemedText>

      <ThemedText style={styles.label}>Select Specialty</ThemedText>
      <ThemedView style={styles.pickerContainer}>
        {specialties.map((specialty) => (
          <TouchableOpacity
            key={specialty.value}
            style={[
              styles.pickerItem,
              selectedSpecialty === specialty.value && styles.pickerItemSelected,
            ]}
            onPress={() => {
              setSelectedSpecialty(specialty.value);
              setSelectedDoctor(null);
            }}
          >
            <ThemedText>{specialty.label}</ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>

      {selectedSpecialty && (
        <>
          <ThemedText style={styles.label}>Select Doctor</ThemedText>
          <FlatList
            data={doctors[selectedSpecialty]}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.doctorItem,
                  selectedDoctor === item.name && styles.doctorItemSelected,
                ]}
                onPress={() => setSelectedDoctor(item.name)}
              >
                <ThemedText>{item.name}</ThemedText>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {selectedDoctor && (
        <>
          <ThemedText style={styles.label}>Select Date</ThemedText>
          <TouchableOpacity style={styles.dateButton} onPress={() => setSelectedDate('2024-07-28')}>
            <ThemedText>Select a Date (e.g., 2024-07-28)</ThemedText>
          </TouchableOpacity>
          {selectedDate && <ThemedText>Selected Date: {selectedDate}</ThemedText>}
        </>
      )}


      <TouchableOpacity style={styles.button} onPress={handleBooking}>
        <ThemedText style={styles.buttonText}>Confirm Booking</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  pickerItem: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    margin: 5,
  },
  pickerItemSelected: {
    backgroundColor: '#007BFF',
    borderColor: '#007BFF',
  },
  doctorItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  doctorItemSelected: {
    backgroundColor: '#D0EFFF',
  },
  dateButton: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
