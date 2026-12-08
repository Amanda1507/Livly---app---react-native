
import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  TextInput, Image, Alert, Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Cores from '../constants/cores';
import { useLivros } from '../context/LivrosContext';

export default function DetalhesLivro() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { livros, atualizarLivro, excluirLivro } = useLivros();

  const livro = livros.find((item) => item.id === Number(id));

  const [editando, setEditando] = useState(false);
  const [titulo, setTitulo] = useState(livro?.titulo ?? '');
  const [autor, setAutor] = useState(livro?.autor ?? '');
  const [vestibular, setVestibular] = useState(livro?.vestibular ?? '');
  const [status, setStatus] = useState(livro?.status ?? 'Quero ler');
  const [capa, setCapa] = useState(livro?.capa ?? '');
  const [sinopse, setSinopse] = useState(livro?.sinopse ?? '');

  if (!livro) {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Livro não encontrado.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.voltarTexto}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function salvarAlteracoes() {
    if (!titulo.trim() || !autor.trim()) {
      Alert.alert('Atenção', 'Preencha o título e o autor.');
      return;
    }

    atualizarLivro({
      ...livro!,
      titulo: titulo.trim(),
      autor: autor.trim(),
      vestibular: vestibular.trim() || 'Não informado',
      status,
      capa: capa.trim(),
      sinopse: sinopse.trim(),
    });

    setEditando(false);
    Alert.alert('Sucesso', 'Informações atualizadas!');
  }


function confirmarExclusao() {
  Alert.alert(
    'Excluir livro',
    `Deseja realmente excluir "${livro.titulo}" da sua estante?`,
    [
      {
        text: 'Cancelar',
        style: 'cancel',
      },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirLivro(livro.id);

          router.replace('/(tabs)/livros');
        },
      },
    ]
  );
}


  function pesquisarAmazon() {
    const url = `https://www.amazon.com.br/s?k=${encodeURIComponent(livro!.titulo)}`;
    Linking.openURL(url);
  }


function alterarStatus() {
  const opcoes = ['Quero ler', 'Lendo', 'Concluído'];
  const indice = opcoes.indexOf(status);
  const novoStatus = opcoes[(indice + 1) % opcoes.length];

  setStatus(novoStatus);

  if (!editando && livro) {
    atualizarLivro({
      ...livro,
      status: novoStatus,
    });
  }
}


  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.topo}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={25} color={Cores.terracota} />
        </TouchableOpacity>

        <Text style={styles.topoTitulo}>Detalhes do livro</Text>

        <TouchableOpacity onPress={confirmarExclusao}>
          <Ionicons name="trash-outline" size={23} color={Cores.terracota} />
        </TouchableOpacity>
      </View>

      <View style={styles.capaContainer}>
        {capa ? (
          <Image source={{ uri: capa }} style={styles.capa} />
        ) : (
          <View style={styles.capaVazia}>
            <Ionicons name="book" size={65} color={Cores.branco} />
          </View>
        )}
      </View>

      {editando ? (
        <View style={styles.formulario}>
          <Text style={styles.formTitulo}>Editar informações</Text>

          <Text style={styles.label}>Título</Text>
          <TextInput
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
          />

          <Text style={styles.label}>Autor</Text>
          <TextInput
            style={styles.input}
            value={autor}
            onChangeText={setAutor}
          />

          <Text style={styles.label}>Vestibular</Text>
          <TextInput
            style={styles.input}
            value={vestibular}
            onChangeText={setVestibular}
          />

          <Text style={styles.label}>Status de leitura</Text>
          <TouchableOpacity style={styles.seletorStatus} onPress={alterarStatus}>
            <Text style={styles.seletorTexto}>{status}</Text>
            <Ionicons name="refresh-outline" size={19} color={Cores.terracota} />
          </TouchableOpacity>

          <Text style={styles.label}>URL da capa</Text>
          <TextInput
            style={styles.input}
            value={capa}
            onChangeText={setCapa}
            placeholder="Cole o endereço da imagem"
            placeholderTextColor={Cores.terracota}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Sinopse</Text>
          <TextInput
            style={[styles.input, styles.inputSinopse]}
            value={sinopse}
            onChangeText={setSinopse}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={salvarAlteracoes}
          >
            <Text style={styles.textoBotao}>Salvar alterações</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() => setEditando(false)}
          >
            <Text style={styles.textoCancelar}>Cancelar edição</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.informacoes}>
          <Text style={styles.titulo}>{livro.titulo}</Text>
          <Text style={styles.autor}>{livro.autor}</Text>

          <View style={styles.tags}>
            <View style={styles.tag}>
              <Text style={styles.tagTexto}>{livro.vestibular}</Text>
            </View>

            <TouchableOpacity style={styles.tag} onPress={alterarStatus}>
              <Text style={styles.tagTexto}>{status}  ↻</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.secaoTitulo}>Sobre o livro</Text>
          <Text style={styles.sinopse}>
            {sinopse || 'Nenhuma sinopse cadastrada.'}
          </Text>

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={pesquisarAmazon}
          >
            <Ionicons name="cart-outline" size={20} color={Cores.branco} />
            <Text style={styles.textoBotao}>Encontrar na Amazon</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoEditar}
            onPress={() => setEditando(true)}
          >
            <Ionicons name="create-outline" size={19} color={Cores.terracota} />
            <Text style={styles.textoEditar}>Editar livro</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={confirmarExclusao}
          >
            <Text style={styles.textoExcluir}>Excluir da estante</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.rodape}>Livly • Sua jornada literária</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Cores.fundo,
    padding: 22,
    paddingTop: 60,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  topoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Cores.terracota,
  },
  capaContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  capa: {
    width: 145,
    height: 205,
    borderRadius: 12,
  },
  capaVazia: {
    width: 145,
    height: 205,
    borderRadius: 12,
    backgroundColor: Cores.pessego,
    alignItems: 'center',
    justifyContent: 'center',
  },
  informacoes: {
    backgroundColor: Cores.branco,
    padding: 20,
    borderRadius: 18,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Cores.terracota,
    textAlign: 'center',
  },
  autor: {
    fontSize: 15,
    color: Cores.terracota,
    textAlign: 'center',
    marginTop: 7,
  },
  tags: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 20,
  },
  tag: {
    backgroundColor: Cores.pessegoClaro,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 20,
  },
  tagTexto: {
    color: Cores.terracota,
    fontSize: 12,
    fontWeight: 'bold',
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 10,
  },
  sinopse: {
    fontSize: 14,
    lineHeight: 23,
    color: Cores.terracota,
    marginBottom: 22,
  },
  botaoPrincipal: {
    backgroundColor: Cores.laranja,
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
  },
  textoBotao: {
    color: Cores.branco,
    fontWeight: 'bold',
  },
  botaoEditar: {
    backgroundColor: Cores.pessegoClaro,
    padding: 13,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  textoEditar: {
    color: Cores.terracota,
    fontWeight: 'bold',
  },
  botaoExcluir: {
    alignItems: 'center',
    padding: 14,
    marginTop: 5,
  },
  textoExcluir: {
    color: Cores.terracota,
    fontSize: 13,
  },
  formulario: {
    backgroundColor: Cores.pessegoClaro,
    padding: 18,
    borderRadius: 18,
  },
  formTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 17,
  },
  label: {
    color: Cores.terracota,
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    backgroundColor: Cores.fundo,
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
    color: Cores.preto,
  },
  inputSinopse: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  seletorStatus: {
    backgroundColor: Cores.fundo,
    padding: 13,
    borderRadius: 10,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  seletorTexto: {
    color: Cores.terracota,
  },
  botaoCancelar: {
    alignItems: 'center',
    padding: 14,
  },
  textoCancelar: {
    color: Cores.terracota,
  },
  voltarTexto: {
    color: Cores.laranja,
    marginTop: 15,
  },
  rodape: {
    textAlign: 'center',
    color: Cores.terracota,
    fontSize: 12,
    paddingVertical: 25,
  },
});
