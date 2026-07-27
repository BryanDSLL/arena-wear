export type Category = 'T-Shirt' | 'Hoodie' | 'Pants' | 'Accessories';
export type Size = 'P' | 'M' | 'G' | 'GG' | 'Oversized' | 'One Size';
export type Color = 'Black' | 'Off-White' | 'Grey';

export interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  category: Category;
  sizes: Size[];
  colors: Color[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Moletom Void',
    price: 'R$ 289,90',
    imageUrl: '/img/moletom_preto.png',
    category: 'Hoodie',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Black']
  },
  {
    id: '2',
    name: 'Camisa Oversized Off-White',
    price: 'R$ 149,90',
    imageUrl: '/img/camisa_offwhite.png',
    category: 'T-Shirt',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Off-White']
  },
  {
    id: '3',
    name: 'Jeans Asfalto',
    price: 'R$ 319,90',
    imageUrl: '/img/jeans_cinza.png',
    category: 'Pants',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Grey']
  },
  {
    id: '4',
    name: 'Moletom Névoa',
    price: 'R$ 289,90',
    imageUrl: '/img/moletom_cinza.png',
    category: 'Hoodie',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Grey']
  },
  {
    id: '5',
    name: 'Camisa Stealth',
    price: 'R$ 149,90',
    imageUrl: '/img/camisa_preta.png',
    category: 'T-Shirt',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Black']
  },
  {
    id: '6',
    name: 'Boné Ctrl',
    price: 'R$ 89,90',
    imageUrl: '/img/bone_preto.png',
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Black']
  },
  {
    id: '7',
    name: 'Jeans Void',
    price: 'R$ 319,90',
    imageUrl: '/img/jeans_preto.png',
    category: 'Pants',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Black']
  },
  {
    id: '8',
    name: 'Jeans Algodão Cru',
    price: 'R$ 319,90',
    imageUrl: '/img/jeans_offwhite.png',
    category: 'Pants',
    sizes: ['P', 'M', 'G', 'GG'],
    colors: ['Off-White']
  },
  {
    id: '9',
    name: 'Camisa Névoa',
    price: 'R$ 149,90',
    imageUrl: '/img/camisa_cinza.png',
    category: 'T-Shirt',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Grey']
  },
  {
    id: '10',
    name: 'Moletom Algodão Cru',
    price: 'R$ 289,90',
    imageUrl: '/img/moletom_offwhite.png',
    category: 'Hoodie',
    sizes: ['P', 'M', 'G', 'GG', 'Oversized'],
    colors: ['Off-White']
  }
];
