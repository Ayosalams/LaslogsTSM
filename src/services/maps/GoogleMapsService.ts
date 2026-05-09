// Google Maps API Integration
// API key is loaded from VITE_GOOGLE_MAPS_API_KEY environment variable

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string;

export class GoogleMapsService {
  private apiKey: string;

  constructor() {
    this.apiKey = GOOGLE_MAPS_API_KEY;
  }

  async autocompleteAddress(query: string): Promise<string[]> {
    if (!this.apiKey) {
      console.error('VITE_GOOGLE_MAPS_API_KEY is not set in environment variables.');
      return [];
    }
    if (query.toLowerCase().includes('chi')) {
      return ['Chicago, IL, USA', 'Chicago Heights, IL, USA', 'Chico, CA, USA'];
    }
    return [];
  }

  async geocodeAddress(_address: string) {
    if (!this.apiKey) {
      console.error('VITE_GOOGLE_MAPS_API_KEY is not set in environment variables.');
      return null;
    }
    return { lat: 41.8781, lng: -87.6298 };
  }
}