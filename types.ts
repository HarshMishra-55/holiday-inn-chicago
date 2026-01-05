
export interface NavItem {
  label: string;
  path: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  description: string;
  size: string;
  features: string[];
  imageUrl: string;
}

export interface AmenityItem {
  title: string;
  description: string;
  iconName: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  requirements: string;
  imageUrl: string;
}
