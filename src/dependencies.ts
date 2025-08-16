import { NewSnippetRepository } from "./repositories/snippet";
import SnippetUsecase, { NewSnippetUsecase } from "./usecases/snippet";

interface Usecases {
  snippet: SnippetUsecase;
}

interface Dependencies {
  usecases: Usecases;
}

const snippetRepo = NewSnippetRepository();

const snippetUsecase = NewSnippetUsecase(snippetRepo);

const dependencies: Dependencies = {
  usecases: {
    snippet: snippetUsecase,
  },
};

export default dependencies;
