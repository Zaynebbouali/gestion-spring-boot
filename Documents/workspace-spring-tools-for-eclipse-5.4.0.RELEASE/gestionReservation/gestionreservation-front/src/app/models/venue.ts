
import { Category } from './category';

export interface Venue {
  id?: number;
  name: string;
  city: string;
  capacity: number;
  category: Category | null;
}
