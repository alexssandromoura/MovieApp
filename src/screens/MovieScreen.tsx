import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  Text,
  TextInput,
} from 'react-native-paper';

import { getMovie } from '../services/omdb';

export default function MovieScreen({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [movie, setMovie] = useState<any>(null);

  async function handleSearch() {
    const result = await getMovie(title);

    if (result?.Response !== 'False') {
      setMovie(result);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ padding: 20 }}>
        <TextInput
          label="Título do Filme"
          mode="outlined"
          value={title}
          onChangeText={setTitle}
        />

        <Button
          mode="contained"
          style={{ marginTop: 20 }}
          onPress={handleSearch}
        >
          Buscar
        </Button>

        <Button
          mode="outlined"
          style={{ marginTop: 10 }}
          onPress={() => navigation.navigate('Lista')}
        >
          Ir para Lista
        </Button>

        {movie && (
          <Card style={{ marginTop: 20 }}>
            <Card.Title
              title={movie.Title}
              subtitle={movie.Year}
            />

            <Card.Cover
              source={{ uri: movie.Poster }}
            />

            <Card.Content style={{ marginTop: 15 }}>
              <Text variant="titleMedium">
                Gênero
              </Text>

              <Text>
                {movie.Genre}
              </Text>

              <Text
                variant="titleMedium"
                style={{ marginTop: 10 }}
              >
                Sinopse
              </Text>

              <Text>
                {movie.Plot}
              </Text>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}