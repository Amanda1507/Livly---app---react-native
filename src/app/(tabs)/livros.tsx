
import { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Image, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLivros, Livro } from '../../context/LivrosContext';

export default function Livros() {
  const {
    livros,
    adicionarLivro,
    atualizarLivro,
    excluirLivro,
  } = useLivros();

  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [vestibular, setVestibular] = useState('');
  const [filtro, setFiltro] = useState('Todos');

  // Adicionar um novo livro
  function adicionarNovoLivro() {
    if (!titulo.trim() || !autor.trim()) {
      Alert.alert('Atenção', 'Preencha o título e o autor.');
      return;
    }

    const novoLivro: Livro = {
      id: Date.now(),
      titulo: titulo.trim(),
      autor: autor.trim(),
      vestibular: vestibular.trim() || 'Não informado',
      status: 'Quero ler',
      capa: '',
      sinopse: '',
    };

    adicionarLivro(novoLivro);

    setTitulo('');
    setAutor('');
    setVestibular('');

    Alert.alert('Sucesso', 'Livro adicionado à sua estante!');
  }

  // Alterar o status de leitura
  function alterarStatus(id: number) {
    const opcoes = ['Quero ler', 'Lendo', 'Concluído'];

    const livroAtual = livros.find((livro) => livro.id === id);

    if (!livroAtual) return;

    const indice = opcoes.indexOf(livroAtual.status);
    const novoStatus = opcoes[(indice + 1) % opcoes.length];

    atualizarLivro({
      ...livroAtual,
      status: novoStatus,
    });
  }

function confirmarExclusao(id: number) {
  if (Platform.OS === 'web') {
    const confirmar = window.confirm(
      'Deseja realmente excluir este livro da sua estante?'
    );

    if (confirmar) {
      excluirLivro(id);
    }
  } else {
    Alert.alert(
      'Excluir livro',
      'Deseja realmente excluir este livro da sua estante?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => excluirLivro(id),
        },
      ]
    );
  }
}
  // Filtrar os livros
  const livrosFiltrados =
    filtro === 'Todos'
      ? livros
      : livros.filter((livro) => livro.status === filtro);

  // Mostrar as capas cadastradas
  function imagemDaCapa(capa: string) {
    switch (capa) {
      case 'nebulosas':
        return require('../../../assets/capas-livro/nebulosas.jpg');

      case 'noSeuPescoco':
        return require('../../../assets/capas-livro/noSeuPescoco.png');

      case 'memoriasMartha':
        return require('../../../assets/capas-livro/memoriasMartha.jpg');

      case 'morangosMofados':
        return require('../../../assets/capas-livro/morangosMofados.jpg');

      default:
        return { uri: capa };
    }
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.titulo}>Minha estante</Text>

      <Text style={styles.subtitulo}>
        Organize suas leituras e descubra novas histórias.
      </Text>

      {/* Formulário para adicionar livros */}
      <View style={styles.formulario}>
        <Text style={styles.formTitulo}>Adicionar livro</Text>

        <TextInput
          style={styles.input}
          placeholder="Título do livro"
          placeholderTextColor="#A18C7C"
          value={titulo}
          onChangeText={setTitulo}
        />

        <TextInput
          style={styles.input}
          placeholder="Nome do autor"
          placeholderTextColor="#A18C7C"
          value={autor}
          onChangeText={setAutor}
        />

        <TextInput
          style={styles.input}
          placeholder="Vestibular (ex: Fuvest 2027)"
          placeholderTextColor="#A18C7C"
          value={vestibular}
          onChangeText={setVestibular}
        />

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionarNovoLivro}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.textoBotao}>
            Adicionar à estante
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de livros */}
      <Text style={styles.secaoTitulo}>Meus livros</Text>

      {/* Filtros */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtros}
      >
        {['Todos', 'Quero ler', 'Lendo', 'Concluído'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.filtro,
              filtro === item && styles.filtroAtivo,
            ]}
            onPress={() => setFiltro(item)}
          >
            <Text
              style={[
                styles.textoFiltro,
                filtro === item && styles.textoFiltroAtivo,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Cards dos livros */}
      {livrosFiltrados.map((livro) => (
        <View key={livro.id} style={styles.livroCard}>

          <View style={styles.capa}>
            {livro.capa ? (
              <Image
                source={
                  livro.capa.startsWith('http')
                    ? { uri: livro.capa }
                    : imagemDaCapa(livro.capa)
                }
                style={styles.imagemCapa}
              />
            ) : (
              <Ionicons
                name="book-outline"
                size={38}
                color="#9c7133"
              />
            )}
          </View>

          <View style={styles.informacoes}>
            <Text style={styles.livroTitulo}>
              {livro.titulo}
            </Text>

            <Text style={styles.autor}>
              {livro.autor}
            </Text>

            <Text style={styles.autor}>
              Vestibular: {livro.vestibular}
            </Text>

            <TouchableOpacity
              onPress={() => alterarStatus(livro.id)}
            >
              <Text style={styles.status}>
                {livro.status} ↻
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={() => confirmarExclusao(livro.id)}
          >
            <Ionicons
              name="trash-outline"
              size={24}
              color="#A66A45"
            />
          </TouchableOpacity>
        </View>
      ))}

      {/* Mensagem quando não existem livros */}
      {livrosFiltrados.length === 0 && (
        <Text style={styles.vazio}>
          Nenhum livro encontrado nesta categoria.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EBDA',
    padding: 24,
    paddingTop: 65,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#F26C13',
  },

  subtitulo: {
    fontSize: 15,
    color: '#FFBC7E',
    marginTop: 5,
    marginBottom: 25,
  },

  formulario: {
    backgroundColor: '#F3EBDA',
    padding: 18,
    borderRadius: 18,
    marginBottom: 28,
  },

  formTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#49382D',
    marginBottom: 15,
  },

  input: {
    backgroundColor: '#f26c1333',
    borderRadius: 10,
    padding: 13,
    marginBottom: 12,
    color: '#49382D',
  },

  botaoAdicionar: {
    backgroundColor: '#F26C13',
    borderRadius: 10,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  secaoTitulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#FFBC7E',
    marginBottom: 12,
  },

  filtros: {
    marginBottom: 18,
  },

  filtro: {
    backgroundColor: '#FFF',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 8,
  },

  filtroAtivo: {
    backgroundColor: '#FFBC7E',
  },

  textoFiltro: {
    color: 'rgb(139, 83, 41)',
    fontSize: 13,
  },

  textoFiltroAtivo: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  livroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  capa: {
    width: 75,
    height: 110,
    backgroundColor: '#F89656',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  imagemCapa: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  informacoes: {
    flex: 1,
    marginLeft: 18,
  },

  livroTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F26C13',
  },

  autor: {
    fontSize: 13,
    color: 'rgb(139, 83, 41)',
    marginTop: 4,
    marginBottom: 8,
  },

  status: {
    color: '#F89656',
    fontSize: 12,
    fontWeight: 'bold',
  },

  botaoExcluir: {
    padding: 5,
  },

  vazio: {
    textAlign: 'center',
    color: 'rgb(139, 83, 41)',
    marginTop: 25,
  },
});
