
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import Cores from '../../constants/cores';
import { useLivros } from '../../context/LivrosContext';
import { useTextos } from '../../context/TextosContext';

export default function Perfil() {
  const { livros } = useLivros();
  const { textos } = useTextos();

  const concluidos = livros.filter(
    (livro) => livro.status === 'Concluído'
  ).length;

  const lendo = livros.filter(
    (livro) => livro.status === 'Lendo'
  ).length;

  const queroLer = livros.filter(
    (livro) => livro.status === 'Quero ler'
  ).length;

  const resenhas = textos.filter(
    (texto) => texto.tipo === 'Resenha'
  ).length;

  const redacoes = textos.filter(
    (texto) => texto.tipo === 'Redação'
  ).length;

  const progresso = livros.length > 0
    ? (concluidos / livros.length) * 100
    : 0;

  const textosRecentes = [...textos].reverse().slice(0, 3);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho do perfil */}
      <View style={styles.header}>
        <Text style={styles.tituloPagina}>Meu perfil</Text>

        <View style={styles.avatar}>
          <Ionicons
            name="person-outline"
            size={48}
            color={Cores.terracota}
          />
        </View>

        <Text style={styles.nome}>Dani</Text>

        <Text style={styles.descricao}>
          Minha jornada literária
        </Text>

        <View style={styles.etiqueta}>
          <Ionicons
            name="book-outline"
            size={15}
            color={Cores.terracota}
          />
          <Text style={styles.etiquetaTexto}>
            Leitor Livly
          </Text>
        </View>
      </View>

      {/* Resumo geral */}
      <View style={styles.resumo}>
        <View style={styles.resumoItem}>
          <Text style={styles.numero}>{livros.length}</Text>
          <Text style={styles.legenda}>Livros</Text>
        </View>

        <View style={styles.divisor} />

        <View style={styles.resumoItem}>
          <Text style={styles.numero}>{concluidos}</Text>
          <Text style={styles.legenda}>Concluídos</Text>
        </View>

        <View style={styles.divisor} />

        <View style={styles.resumoItem}>
          <Text style={styles.numero}>{textos.length}</Text>
          <Text style={styles.legenda}>Produções</Text>
        </View>
      </View>

      {/* Progresso de leitura */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>
          Minha jornada de leitura
        </Text>

        <View style={styles.progressoCabecalho}>
          <Text style={styles.textoProgresso}>
            Livros concluídos
          </Text>

          <Text style={styles.porcentagem}>
            {Math.round(progresso)}%
          </Text>
        </View>

        <View style={styles.barraFundo}>
          <View
            style={[
              styles.barraProgresso,
              { width: `${progresso}%` },
            ]}
          />
        </View>

        <View style={styles.statusLinha}>
          <View style={styles.statusItem}>
            <View style={[styles.ponto, { backgroundColor: Cores.laranja }]} />
            <Text style={styles.statusTexto}>
              {concluidos} concluídos
            </Text>
          </View>

          <View style={styles.statusItem}>
            <View style={[styles.ponto, { backgroundColor: Cores.pessego }]} />
            <Text style={styles.statusTexto}>
              {lendo} lendo
            </Text>
          </View>

          <View style={styles.statusItem}>
            <View style={[styles.ponto, { backgroundColor: Cores.pessegoClaro }]} />
            <Text style={styles.statusTexto}>
              {queroLer} quero ler
            </Text>
          </View>
        </View>
      </View>

      {/* Produções */}
      <View style={styles.secao}>
        <View style={styles.tituloComLink}>
          <Text style={styles.tituloSecao}>
            Minha escrita
          </Text>

          <TouchableOpacity
            onPress={() => router.push('/(tabs)/escrita')}
          >
            <Text style={styles.verTudo}>Ver tudo</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.producoes}>
          <View style={styles.producaoItem}>
            <View style={styles.iconeProducao}>
              <Ionicons
                name="book-outline"
                size={24}
                color={Cores.terracota}
              />
            </View>

            <Text style={styles.numeroProducao}>
              {resenhas}
            </Text>

            <Text style={styles.legendaProducao}>
              Resenhas
            </Text>
          </View>

          <View style={styles.producaoItem}>
            <View style={styles.iconeProducao}>
              <Ionicons
                name="document-text-outline"
                size={24}
                color={Cores.terracota}
              />
            </View>

            <Text style={styles.numeroProducao}>
              {redacoes}
            </Text>

            <Text style={styles.legendaProducao}>
              Redações
            </Text>
          </View>
        </View>
      </View>

      {/* Produções recentes */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>
          Produções recentes
        </Text>

        {textosRecentes.length === 0 ? (
          <View style={styles.vazio}>
            <Ionicons
              name="document-text-outline"
              size={30}
              color={Cores.pessego}
            />

            <Text style={styles.vazioTexto}>
              Suas produções aparecerão aqui.
            </Text>
          </View>
        ) : (
          textosRecentes.map((texto) => (
            <TouchableOpacity
              key={texto.id}
              style={styles.textoRecente}
              onPress={() =>
                router.push({
                  pathname: '/editar-texto',
                  params: {
                    id: String(texto.id),
                    tipo: texto.tipo,
                  },
                })
              }
            >
              <View style={styles.iconeRecente}>
                <Ionicons
                  name={
                    texto.tipo === 'Resenha'
                      ? 'book-outline'
                      : 'create-outline'
                  }
                  size={21}
                  color={Cores.terracota}
                />
              </View>

              <View style={styles.infoRecente}>
                <Text style={styles.nomeRecente} numberOfLines={1}>
                  {texto.titulo}
                </Text>

                <Text style={styles.tipoRecente}>
                  {texto.tipo} • {texto.data}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={Cores.terracota}
              />
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* Atalhos */}
      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>
          Acessos rápidos
        </Text>

        <TouchableOpacity
          style={styles.atalho}
          onPress={() => router.push('/(tabs)/livros')}
        >
          <Ionicons
            name="library-outline"
            size={23}
            color={Cores.terracota}
          />

          <Text style={styles.atalhoTexto}>
            Minha estante
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color={Cores.terracota}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.atalho}
          onPress={() => router.push('/(tabs)/escrita')}
        >
          <Ionicons
            name="create-outline"
            size={23}
            color={Cores.terracota}
          />

          <Text style={styles.atalhoTexto}>
            Minhas produções
          </Text>

          <Ionicons
            name="chevron-forward"
            size={20}
            color={Cores.terracota}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.logo}>Livly.</Text>
        <Text style={styles.rodapeTexto}>
          Cada leitura é um novo capítulo.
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
    alignItems: 'center',
    paddingTop: 35,
    paddingBottom: 25,
  },

  tituloPagina: {
    alignSelf: 'flex-start',
    fontSize: 27,
    fontWeight: 'bold',
    color: Cores.preto,
    marginLeft: 22,
    marginBottom: 25,
  },

  avatar: {
    width: 105,
    height: 105,
    borderRadius: 60,
    backgroundColor: Cores.pessegoClaro,
    justifyContent: 'center',
    alignItems: 'center',
  },

  nome: {
    fontSize: 23,
    fontWeight: 'bold',
    color: Cores.preto,
    marginTop: 13,
  },

  descricao: {
    fontSize: 13,
    color: Cores.terracota,
    marginTop: 5,
  },

  etiqueta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Cores.pessegoClaro,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
    gap: 6,
  },

  etiquetaTexto: {
    color: Cores.terracota,
    fontSize: 12,
    fontWeight: 'bold',
  },

  resumo: {
    backgroundColor: Cores.branco,
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  resumoItem: {
    flex: 1,
    alignItems: 'center',
  },

  numero: {
    fontSize: 25,
    fontWeight: 'bold',
    color: Cores.laranja,
  },

  legenda: {
    fontSize: 12,
    color: Cores.terracota,
    marginTop: 4,
  },

  divisor: {
    width: 1,
    height: 35,
    backgroundColor: Cores.pessegoClaro,
  },

  secao: {
    marginHorizontal: 20,
    marginTop: 28,
  },

  tituloSecao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 15,
  },

  progressoCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  textoProgresso: {
    color: Cores.terracota,
    fontSize: 13,
  },

  porcentagem: {
    fontWeight: 'bold',
    color: Cores.laranja,
  },

  barraFundo: {
    height: 10,
    backgroundColor: Cores.pessegoClaro,
    borderRadius: 10,
    overflow: 'hidden',
  },

  barraProgresso: {
    height: '100%',
    backgroundColor: Cores.laranja,
    borderRadius: 10,
  },

  statusLinha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 13,
    marginTop: 14,
  },

  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  ponto: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  statusTexto: {
    fontSize: 11,
    color: Cores.terracota,
  },

  tituloComLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  verTudo: {
    color: Cores.laranja,
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 15,
  },

  producoes: {
    flexDirection: 'row',
    gap: 12,
  },

  producaoItem: {
    flex: 1,
    backgroundColor: Cores.branco,
    borderRadius: 15,
    alignItems: 'center',
    padding: 18,
  },

  iconeProducao: {
    backgroundColor: Cores.pessegoClaro,
    padding: 12,
    borderRadius: 12,
  },

  numeroProducao: {
    fontSize: 23,
    fontWeight: 'bold',
    color: Cores.laranja,
    marginTop: 10,
  },

  legendaProducao: {
    color: Cores.terracota,
    fontSize: 12,
    marginTop: 4,
  },

  vazio: {
    backgroundColor: Cores.branco,
    borderRadius: 14,
    padding: 22,
    alignItems: 'center',
  },

  vazioTexto: {
    color: Cores.terracota,
    fontSize: 13,
    marginTop: 9,
  },

  textoRecente: {
    backgroundColor: Cores.branco,
    padding: 14,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },

  iconeRecente: {
    backgroundColor: Cores.pessegoClaro,
    padding: 11,
    borderRadius: 11,
  },

  infoRecente: {
    flex: 1,
  },

  nomeRecente: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Cores.preto,
  },

  tipoRecente: {
    fontSize: 11,
    color: Cores.terracota,
    marginTop: 5,
  },

  atalho: {
    backgroundColor: Cores.branco,
    padding: 16,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 10,
  },

  atalhoTexto: {
    flex: 1,
    fontSize: 14,
    color: Cores.preto,
    fontWeight: '600',
  },

  rodape: {
    alignItems: 'center',
    padding: 30,
    marginTop: 10,
  },

  logo: {
    fontSize: 25,
    fontWeight: 'bold',
    color: Cores.laranja,
  },

  rodapeTexto: {
    fontSize: 11,
    color: Cores.terracota,
    marginTop: 5,
  },
});
