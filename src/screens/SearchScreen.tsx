import React, { useState } from 'react';
import { FlatList, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  TextInput,
} from 'react-native-paper';

import { searchMovies } from '../services/omdb';

export default function SearchScreen() {
  const [title, setTitle] = useState('');
  const [movies, setMovies] = useState<any[]>([]);

  async function handleSearch() {
    try {
      const result = await searchMovies(title);

      if (result?.Search) {
        setMovies(result.Search);
      } else {
        Alert.alert(
          'Erro da OMDb',
          result?.Error || 'Nenhum resultado encontrado'
        );
      }
    } catch (error) {
      Alert.alert('Erro', String(error));
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <TextInput
        label="Pesquisar Filmes"
        mode="outlined"
        value={title}
        onChangeText={setTitle}
      />

      <Button
        mode="contained"
        style={{ marginTop: 20, marginBottom: 20 }}
        onPress={handleSearch}
      >
        Buscar Lista
      </Button>

      <FlatList
        data={movies}
        keyExtractor={(item) => item.imdbID}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 15 }}>
            <Card.Title
              title={item.Title}
              subtitle={item.Year}
            />

            {item.Poster !== 'N/A' && (
              <Card.Cover
                source={{ uri: item.Poster }}
              />
            )}
          </Card>
        )}
      />
    </SafeAreaView>
  );
}