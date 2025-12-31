
// ------------------------------------------------------------------ //
//  📱 NAVIGATION TYPE DEFINITIONS
// ------------------------------------------------------------------ //

export type RootStackParamList = {
  Welcome: undefined;
  EthicalWarning: undefined;
  TermsOfService: undefined;
  MainTabs: undefined;
  IdeaDetail: { idea: any };
};

export type MainTabParamList = {
  Generate: undefined;
  SavedIdeas: undefined;
  Profile: undefined;
};

export type GenerateStackParamList = {
  GenerateHome: undefined;
  DateTypeSelection: undefined;
  Results: undefined;
};

// Screen component prop types
export interface ScreenProps<T extends keyof RootStackParamList> {
  navigation: any;
  route: {
    params: RootStackParamList[T];
  };
}

export interface TabScreenProps<T extends keyof MainTabParamList> {
  navigation: any;
  route: {
    params: MainTabParamList[T];
  };
}

export interface GenerateStackProps<T extends keyof GenerateStackParamList> {
  navigation: any;
  route: {
    params: GenerateStackParamList[T];
  };
}
