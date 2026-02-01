export interface ArxivPaper {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  categories: string[];
  published: string;
  link: string;
  pdfLink: string;
}

export interface FetchPapersResponse {
  papers: ArxivPaper[];
  cached: boolean;
  timestamp: string;
}
