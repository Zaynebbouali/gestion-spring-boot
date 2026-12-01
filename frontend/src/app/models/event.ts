export interface EventItem {
  id?: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  capacity: number;

  venue: {
    id: number;
    name?: string;
    city?: string;
    capacity?: number;
  };

  category?: {
    id: number;
    name?: string;
    description?: string;
  };
}
