export interface Size {
  width: number;
  height: number;
}

export interface Comment {
  id: number;
  productId: number;
  description: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  imageUrl: string;
  count: number;
  size: Size;
  weight: string;
  comments: Comment[];
}
