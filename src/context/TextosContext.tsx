
import { createContext, useContext, useState, ReactNode } from 'react';

export type Texto = {
  id: number;
  titulo: string;
  conteudo: string;
  tipo: 'Resenha' | 'Redação';
  livro: string;
  data: string;
};

type TextosContextType = {
  textos: Texto[];
  adicionarTexto: (texto: Texto) => void;
  atualizarTexto: (texto: Texto) => void;
  excluirTexto: (id: number) => void;
};

const TextosContext = createContext<TextosContextType | undefined>(undefined);

export function TextosProvider({ children }: { children: ReactNode }) {
  const [textos, setTextos] = useState<Texto[]>([]);

  function adicionarTexto(texto: Texto) {
    setTextos((atuais) => [...atuais, texto]);
  }

  function atualizarTexto(textoAtualizado: Texto) {
    setTextos((atuais) =>
      atuais.map((texto) =>
        texto.id === textoAtualizado.id ? textoAtualizado : texto
      )
    );
  }

  function excluirTexto(id: number) {
    setTextos((atuais) =>
      atuais.filter((texto) => texto.id !== id)
    );
  }

  return (
    <TextosContext.Provider
      value={{ textos, adicionarTexto, atualizarTexto, excluirTexto }}
    >
      {children}
    </TextosContext.Provider>
  );
}

export function useTextos() {
  const contexto = useContext(TextosContext);

  if (!contexto) {
    throw new Error('useTextos precisa estar dentro de TextosProvider.');
  }

  return contexto;
}
