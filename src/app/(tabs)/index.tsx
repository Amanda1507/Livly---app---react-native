
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { useLivros } from '../../context/LivrosContext';
import { useTextos } from '../../context/TextosContext';

export default function Inicio() {
  const { livros } = useLivros();
  const { textos } = useTextos();

  const concluidos = livros.filter(
    (livro) => livro.status === 'Concluído'
  ).length;

  const lendo = livros.filter(
    (livro) => livro.status === 'Lendo'
  ).length;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho */}
      <View style={styles.cabecalho}>
        <View>
          <Text style={styles.nome}>Livly.</Text>
          <Text style={styles.subtitulo}>
            Sua jornada literária começa aqui.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoPerfil}
          onPress={() => router.push('/(tabs)/perfil')}
        >
          <Ionicons
            name="person-outline"
            size={25}
            color="#BA4303"
          />
        </TouchableOpacity>
      </View>

      {/* Boas-vindas */}
      <View style={styles.boasVindas}>
        <Text style={styles.cardTitulo}>
          Olá, Dani!
        </Text>

        <Text style={styles.cardTexto}>
          Descubra novos livros, acompanhe suas leituras
          e desenvolva sua escrita.
        </Text>
      </View>

      {/* Comunidade */}
      <TouchableOpacity
        style={styles.cardComunidade}
        onPress={() => router.push('/comunidade')}
      >
        <View style={styles.comunidadeTexto}>
          <Text style={styles.comunidadeTitulo}>
            Comunidade Livly
          </Text>

          <Text style={styles.comunidadeDescricao}>
            Compartilhe suas experiências e descubra
            o que outros leitores estão lendo.
          </Text>

          <Text style={styles.comunidadeLink}>
            Conhecer comunidade →
          </Text>
        </View>

        <Ionicons
          name="people-outline"
          size={42}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      {/* Estatísticas */}
      <Text style={styles.tituloSecao}>
        Sua jornada
      </Text>

      <View style={styles.estatisticas}>
        <View style={styles.cardEstatistica}>
          <Ionicons
            name="library-outline"
            size={25}
            color="#F26C12"
          />

          <Text style={styles.numero}>
            {livros.length}
          </Text>

          <Text style={styles.legenda}>
            Livros
          </Text>
        </View>

        <View style={styles.cardEstatistica}>
          <Ionicons
            name="checkmark-circle-outline"
            size={25}
            color="#F26C12"
          />

          <Text style={styles.numero}>
            {concluidos}
          </Text>

          <Text style={styles.legenda}>
            Concluídos
          </Text>
        </View>

        <View style={styles.cardEstatistica}>
          <Ionicons
            name="create-outline"
            size={25}
            color="#F26C12"
          />

          <Text style={styles.numero}>
            {textos.length}
          </Text>

          <Text style={styles.legenda}>
            Produções
          </Text>
        </View>
      </View>

      {/* Leituras atuais */}
      <Text style={styles.tituloSecao}>
        Acompanhe suas leituras
      </Text>

      <View style={styles.cardLeitura}>
        <View style={styles.linhaLeitura}>
          <Ionicons
            name="book-outline"
            size={23}
            color="#db601e"
          />

          <Text style={styles.textoLeitura}>
            Livros em andamento
          </Text>

          <Text style={styles.valorLeitura}>
            {lendo}
          </Text>
        </View>

        <View style={styles.linhaLeitura}>
          <Ionicons
            name="bookmark-outline"
            size={23}
            color="#BA4303"
          />

          <Text style={styles.textoLeitura}>
            Livros para ler
          </Text>

          <Text style={styles.valorLeitura}>
            {livros.filter(
              (livro) => livro.status === 'Quero ler'
            ).length}
          </Text>
        </View>
      </View>

      {/* Atalhos */}
      <Text style={styles.tituloSecao}>
        Explore o Livly
      </Text>

      <TouchableOpacity
        style={styles.atalho}
        onPress={() => router.push('/(tabs)/livros')}
      >
        <View style={styles.iconeAtalho}>
          <Ionicons
            name="book"
            size={25}
            color="#BA4303"
          />
        </View>

        <View style={styles.infoAtalho}>
          <Text style={styles.tituloAtalho}>
            Minha estante
          </Text>

          <Text style={styles.descricaoAtalho}>
            Explore e organize seus livros.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color="#BA4303"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.atalho}
        onPress={() => router.push('/(tabs)/escrita')}
      >
        <View style={styles.iconeAtalho}>
          <Ionicons
            name="create-outline"
            size={25}
            color="#BA4303"
          />
        </View>

        <View style={styles.infoAtalho}>
          <Text style={styles.tituloAtalho}>
            Minha escrita
          </Text>

          <Text style={styles.descricaoAtalho}>
            Produza resenhas e redações.
          </Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={22}
          color="#BA4303"
        />
      </TouchableOpacity>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>
          Livly • Cada leitura é um novo capítulo.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F0E8',
  },

  cabecalho: {
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  nome: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F26C12',
  },

  subtitulo: {
    fontSize: 13,
    color: '#8B5329',
    marginTop: 4,
  },

  botaoPerfil: {
    backgroundColor: '#FEDDBF',
    padding: 12,
    borderRadius: 30,
  },

  boasVindas: {
    backgroundColor: '#FEDDBF',
    padding: 22,
    marginHorizontal: 20,
    borderRadius: 18,
  },

  cardTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#49382D',
    marginBottom: 10,
  },

  cardTexto: {
    fontSize: 15,
    color: '#8B5329',
    lineHeight: 23,
  },

  cardComunidade: {
    backgroundColor: '#BA4303',
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 18,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  comunidadeTexto: {
    flex: 1,
  },

  comunidadeTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  comunidadeDescricao: {
    fontSize: 12,
    color: '#FFFFFF',
    lineHeight: 19,
    marginTop: 7,
  },

  comunidadeLink: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FEDDBF',
    marginTop: 12,
  },

  tituloSecao: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#49382D',
    marginHorizontal: 22,
    marginTop: 28,
    marginBottom: 15,
  },

  estatisticas: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 10,
  },

  cardEstatistica: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingVertical: 17,
    alignItems: 'center',
  },

  numero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#49382D',
    marginTop: 8,
  },

  legenda: {
    fontSize: 12,
    color: '#8B5329',
    marginTop: 4,
  },

  cardLeitura: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingHorizontal: 17,
    borderRadius: 15,
  },

  linhaLeitura: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F0E8',
    gap: 12,
  },

  textoLeitura: {
    flex: 1,
    color: '#49382D',
    fontSize: 14,
  },

  valorLeitura: {
    fontWeight: 'bold',
    color: '#BA4303',
    fontSize: 16,
  },

  atalho: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  iconeAtalho: {
    backgroundColor: '#FEDDBF',
    padding: 12,
    borderRadius: 12,
  },

  infoAtalho: {
    flex: 1,
  },

  tituloAtalho: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#49382D',
  },

  descricaoAtalho: {
    fontSize: 12,
    color: '#8B5329',
    marginTop: 4,
  },

  rodape: {
    alignItems: 'center',
    padding: 25,
  },

  rodapeTexto: {
    color: '#8B5329',
    fontSize: 12,
  },
});
