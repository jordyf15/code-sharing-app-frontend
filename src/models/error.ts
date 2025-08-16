export default interface ErrorResponse {
  errors: Error[];
}

interface Error {
  message: string;
  code: ErrorCode;
}

export enum ErrorCode {
  // general errors
  RecordNotFound = 102,
}
