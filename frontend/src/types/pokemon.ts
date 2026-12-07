export interface Pokemon {
  id: number;
  nom: string;
  type: string;
  niveau?: number; 
  image: string;
  estEvolue: boolean;
  estCapture: boolean;
}