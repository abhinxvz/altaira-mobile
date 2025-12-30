import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function AccountScreen() {
  const navigation = useNavigation();
  const { user, signOut, loading } = useAuth();

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      Alert.alert('Error', error.message);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>ALTAIRA</Text>
          <Text style={styles.headerSubtitle}>Account</Text>
        </View>
        <View style={styles.notLoggedIn}>
          <Ionicons name="person-circle-outline" size={100} color="rgba(0,0,0,0.2)" />
          <Text style={styles.notLoggedInTitle}>Not Logged In</Text>
          <Text style={styles.notLoggedInSubtitle}>Sign in to view your account details</Text>
          <TouchableOpacity 
            style={styles.signInButton}
            onPress={() => navigation.navigate('Auth')}
          >
            <Text style={styles.signInButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const getInitial = () => {
    return user.email?.charAt(0).toUpperCase() || 'U';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>ALTAIRA</Text>
        <Text style={styles.headerSubtitle}>Account Settings</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitial()}</Text>
          </View>
          <Text style={styles.profileName}>User</Text>
          <Text style={styles.profileEmail}>{user.email}</Text>
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <Text style={styles.signOutButtonText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.cardTitle}>Account Details</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>
              {new Date(user.created_at).toLocaleDateString('en-IN', {
                year: 'numeric', month: 'long', day: 'numeric'
              })}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    paddingHorizontal: 16, 
    paddingVertical: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: 'rgba(0,0,0,0.1)' 
  },
  logo: { 
    fontFamily: 'Ofform-Regular', 
    fontSize: 32, 
    letterSpacing: 2 
  },
  headerSubtitle: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)', 
    marginTop: 4 
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontFamily: 'Auren-Regular', fontSize: 16 },
  notLoggedIn: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  notLoggedInTitle: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 22, 
    marginTop: 20 
  },
  notLoggedInSubtitle: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)', 
    marginTop: 8, 
    marginBottom: 24 
  },
  signInButton: { 
    backgroundColor: '#000', 
    paddingVertical: 14, 
    paddingHorizontal: 40, 
    borderRadius: 50 
  },
  signInButtonText: { 
    fontFamily: 'Auren-SemiBold',
    color: '#fff', 
    fontSize: 16 
  },
  content: { padding: 16, gap: 16 },
  profileCard: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: 'rgba(0,0,0,0.1)', 
    borderRadius: 16, 
    padding: 24, 
    alignItems: 'center' 
  },
  avatar: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#000', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  avatarText: { 
    fontFamily: 'Ofform-Regular',
    color: '#fff', 
    fontSize: 32 
  },
  profileName: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 20, 
    marginBottom: 4 
  },
  profileEmail: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)', 
    marginBottom: 20 
  },
  signOutButton: { 
    backgroundColor: '#000', 
    paddingVertical: 14, 
    paddingHorizontal: 32, 
    borderRadius: 50, 
    width: '100%', 
    alignItems: 'center' 
  },
  signOutButtonText: { 
    fontFamily: 'Auren-SemiBold',
    color: '#fff', 
    fontSize: 16 
  },
  detailsCard: { 
    backgroundColor: '#fff', 
    borderWidth: 1, 
    borderColor: 'rgba(0,0,0,0.1)', 
    borderRadius: 16, 
    padding: 20 
  },
  cardTitle: { 
    fontFamily: 'TRTCenzo-Bold',
    fontSize: 18, 
    marginBottom: 16, 
    paddingBottom: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: 'rgba(0,0,0,0.1)' 
  },
  infoRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: 'rgba(0,0,0,0.05)' 
  },
  infoLabel: { 
    fontFamily: 'Auren-Regular',
    fontSize: 14, 
    color: 'rgba(0,0,0,0.5)' 
  },
  infoValue: { 
    fontFamily: 'Auren-SemiBold',
    fontSize: 14 
  },
});
