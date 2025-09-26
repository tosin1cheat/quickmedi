import { StyleSheet, Image, Platform } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <Image
          source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
          style={styles.avatar}
        />
        <ThemedText style={styles.name}>Jane Doe</ThemedText>
        <ThemedText style={styles.email}>jane.doe@example.com</ThemedText>
      </ThemedView>
      <ThemedView style={styles.menu}>
        <ThemedText style={styles.menuItem}>Edit Profile</ThemedText>
        <ThemedText style={styles.menuItem}>Settings</ThemedText>
        <ThemedText style={styles.menuItem}>Medical History</ThemedText>
        <ThemedText style={styles.menuItem}>Log Out</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: 'bold',
  },
  email: {
    marginTop: 5,
    fontSize: 16,
    color: 'gray',
  },
  menu: {
    marginTop: 20,
    backgroundColor: 'white',
  },
  menuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    fontSize: 18,
  },
});
