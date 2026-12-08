
import { createContext, useContext, useState, ReactNode } from 'react';

export type Livro = {
  id: number;
  titulo: string;
  autor: string;
  vestibular: string;
  status: string;
  capa: string;
  sinopse: string;
};

type LivrosContextType = {
  livros: Livro[];
  adicionarLivro: (livro: Livro) => void;
  atualizarLivro: (livro: Livro) => void;
  excluirLivro: (id: number) => void;
};

const LivrosContext = createContext<LivrosContextType | undefined>(undefined);

const livrosIniciais: Livro[] = [
  {
    id: 1,
    titulo: 'Nebulosas',
    autor: 'Narcisa Amália',
    vestibular: 'Fuvest 2027',
    status: 'Concluído',
    capa: 'nebulosas',
    sinopse: 'Coletânea de poemas de Narcisa Amália, importante autora da literatura brasileira.',
  },
  {
    id: 2,
    titulo: 'No seu pescoço',
    autor: 'Colleen Hoover',
    vestibular: 'Unicamp 2027',
    status: 'Lendo',
    capa: 'noSeuPescoco',
    sinopse: 'Livro cadastrado na estante do leitor.',
  },
  {
    id: 3,
    titulo: 'Memórias de Martha',
    autor: 'Julia L. de Almeida',
    vestibular: 'Fuvest 2027',
    status: 'Quero ler',
    capa: 'memoriasMartha',
    sinopse: 'Narrativa de Júlia Lopes de Almeida sobre a trajetória de uma personagem feminina.',
  },
  {
    id: 4,
    titulo: 'Morangos Mofados',
    autor: 'Caio Fernando Abreu',
    vestibular: 'Unicamp 2027',
    status: 'Quero ler',
    capa: 'morangosMofados',
    sinopse: 'Coletânea de contos de Caio Fernando Abreu.',
  },
];

export function LivrosProvider({ children }: { children: ReactNode }) {
  const [livros, setLivros] = useState<Livro[]>(livrosIniciais);

  function adicionarLivro(livro: Livro) {
    setLivros((atuais) => [...atuais, livro]);
  }

  function atualizarLivro(livroAtualizado: Livro) {
    setLivros((atuais) =>
      atuais.map((livro) =>
        livro.id === livroAtualizado.id ? livroAtualizado : livro
      )
    );
  }

function excluirLivro(id: number) {
  setLivros((atuais) =>
    atuais.filter((livro) => livro.id !== id)
  );
}

  return (
    <LivrosContext.Provider
      value={{ livros, adicionarLivro, atualizarLivro, excluirLivro }}
    >
      {children}
    </LivrosContext.Provider>
  );
}

export function useLivros() {
  const contexto = useContext(LivrosContext);

  if (!contexto) {
    throw new Error('useLivros precisa estar dentro de LivrosProvider.');
  }

  return contexto;
}
