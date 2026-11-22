import { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useNotes } from '../context/NotesContext';
import NoteCard from './NoteCard';
import Input from './Input';
import Button from './Button';
import { colors } from '../theme';

type Props = { category?: string };

export default function NoteList({ category }: Props) {
  const router = useRouter();
  const { notes } = useNotes();
  const [search, setSearch] = useState('');
  const [newestFirst, setNewestFirst] = useState(true);

  // 1. only the notes of this category (or all notes on Home)
  let shown = category ? notes.filter((n) => n.category === category) : notes;

  // 2. search: the note must contain every word that was typed
  const words = search.toLowerCase().split(' ').filter((w) => w !== '');
  if (words.length > 0) {
    shown = shown.filter((n) => {
      const content = (n.title + ' ' + n.text).toLowerCase();
      return words.every((w) => content.includes(w));
    });
  }

  // 3. sort by date added
  shown = [...shown].sort((a, b) =>
    newestFirst
      ? new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
      : new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{category ? `${category} notes` : 'All notes'}</Text>

      <Button title="Add note" onPress={() => router.push('/add-note')} />

      <View style={styles.search}>
        <Input
          label="Search notes"
          value={search}
          onChangeText={setSearch}
          placeholder="Type words to look for"
        />
      </View>

      <View style={styles.sortRow}>
        <Text style={styles.sortText}>{newestFirst ? 'Newest first' : 'Oldest first'}</Text>
        <Text style={styles.sortButton} onPress={() => setNewestFirst(!newestFirst)}>
          Change order
        </Text>
      </View>

      <FlatList
        data={shown}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>{search ? 'No notes match your search.' : 'No notes yet.'}</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  search: { marginTop: 16 },
  sortRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  sortText: { fontSize: 14, color: colors.grey },
  sortButton: { fontSize: 14, color: colors.main },
  empty: { fontSize: 15, color: colors.grey },
});