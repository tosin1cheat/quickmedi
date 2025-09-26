import { StyleSheet, TextInput, TouchableOpacity, FlatList, Image } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const doctors = [
  {
    id: '1',
    name: 'Dr. Emily Carter',
    specialty: 'Pediatrician',
    avatar: 'https://randomuser.me/api/portraits/women/45.jpg',
  },
  {
    id: '2',
    name: 'Dr. Michael Lee',
    specialty: 'Orthopedic Surgeon',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
  },
  {
    id: '3',
    name: 'Dr. Sarah Green',
    specialty: 'Neurologist',
    avatar: 'https://randomuser.me/api/portraits/women/46.jpg',
  },
];

export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for doctors, specialties, etc."
        />
        <TouchableOpacity style={styles.filterButton}>
          <ThemedText style={styles.filterButtonText}>Filter</ThemedText>
        </TouchableOpacity>
      </ThemedView>
      <FlatList
        data={doctors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedView style={styles.doctorCard}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <ThemedView style={styles.doctorInfo}>
              <ThemedText style={styles.doctorName}>{item.name}</ThemedText>
              <ThemedText style={styles.doctorSpecialty}>{item.specialty}</ThemedText>
            </ThemedView>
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
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    backgroundColor: 'white',
  },
  filterButton: {
    marginLeft: 10,
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 10,
    justifyContent: 'center',
  },
  filterButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  doctorCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  doctorInfo: {
    marginLeft: 15,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  doctorSpecialty: {
    fontSize: 16,
    color: 'gray',
  },
});
