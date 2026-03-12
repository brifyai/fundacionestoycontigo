export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  streamingText: string;
}

export enum ViewState {
  LANDING = 'LANDING',
  STUDENTS = 'STUDENTS',
  HOST_COMPANIES = 'HOST_COMPANIES',
  PARTNERS = 'PARTNERS',
  TEACHERS = 'TEACHERS',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT'
}