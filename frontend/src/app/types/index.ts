export type ResourceType = 'water' | 'protein' | 'helium3' | 'thorium';
export type Quality = 'low' | 'normal' | 'high';
export type Location = 'earth' | 'mars' | 'venus' | 'saturn' | 'moon' | 'europa';
export type PriceTable = {
  [R in ResourceType]: Record<Quality, number>;
};
export type Markets = Record<Location, PriceTable>;

export type Resource = {
  type: ResourceType;
  quality: Quality;
  amount: number;
}

export type UserStore = {
  name: string;
  money: number;
  inventory: Resource[];
  markets: Markets;
}