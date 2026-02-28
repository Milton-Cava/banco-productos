export type Producto = {
  id: string;
  name: string;
  logo:string
  description: string;
  date_release: string;
  date_revision: string;
  
};

export type IData = {
  page: number;
  pageSize: number;
  next: string | null;
  previous: string | null;
  data: Producto[];
};
export type UpdateProducto = {
  id: string;
  data: Partial<Omit<Producto, 'id'>>;
};