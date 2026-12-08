
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Cores from '../constants/cores';

type Publicacao = {
  id: number;
  nome: string;
  inicial: string;
  livro: string;
  texto: string;
  curtidas: number;
  curtiu: boolean;
  comentarios: string[];
};

const publicacoesIniciais: Publicacao[] = [
  {
    id: 1,
    nome: 'Mariana Costa',
    inicial: 'M',
    livro: 'Dom Casmurro',
    texto:
      'Terminei essa leitura e fiquei pensando em como a narrativa faz a gente questionar tudo. É interessante perceber como a perspectiva de um personagem influencia nossa interpretação.',
    curtidas: 12,
    curtiu: false,
    comentarios: ['Também tive essa impressão!'],
  },
  {
    id: 2,
    nome: 'Lucas Almeida',
    inicial: 'L',
    livro: 'Memórias Póstumas de Brás Cubas',
    texto:
      'Machado de Assis tem uma forma muito particular de conversar com o leitor. Algumas passagens me fizeram refletir bastante sobre a sociedade.',
    curtidas: 8,
    curtiu: false,
    comentarios: [],
  },
  {
    id: 3,
    nome: 'Sofia Martins',
    inicial: 'S',
    livro: 'A Hora da Estrela',
    texto:
      'Uma leitura que parece simples no começo, mas traz muitas reflexões. Gostei especialmente da maneira como a história aborda a invisibilidade social.',
    curtidas: 15,
    curtiu: false,
    comentarios: ['Está na minha lista!'],
  },
];

export default function Comunidade() {
  const [publicacoes, setPublicacoes] =
    useState<Publicacao[]>(publicacoesIniciais);

  const [livro, setLivro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [comentario, setComentario] = useState('');
  const [comentarioAberto, setComentarioAberto] =
    useState<number | null>(null);

  function publicar() {
    if (!mensagem.trim()) return;

    const nova: Publicacao = {
      id: Date.now(),
      nome: 'Você',
      inicial: 'V',
      livro: livro.trim() || 'Leitura livre',
      texto: mensagem.trim(),
      curtidas: 0,
      curtiu: false,
      comentarios: [],
    };

    setPublicacoes((atuais) => [nova, ...atuais]);
    setMensagem('');
    setLivro('');
  }

  function curtir(id: number) {
    setPublicacoes((atuais) =>
      atuais.map((post) =>
        post.id === id
          ? {
              ...post,
              curtiu: !post.curtiu,
              curtidas: post.curtidas + (post.curtiu ? -1 : 1),
            }
          : post
      )
    );
  }

  function comentar(id: number) {
    if (!comentario.trim()) return;

    setPublicacoes((atuais) =>
      atuais.map((post) =>
        post.id === id
          ? {
              ...post,
              comentarios: [...post.comentarios, comentario.trim()],
            }
          : post
      )
    );

    setComentario('');
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.voltar}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={Cores.terracota}
          />
        </TouchableOpacity>

        <Text style={styles.titulo}>Comunidade</Text>
        <Text style={styles.subtitulo}>
          Leituras que conectam pessoas.
        </Text>
      </View>

      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitulo}>
            Compartilhe suas histórias!
          </Text>
          <Text style={styles.bannerTexto}>
            Descubra opiniões, converse sobre livros e
            conheça novas perspectivas.
          </Text>
        </View>

        <Ionicons
          name="people-circle-outline"
          size={65}
          color={Cores.terracota}
        />
      </View>

      {/* Criar publicação */}
      <View style={styles.criarCard}>
        <Text style={styles.tituloSecao}>
          Nova publicação
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Qual livro você está lendo?"
          placeholderTextColor="#A58D7B"
          value={livro}
          onChangeText={setLivro}
        />

        <TextInput
          style={styles.inputMensagem}
          placeholder="Compartilhe suas ideias e impressões..."
          placeholderTextColor="#A58D7B"
          value={mensagem}
          onChangeText={setMensagem}
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[
            styles.botaoPublicar,
            !mensagem.trim() && { opacity: 0.5 },
          ]}
          onPress={publicar}
          disabled={!mensagem.trim()}
        >
          <Ionicons
            name="send-outline"
            size={18}
            color={Cores.branco}
          />
          <Text style={styles.textoBotao}>
            Publicar
          </Text>
        </TouchableOpacity>
      </View>

      {/* Publicações */}
      <View style={styles.publicacoesArea}>
        <Text style={styles.tituloSecao}>
          O que estão lendo
        </Text>

        {publicacoes.map((post) => (
          <View key={post.id} style={styles.cardPost}>
            <View style={styles.cabecalhoPost}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTexto}>
                  {post.inicial}
                </Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>
                  {post.nome}
                </Text>
                <Text style={styles.data}>Compartilhando uma leitura</Text>
              </View>

              <Ionicons
                name="ellipsis-horizontal"
                size={21}
                color={Cores.terracota}
              />
            </View>

            <View style={styles.tagLivro}>
              <Ionicons
                name="book-outline"
                size={15}
                color={Cores.terracota}
              />
              <Text style={styles.textoTag}>
                {post.livro}
              </Text>
            </View>

            <Text style={styles.textoPost}>
              {post.texto}
            </Text>

            <View style={styles.divisor} />

            <View style={styles.acoes}>
              <TouchableOpacity
                style={styles.acao}
                onPress={() => curtir(post.id)}
              >
                <Ionicons
                  name={post.curtiu ? 'heart' : 'heart-outline'}
                  size={22}
                  color={post.curtiu ? Cores.laranja : Cores.terracota}
                />
                <Text style={styles.textoAcao}>
                  {post.curtidas}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.acao}
                onPress={() =>
                  setComentarioAberto(
                    comentarioAberto === post.id ? null : post.id
                  )
                }
              >
                <Ionicons
                  name="chatbubble-outline"
                  size={20}
                  color={Cores.terracota}
                />
                <Text style={styles.textoAcao}>
                  {post.comentarios.length}
                </Text>
              </TouchableOpacity>
            </View>

            {post.comentarios.map((item, index) => (
              <View key={index} style={styles.comentarioExistente}>
                <Text style={styles.nomeComentario}>Leitor</Text>
                <Text style={styles.textoComentario}>{item}</Text>
              </View>
            ))}

            {comentarioAberto === post.id && (
              <View style={styles.areaComentario}>
                <TextInput
                  style={styles.inputComentario}
                  placeholder="Escreva um comentário..."
                  placeholderTextColor="#A58D7B"
                  value={comentario}
                  onChangeText={setComentario}
                />

                <TouchableOpacity
                  onPress={() => comentar(post.id)}
                >
                  <Ionicons
                    name="send"
                    size={22}
                    color={Cores.laranja}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>
          Livly — Compartilhando o prazer de ler.
        </Text>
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
    paddingBottom: 22,
  },
  voltar: {
    marginBottom: 17,
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Cores.preto,
  },
  subtitulo: {
    fontSize: 13,
    color: Cores.terracota,
    marginTop: 6,
  },
  banner: {
    marginHorizontal: 20,
    backgroundColor: Cores.pessegoClaro,
    borderRadius: 17,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  bannerTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Cores.terracota,
  },
  bannerTexto: {
    fontSize: 12,
    lineHeight: 18,
    color: Cores.terracota,
    marginTop: 6,
  },
  criarCard: {
    backgroundColor: Cores.branco,
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 16,
  },
  tituloSecao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 15,
  },
  input: {
    backgroundColor: Cores.fundo,
    borderRadius: 10,
    padding: 13,
    fontSize: 13,
    color: Cores.preto,
    marginBottom: 10,
  },
  inputMensagem: {
    backgroundColor: Cores.fundo,
    borderRadius: 10,
    padding: 13,
    minHeight: 100,
    fontSize: 13,
    color: Cores.preto,
  },
  botaoPublicar: {
    backgroundColor: Cores.laranja,
    borderRadius: 10,
    padding: 13,
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  textoBotao: {
    color: Cores.branco,
    fontWeight: 'bold',
  },
  publicacoesArea: {
    paddingHorizontal: 20,
    marginTop: 28,
  },
  cardPost: {
    backgroundColor: Cores.branco,
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
  },
  cabecalhoPost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: Cores.pessegoClaro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: Cores.terracota,
  },
  nome: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Cores.preto,
  },
  data: {
    fontSize: 11,
    color: '#888888',
    marginTop: 3,
  },
  tagLivro: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Cores.pessegoClaro,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
    marginTop: 15,
  },
  textoTag: {
    fontSize: 11,
    color: Cores.terracota,
    fontWeight: '600',
  },
  textoPost: {
    fontSize: 13,
    color: Cores.preto,
    lineHeight: 21,
    marginTop: 14,
  },
  divisor: {
    height: 1,
    backgroundColor: Cores.pessegoClaro,
    marginVertical: 14,
  },
  acoes: {
    flexDirection: 'row',
    gap: 28,
  },
  acao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  textoAcao: {
    fontSize: 12,
    color: Cores.terracota,
  },
  comentarioExistente: {
    backgroundColor: Cores.fundo,
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  nomeComentario: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Cores.terracota,
    marginBottom: 4,
  },
  textoComentario: {
    fontSize: 12,
    color: Cores.preto,
  },
  areaComentario: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  inputComentario: {
    flex: 1,
    backgroundColor: Cores.fundo,
    borderRadius: 10,
    padding: 11,
    fontSize: 12,
    color: Cores.preto,
  },
  rodape: {
    alignItems: 'center',
    padding: 25,
  },
  rodapeTexto: {
    fontSize: 11,
    color: Cores.terracota,
  },
});
