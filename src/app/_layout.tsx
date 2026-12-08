
import { Stack } from 'expo-router';

import { LivrosProvider } from '../context/LivrosContext';
import { TextosProvider } from '../context/TextosContext';

export default function Layout() {
  return (
    <LivrosProvider>
      <TextosProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="comunidade" />
          <Stack.Screen name="detalhes-livro" />
          <Stack.Screen name="editar-texto" />
        </Stack>
      </TextosProvider>
    </LivrosProvider>
  );
}
