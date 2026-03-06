
export type UserRole = 'ADMIN' | 'USER';
export type ListingStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  profileImage?: string;
  status: 'ACTIVE' | 'BANNED';
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
}

export interface Listing {
  id: string;
  userId: string;
  categoryId: string;
  locationId: string;
  businessName: string;
  title: string;
  description: string;
  shortDescription: string;
  featuredImage: string;
  galleryImages?: string[];
  websiteUrl?: string;
  phone?: string;
  whatsapp?: string;
  status: ListingStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  metaTitle?: string;
  metaDescription?: string;
  status: 'DRAFT' | 'PUBLISHED';
  createdAt: Date;
}
