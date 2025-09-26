import { StyleSheet, TouchableOpacity, FlatList } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';

const appointments = [
  {
    id: '1',
    doctor: 'Dr. Smith',
    specialty: 'Cardiologist',
    date: '2024-07-25',
    time: '10:00 AM',
  },
  {
    id: '2',
    doctor: 'Dr. Jones',
    specialty: 'Dermatologist',
    date: '2024-07-26',
    time: '11:30 AM',
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Welcome to Your Telemedicine App</ThemedText>
      <TouchableOpacity style={styles.button} onPress={() => router.push('/book-appointment')}>
        <ThemedText style={styles.buttonText}>Book Appointment</ThemedText>
      </TouchableOpacity>
      <ThemedText style={styles.subtitle}>Upcoming Appointments</ThemedText>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedView style={styles.appointmentItem}>
            <ThemedText style={styles.doctorName}>{item.doctor}</ThemedText>
            <ThemedText style={styles.specialty}>{item.specialty}</ThemedText>
            <ThemedText style={styles.dateTime}>{`${item.date} at ${item.time}`}</ThemedText>
          </ThemedView>
        )}
      />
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
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  appointmentItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  specialty: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 5,
  },
  dateTime: {
    fontSize: 14,
    color: 'gray',
  },
});
