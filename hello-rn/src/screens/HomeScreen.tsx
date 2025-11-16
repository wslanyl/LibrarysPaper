import React, { useEffect, useState, useMemo } from "react";
import { View, FlatList } from "react-native";
import { Text, TextInput, Card, Button, ActivityIndicator } from "react-native-paper";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type Book = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  isbn?: string[];
};

const OPEN_LIBRARY_API = "https://openlibrary.org";
const DEFAULT_SEARCH_TERM = "programação";

export default function HomeScreen({ navigation }: Props) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH_TERM);

  async function loadBooks() {
    setLoading(true);
    const API_URL = `${OPEN_LIBRARY_API}/search.json?q=${DEFAULT_SEARCH_TERM}&limit=20`;
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Erro de rede: ${res.status}`);
      const data: { docs: Book[] } = await res.json();
      setBooks(data.docs || []);
      setSearchTerm(DEFAULT_SEARCH_TERM);
    } catch (error) {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    if (!query) return books;
    const lowerCaseQuery = query.toLowerCase();
    return books.filter((b) => b.title.toLowerCase().includes(lowerCaseQuery));
  }, [books, query]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator animating size="large" />
        <Text>Carregando livros sobre "{searchTerm}"...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <TextInput
        label="Buscar por título"
        value={query}
        onChangeText={setQuery}
        style={{ marginBottom: 12 }}
      />
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 10 }} onPress={() => navigation.navigate('BookDetail', { book: item })}>
            <Card.Title title={item.title} subtitle={item.author_name?.join(", ")} />
            <Card.Content>
              <Text>Ano: {item.first_publish_year || "?"}</Text>
              <Text>ISBN: {item.isbn?.[0] || "?"}</Text>
            </Card.Content>
          </Card>
        )}
      />
      <Button mode="contained" onPress={loadBooks} style={{ marginTop: 16 }}>
        Recarregar Lista
      </Button>
    </View>
  );
}