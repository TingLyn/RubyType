export interface TokenData {
  original: string;
  ipa: string;
  meaning: string;
  isPunctuation: boolean;
}

export interface ProcessingStatus {
  isLoading: boolean;
  error: string | null;
}