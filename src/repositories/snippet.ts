import { serializeResponse } from "../apis/apiHelper";
import { Snippet, SnippetLanguage, SnippetTheme } from "../models/snippet";

export interface SnippetRepository {
  getSnippet(id: string): Promise<Snippet>;
  postSnippet(
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ): Promise<Snippet>;
  updateSnippet(
    id: string,
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ): Promise<Snippet>;
}

class RealSnippetRepository implements SnippetRepository {
  async getSnippet(id: string) {
    return fetch(`${process.env.REACT_APP_API_URL}/snippets/${id}`).then(
      serializeResponse<Snippet>()
    );
  }

  async postSnippet(
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ) {
    const formData = new FormData();
    formData.append("code", code);
    formData.append("language", language);
    formData.append("theme", theme);

    return fetch(`${process.env.REACT_APP_API_URL}/snippets`, {
      method: "POST",
      body: formData,
    }).then(serializeResponse<Snippet>());
  }

  async updateSnippet(
    id: string,
    code: string,
    language: SnippetLanguage,
    theme: SnippetTheme
  ): Promise<Snippet> {
    const formData = new FormData();
    formData.append("code", code);
    formData.append("language", language);
    formData.append("theme", theme);

    return fetch(`${process.env.REACT_APP_API_URL}/snippets/${id}`, {
      method: "PATCH",
      body: formData,
    }).then(serializeResponse<Snippet>());
  }
}

export const NewSnippetRepository: () => SnippetRepository = () =>
  new RealSnippetRepository();

export default SnippetRepository;
