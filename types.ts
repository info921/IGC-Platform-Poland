export interface Guest {
  name: string;
  role: string;
}

export interface EventDetails {
  title: string;
  date: string;
  time: string;
  location: string;
  missionName: string;
}

export enum ViewState {
  BRIEFING,
  DETAILS,
  ACCEPTED
}