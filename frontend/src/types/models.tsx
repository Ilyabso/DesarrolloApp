// Un único archivo de tipos usado por toda la app
export type Product = {
  id: number;
  name: string;
  price: number;
  thumbnail: string;
  rating?: number;
  description?: string;
  category_id?: number;
  subcategory_id?: number;
};

export type ProductFull = Product & {
  images?: { url: string }[];
  reviews?: Review[];
  category_name?: string;
  subcategory_name?: string;
};

export type Review = {
  id: number;
  rating: number;
  comment: string;
  user_name: string;
  created_at: string;
};
