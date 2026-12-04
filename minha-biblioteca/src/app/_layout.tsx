import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BooksProvider } from '../context/BooksContext';
import { cores } from '../theme';

/** Navegação em pilha (Stack) entre as telas do app. */
export default function RootLayout() {
  return (
    <BooksProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.primaria },
          headerTintColor: cores.branco,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: cores.fundo },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Minha Biblioteca' }} />
        <Stack.Screen name="livro/novo" options={{ title: 'Novo livro', presentation: 'modal' }} />
        <Stack.Screen name="livro/[id]" options={{ title: 'Detalhes' }} />
        <Stack.Screen name="livro/editar/[id]" options={{ title: 'Editar livro' }} />
      </Stack>
    </BooksProvider>
  );
}
