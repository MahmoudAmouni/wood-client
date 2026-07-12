export interface PriceListItem {
  id: string;
  category: string;
  length: number;
  width: number;
  thickness: number;
  volumeM3: number;
  pricePerM3: number;
  pricePerPiece: number;
  order: number;
}

export interface CreatePriceListItemInput {
  category: string;
  length: number;
  width: number;
  thickness: number;
  volumeM3: number;
  pricePerM3: number;
  pricePerPiece: number;
}

export interface UpdatePriceListItemInput {
  category?: string;
  length?: number;
  width?: number;
  thickness?: number;
  volumeM3?: number;
  pricePerM3?: number;
  pricePerPiece?: number;
}
