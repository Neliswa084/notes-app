import { useState } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import Input from './Input';
import Button from './Button';
import { colors } from '../theme';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const [username, setUsername] = useState(user ? user.username : '');
  const [email, setEmail] = useState(user ? user.email : '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function handleSave() {
    setError('');
    setMessage('');

    const result = await updateProfile(username, email, currentPassword, newPassword);
    if (result) {
      setError(result);
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setMessage('Your details have been updated.');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Update your login details</Text>

      <Input label="Username" value={username} onChangeText={setUsername} />
      <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <Input
        label="Current password (required to save)"
        value={currentPassword}
        onChangeText={setCurrentPassword}
        secureTextEntry
      />
      <Input
        label="New password (leave empty to keep the old one)"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {message ? <Text style={styles.message}>{message}</Text> : null}

      <Button title="Save changes" onPress={handleSave} />
      <Button title="Log out" onPress={logout} red />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 15, color: colors.grey, marginTop: 4, marginBottom: 20 },
  error: { color: colors.red, marginBottom: 8 },
  message: { color: colors.main, marginBottom: 8 },
});