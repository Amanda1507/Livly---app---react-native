
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import Cores from '../constants/cores';
import { useTextos } from '../context/TextosContext';

export default function EditarTexto() {
  const { id, tipo } = useLocalSearchParams<{
    id?: string;
    tipo?: string;
  }>();

  const {
    textos,
    adicionarTexto,
    atualizarTexto,
    excluirTexto,
  } = useTextos();

  const textoExistente = textos.find(
    (texto) => texto.id === Number(id)
  );

  const tipoInicial =
    textoExistente?.tipo ||
    (tipo === 'Redação' ? 'Redação' : 'Resenha');

  const [titulo, setTitulo] = useState(
    textoExistente?.titulo || ''
  );

  const [conteudo, setConteudo] = useState(
    textoExistente?.conteudo || ''
  );

  const [livro, setLivro] = useState(
    textoExistente?.livro || ''
  );

  const [tipoTexto] = useState<'Resenha' | 'Redação'>(
    tipoInicial
  );

  const editando = Boolean(textoExistente);

  function salvarTexto() {
    if (!titulo.trim() || !conteudo.trim()) {
      Alert.alert(
        'Atenção',
        'Preencha o título e o conteúdo antes de salvar.'
      );
      return;
    }

    const novoTexto = {
      id: editando ? textoExistente!.id : Date.now(),
      titulo: titulo.trim(),
      conteudo: conteudo.trim(),
      tipo: tipoTexto,
      livro: tipoTexto === 'Resenha' ? livro.trim() : '',
      data: editando
        ? textoExistente!.data
        : new Date().toLocaleDateString('pt-BR'),
    };

    if (editando) {
      atualizarTexto(novoTexto);
    } else {
      adicionarTexto(novoTexto);
    }

    router.back();
  }

  function confirmarExclusao() {
    if (!textoExistente) return;

    if (Platform.OS === 'web') {
      const confirmar = window.confirm(
        'Deseja realmente excluir esta produção?'
      );

      if (confirmar) {
        excluirTexto(textoExistente.id);
        router.back();
      }
      return;
    }

    Alert.alert(
      'Excluir produção',
      'Deseja realmente excluir este texto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            excluirTexto(textoExistente.id);
            router.back();
          },
        },
      ]
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.voltar}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={Cores.terracota}
          />
        </TouchableOpacity>

        <Text style={styles.titulo}>
          {editando ? 'Editar produção' : 'Nova produção'}
        </Text>

        <Text style={styles.subtitulo}>
          {tipoTexto === 'Resenha'
            ? 'Compartilhe suas impressões sobre a leitura.'
            : 'Organize suas ideias e desenvolva sua redação.'}
        </Text>
      </View>

      <View style={styles.formulario}>
        <View style={styles.tipoContainer}>
          <Ionicons
            name={
              tipoTexto === 'Resenha'
                ? 'book-outline'
                : 'document-text-outline'
            }
            size={25}
            color={Cores.terracota}
          />

          <Text style={styles.tipoTexto}>{tipoTexto}</Text>
        </View>

        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Dê um título à sua produção"
          placeholderTextColor="#A58D7B"
          value={titulo}
          onChangeText={setTitulo}
          maxLength={100}
        />

        {tipoTexto === 'Resenha' && (
          <>
            <Text style={styles.label}>Livro relacionado</Text>
            <TextInput
              style={styles.input}
              placeholder="Qual livro você leu?"
              placeholderTextColor="#A58D7B"
              value={livro}
              onChangeText={setLivro}
            />
          </>
        )}

        <View style={styles.conteudoCabecalho}>
          <Text style={styles.label}>Sua escrita</Text>
          <Text style={styles.contador}>
            {conteudo.length} caracteres
          </Text>
        </View>

        <TextInput
          style={styles.textarea}
          placeholder={
            tipoTexto === 'Resenha'
              ? 'Escreva aqui sua opinião, análise e impressões sobre a leitura...'
              : 'Comece a desenvolver sua redação aqui...'
          }
          placeholderTextColor="#A58D7B"
          value={conteudo}
          onChangeText={setConteudo}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={salvarTexto}
        >
          <Ionicons
            name="save-outline"
            size={21}
            color={Cores.branco}
          />
          <Text style={styles.textoBotaoSalvar}>
            {editando ? 'Salvar alterações' : 'Salvar produção'}
          </Text>
        </TouchableOpacity>

        {editando && (
          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={confirmarExclusao}
          >
            <Ionicons
              name="trash-outline"
              size={20}
              color={Cores.terracota}
            />
            <Text style={styles.textoExcluir}>
              Excluir produção
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.botaoCancelar}
          onPress={() => router.back()}
        >
          <Text style={styles.textoCancelar}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  header: {
    paddingHorizontal: 23,
    paddingTop: 55,
    paddingBottom: 25,
  },
  voltar: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Cores.preto,
  },
  subtitulo: {
    fontSize: 14,
    color: Cores.terracota,
    marginTop: 7,
  },
  formulario: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  tipoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Cores.pessegoClaro,
    padding: 15,
    borderRadius: 13,
    marginBottom: 25,
  },
  tipoTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Cores.terracota,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 9,
  },
  input: {
    backgroundColor: Cores.branco,
    borderRadius: 12,
    padding: 15,
    fontSize: 14,
    color: Cores.preto,
    marginBottom: 20,
  },
  conteudoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contador: {
    fontSize: 11,
    color: Cores.terracota,
    marginBottom: 9,
  },
  textarea: {
    backgroundColor: Cores.branco,
    borderRadius: 12,
    padding: 15,
    minHeight: 280,
    fontSize: 14,
    lineHeight: 23,
    color: Cores.preto,
    marginBottom: 22,
  },
  botaoSalvar: {
    backgroundColor: Cores.laranja,
    padding: 16,
    borderRadius: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },
  textoBotaoSalvar: {
    color: Cores.branco,
    fontSize: 15,
    fontWeight: 'bold',
  },
  botaoExcluir: {
    borderWidth: 1,
    borderColor: Cores.pessego,
    padding: 14,
    borderRadius: 13,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 13,
  },
  textoExcluir: {
    color: Cores.terracota,
    fontWeight: 'bold',
  },
  botaoCancelar: {
    padding: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  textoCancelar: {
    color: Cores.terracota,
    fontSize: 14,
  },
});
