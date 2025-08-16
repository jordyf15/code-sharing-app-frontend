import { Snippet, SnippetLanguage, SnippetTheme } from "../models/snippet";
import SnippetRepository from "../repositories/snippet";

interface SnippetUsecase {
  snippetRepo: SnippetRepository;

  getSnippet: (id: string) => Promise<Snippet>;
  postSnippet: (
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ) => Promise<Snippet>;
  updateSnippet: (
    id: string,
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ) => Promise<Snippet>;
}

class RealSnippetUsecase implements SnippetUsecase {
  snippetRepo: SnippetRepository;

  constructor(snippetRepo: SnippetRepository) {
    this.snippetRepo = snippetRepo;
  }

  async getSnippet(id: string) {
    const resp = await this.snippetRepo.getSnippet(id);

    return resp;
  }

  async postSnippet(
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ) {
    const resp = await this.snippetRepo.postSnippet(code, language, theme);

    return resp;
  }

  async updateSnippet(
    id: string,
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ) {
    const resp = await this.snippetRepo.updateSnippet(
      id,
      code,
      language,
      theme
    );

    return resp;
  }
}

export const NewSnippetUsecase: (
  SnippetRepository: SnippetRepository
) => SnippetUsecase = (snippetRepository) =>
  new RealSnippetUsecase(snippetRepository);

export default SnippetUsecase;
