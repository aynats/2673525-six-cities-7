import { Location } from './location.type.js';
import { User } from './user.type.js';

export const CityEnum = {
  Paris: 'Paris',
  Cologne: 'Cologne',
  Brussels: 'Brussels',
  Amsterdam: 'Amsterdam',
  Hamburg: 'Hamburg',
  Dusseldorf: 'Dusseldorf',
} as const;
export type City = (typeof CityEnum)[keyof typeof CityEnum];

export const HousingTypeEnum = {
  apartment: 'apartment',
  house: 'house',
  room: 'room',
  hotel: 'hotel',
} as const;
export type HousingType = (typeof HousingTypeEnum)[keyof typeof HousingTypeEnum];

export const GoodsEnum = {
  Breakfast: 'Breakfast',
  AirConditioning: 'Air conditioning',
  LaptopFriendlyWorkspace: 'Laptop friendly workspace',
  BabySeat: 'Baby seat',
  Washer: 'Washer',
  Towels: 'Towels',
  Fridge: 'Fridge',
} as const;
export type Goods = (typeof GoodsEnum)[keyof typeof GoodsEnum];

export type Offer = {
  title: string;
  description: string;
  date: Date;
  city: City;
  previewUrl: string;
  imagesUrl: string[];
  isPremium: boolean;
  isFavorite: boolean;
  rating: number;
  housingType: HousingType;
  roomCount: number;
  maxAdults: number;
  price: number;
  goods: Goods[];
  author: User;
  commentsCount: number;
  location: Location;
}
