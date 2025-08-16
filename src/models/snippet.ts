export type SnippetLanguage = "Javascript" | "CSS" | "HTML";
export type SnippetTheme = "Dark" | "Light";

export interface Snippet {
  id: string;
  code: string;
  language: SnippetLanguage;
  theme: SnippetTheme;
}
