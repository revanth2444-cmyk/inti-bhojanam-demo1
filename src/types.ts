/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'menu' | 'about' | 'contact';

export interface MenuItem {
  id: string;
  name: string;
  teluguName?: string;
  description: string;
  price: number;
  category: 'bhojanam' | 'tiffins' | 'specialties' | 'pickles' | 'drinks';
  imageUrl: string;
  isVeg: boolean;
  isPopular?: boolean;
  isSpicy?: 'high' | 'medium' | 'low' | 'none';
  tags?: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  initials: string;
  verified: boolean;
}

export interface ContactInfo {
  name: string;
  teluguName: string;
  address: string;
  locationDetails: string;
  city: string;
  pincode: string;
  phone: string;
  whatsappNumber: string;
  plusCode: string;
  googleMapEmbedUrl: string;
  timing: {
    days: string;
    hours: string;
  };
}
