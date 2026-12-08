
import { useState } from 'react';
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
import { useTextos } from '../../context/TextosContext';

export default function Escrita() {
  const { textos } = useTextos();

  const [filtro, setFiltro] = useState('Todos');

  const textosFiltrados = textos.filter((texto) => {
    if (filtro === 'Todos') return true;
    return texto.tipo === filtro;
  });

  function criarTexto(tipo: 'Resenha' | 'Redação') {
    router.push({
      pathname: '/editar-texto',
      params: { tipo },
    });
  }

  function abrirTexto(id: number, tipo: string) {
    router.push({
      pathname: '/editar-texto',
      params: {
        id: String(id),
        tipo,
      },
    });
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.titulo}>Minha escrita</Text>
        <Text style={styles.subtitulo}>
          Suas ideias ganham vida por aqui.
        </Text>
      </View>

      {/* Criar produções */}
      <View style={styles.criarArea}>
        <Text style={styles.tituloSecao}>
          O que vamos escrever hoje?
        </Text>

        <TouchableOpacity
          style={styles.botaoResenha}
          onPress={() => criarTexto('Resenha')}
        >
          <View style={styles.iconeBotao}>
            <Ionicons
              name="book-outline"
              size={27}
              color={Cores.terracota}
            />
          </View>

          <View style={styles.infoBotao}>
            <Text style={styles.tituloBotao}>Nova resenha</Text>
            <Text style={styles.descricaoBotao}>
              Registre suas impressões sobre uma leitura.
            </Text>
          </View>

          <Ionicons
            name="add-circle-outline"
            size={25}
            color={Cores.terracota}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoRedacao}
          onPress={() => criarTexto('Redação')}
        >
          <View style={styles.iconeBotao}>
            <Ionicons
              name="create-outline"
              size={27}
              color={Cores.terracota}
            />
          </View>

          <View style={styles.infoBotao}>
            <Text style={styles.tituloBotao}>Nova redação</Text>
            <Text style={styles.descricaoBotao}>
              Pratique sua escrita para os vestibulares.
            </Text>
          </View>

          <Ionicons
            name="add-circle-outline"
            size={25}
            color={Cores.terracota}
          />
        </TouchableOpacity>
      </View>

      {/* Resumo */}
      <View style={styles.resumo}>
        <View style={styles.resumoItem}>
          <Text style={styles.resumoNumero}>{textos.length}</Text>
          <Text style={styles.resumoLegenda}>Produções</Text>
        </View>

        <View style={styles.divisor} />

        <View style={styles.resumoItem}>
          <Text style={styles.resumoNumero}>
            {textos.filter((t) => t.tipo === 'Resenha').length}
          </Text>
          <Text style={styles.resumoLegenda}>Resenhas</Text>
        </View>

        <View style={styles.divisor} />

        <View style={styles.resumoItem}>
          <Text style={styles.resumoNumero}>
            {textos.filter((t) => t.tipo === 'Redação').length}
          </Text>
          <Text style={styles.resumoLegenda}>Redações</Text>
        </View>
      </View>

      {/* Lista de produções */}
      <View style={styles.listaArea}>
        <Text style={styles.tituloSecao}>Minhas produções</Text>

        <View style={styles.filtros}>
          {['Todos', 'Resenha', 'Redação'].map((opcao) => (
            <TouchableOpacity
              key={opcao}
              style={[
                styles.filtro,
                filtro === opcao && styles.filtroAtivo,
              ]}
              onPress={() => setFiltro(opcao)}
            >
              <Text
                style={[
                  styles.filtroTexto,
                  filtro === opcao && styles.filtroTextoAtivo,
                ]}
              >
                {opcao === 'Todos' ? 'Todas' : opcao + 's'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {textosFiltrados.length === 0 ? (
          <View style={styles.vazio}>
            <Ionicons
              name="documents-outline"
              size={45}
              color={Cores.pessego}
            />

            <Text style={styles.vazioTitulo}>
              Nenhuma produção encontrada
            </Text>

            <Text style={styles.vazioTexto}>
              Suas resenhas e redações salvas aparecerão aqui.
            </Text>
          </View>
        ) : (
          textosFiltrados.map((texto) => (
            <TouchableOpacity
              key={texto.id}
              style={styles.cardTexto}
              onPress={() => abrirTexto(texto.id, texto.tipo)}
            >
              <View style={styles.iconeTexto}>
                <Ionicons
                  name={
                    texto.tipo === 'Resenha'
                      ? 'book-outline'
                      : 'document-text-outline'
                  }
                  size={26}
                  color={Cores.terracota}
                />
              </View>

              <View style={styles.infoTexto}>
                <Text style={styles.nomeTexto} numberOfLines={1}>
                  {texto.titulo}
                </Text>

                <Text style={styles.tipoTexto}>
                  {texto.tipo}
                </Text>

                {texto.livro ? (
                  <Text style={styles.livroTexto} numberOfLines={1}>
                    Livro: {texto.livro}
                  </Text>
                ) : null}

                <Text style={styles.dataTexto}>
                  {texto.data}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={21}
                color={Cores.terracota}
              />
            </TouchableOpacity>
          ))
        )}
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>
          Cada palavra conta uma história.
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
    paddingBottom: 25,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Cores.preto,
  },

  subtitulo: {
    fontSize: 14,
    color: Cores.terracota,
    marginTop: 6,
  },

  criarArea: {
    paddingHorizontal: 20,
  },

  tituloSecao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: Cores.preto,
    marginBottom: 15,
  },

  botaoResenha: {
    backgroundColor: Cores.pessegoClaro,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },

  botaoRedacao: {
    backgroundColor: Cores.pessego,
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  iconeBotao: {
    backgroundColor: Cores.branco,
    padding: 11,
    borderRadius: 12,
  },

  infoBotao: {
    flex: 1,
  },

  tituloBotao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Cores.preto,
  },

  descricaoBotao: {
    fontSize: 12,
    color: Cores.terracota,
    marginTop: 4,
  },

  resumo: {
    backgroundColor: Cores.branco,
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 15,
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  resumoItem: {
    alignItems: 'center',
    flex: 1,
  },

  resumoNumero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Cores.laranja,
  },

  resumoLegenda: {
    fontSize: 12,
    color: Cores.terracota,
    marginTop: 4,
  },

  divisor: {
    width: 1,
    height: 35,
    backgroundColor: Cores.pessegoClaro,
  },

  listaArea: {
    paddingHorizontal: 20,
    marginTop: 30,
  },

  filtros: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 18,
  },

  filtro: {
    paddingVertical: 9,
    paddingHorizontal: 17,
    borderRadius: 20,
    backgroundColor: Cores.pessegoClaro,
  },

  filtroAtivo: {
    backgroundColor: Cores.terracota,
  },

  filtroTexto: {
    color: Cores.terracota,
    fontSize: 12,
    fontWeight: '600',
  },

  filtroTextoAtivo: {
    color: Cores.branco,
  },

  vazio: {
    backgroundColor: Cores.branco,
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
  },

  vazioTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Cores.preto,
    marginTop: 13,
  },

  vazioTexto: {
    fontSize: 13,
    color: Cores.terracota,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 20,
  },

  cardTexto: {
    backgroundColor: Cores.branco,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },

  iconeTexto: {
    backgroundColor: Cores.pessegoClaro,
    padding: 13,
    borderRadius: 12,
  },

  infoTexto: {
    flex: 1,
  },

  nomeTexto: {
    fontSize: 15,
    fontWeight: 'bold',
    color: Cores.preto,
  },

  tipoTexto: {
    fontSize: 12,
    color: Cores.laranja,
    fontWeight: 'bold',
    marginTop: 4,
  },

  livroTexto: {
    fontSize: 12,
    color: Cores.terracota,
    marginTop: 4,
  },

  dataTexto: {
    fontSize: 11,
    color: '#888888',
    marginTop: 5,
  },

  rodape: {
    padding: 25,
    alignItems: 'center',
  },

  rodapeTexto: {
    color: Cores.terracota,
    fontSize: 12,
  },
});
