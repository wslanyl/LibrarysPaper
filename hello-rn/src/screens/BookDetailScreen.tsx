import React from "react";
import { View } from "react-native";
import { Text, Card } from "react-native-paper";
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetail'>;

export default function BookDetailScreen({ route }: Props) {
  const { book } = route.params;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Card>
        <Card.Title title={book.title} subtitle={book.author_name?.join(", ")} />
        <Card.Content>
          <Text>Ano de publicação: {book.first_publish_year || "?"}</Text>
          <Text>ISBN: {book.isbn?.[0] || "?"}</Text>
        </Card.Content>
      </Card>
    </View>
  );
}

