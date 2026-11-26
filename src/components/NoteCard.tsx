import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Note, useNotes } from '../context/NotesContext';
import { colors } from '../theme';

// picks the icon that matches the category
function getIcon(category: string) {
  if (category === 'Work') return 'briefcase-outline';
  if (category === 'Study') return 'book-outline';
  return 'heart-outline';
}

export default function NoteCard({ note }: { note: Note }) {
  const router = useRouter();
  const { deleteNote } = useNotes();
  const [confirming, setConfirming] = useState(false);

  return (
    <View style={styles.card}>
      {note.title ? <Text style={styles.title}>{note.title}</Text> : null}
      <Text style={styles.text}>{note.text}</Text>

      <View style={styles.tagRow}>
        <View style={styles.tag}>
          <Ionicons name={getIcon(note.category)} size={14} color={colors.main} />
          <Text style={styles.tagText}>{note.category}</Text>
        </View>
        <Text style={styles.small}>{new Date(note.dateAdded).toLocaleDateString()}</Text>
      </View>

      {note.dateEdited ? (
        <Text style={styles.small}>Edited {new Date(note.dateEdited).toLocaleString()}</Text>
      ) : null}

      {confirming ? (
        <View style={styles.row}>
          <Text style={styles.question}>Delete this note?</Text>
          <Pressable style={[styles.button, styles.red]} onPress={() => deleteNote(note.id)}>
            <Text style={styles.whiteText}>Yes</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={() => setConfirming(false)}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.row}>
          <Pressable
            style={[styles.button, styles.mainOutline]}
            onPress={() => router.push({ pathname: '/edit-note', params: { id: note.id } })}
          >
            <Ionicons name="pencil-outline" size={16} color={colors.main} />
            <Text style={styles.mainText}>Edit</Text>
          </Pressable>
          <Pressable style={[styles.button, styles.redOutline]} onPress={() => setConfirming(true)}>
            <Ionicons name="trash-outline" size={16} color={colors.red} />
            <Text style={styles.redText}>Delete</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  title: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 4 },
  text: { fontSize: 15, color: colors.text },
  tagRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.soft,
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 10,
  },
  tagText: { fontSize: 12, color: colors.main },
  small: { fontSize: 12, color: colors.grey, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  question: { fontSize: 14, color: colors.text, marginRight: 4 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  buttonText: { fontSize: 14, color: colors.text },
  mainOutline: { borderColor: colors.main },
  mainText: { fontSize: 14, color: colors.main },
  redOutline: { borderColor: colors.red },
  redText: { fontSize: 14, color: colors.red },
  red: { backgroundColor: colors.red, borderColor: colors.red },
  whiteText: { fontSize: 14, color: '#fff' },
});