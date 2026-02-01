
export enum DadPersonality {
  LOGICAL = 'Logical & Practical',
  PROTECTIVE = 'Safety First',
  BUDGET_CONSCIOUS = 'Money Wise',
  FUN_LOVING = 'Experience Focused'
}

export interface PitchData {
  openingStatement: string;
  keyArguments: string[];
  counterArgs: {
    concern: string;
    rebuttal: string;
  }[];
  closingDeal: string;
}

export interface SlideContent {
  title: string;
  content: string;
  type: 'intro' | 'logic' | 'budget' | 'safety' | 'deal';
  icon: string;
}
