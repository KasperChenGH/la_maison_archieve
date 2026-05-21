import type { Product } from "@/components/ProductCard";

export const bestSellers: Product[] = [
  { id: "dior-saddle-1", name: "Dior Saddle Bag — Medium", brand: "Dior", price: 98000, badge: "熱銷", category: "bags" },
  { id: "celine-triomphe-1", name: "Celine Triomphe Chain Bag", brand: "Celine", price: 72000, badge: "新品", category: "bags" },
  { id: "miumiu-wander-1", name: "Miu Miu Wander Matelassé Bag", brand: "Miu Miu", price: 65000, badge: "限量", category: "bags" },
  { id: "lamer-1", name: "La Mer Crème de la Mer 60ml", brand: "La Mer", price: 8900, originalPrice: 9800, badge: "特價", category: "beauty" },
  { id: "cle-de-peau-1", name: "Clé de Peau The Serum 75ml", brand: "Clé de Peau", price: 14200, badge: "熱銷", category: "beauty" },
  { id: "sisley-1", name: "Sisley Black Rose Cream Mask", brand: "Sisley", price: 5600, category: "beauty" },
  { id: "issey-miyake-1", name: "Issey Miyake Bao Bao Tote — Ice", brand: "Issey Miyake", price: 22000, badge: "新品", category: "japan" },
  { id: "shiseido-1", name: "Shiseido Vital Perfection Eye Cream 25ml", brand: "Shiseido", price: 4800, badge: "熱銷", category: "japan" },
];

export const japanEdit: Product[] = [
  { id: "cosme-decorte-1", name: "Cosme Decorté AQ Meliority Serum", brand: "Cosme Decorté", price: 18000, badge: "新品", category: "japan" },
  { id: "snidel-1", name: "SNIDEL Floral Midi Dress", brand: "SNIDEL", price: 8200, badge: "限量", category: "japan" },
  { id: "jill-stuart-1", name: "Jill Stuart Beauty Blush", brand: "Jill Stuart", price: 2200, badge: "熱銷", category: "japan" },
  { id: "paul-joe-1", name: "Paul & Joe Lip Treatment Balm", brand: "Paul & Joe", price: 1800, category: "japan" },
];

export const bags: Product[] = [
  { id: "dior-saddle-1", name: "Dior Saddle Bag — Medium", brand: "Dior", price: 98000, badge: "熱銷", category: "bags" },
  { id: "celine-triomphe-1", name: "Celine Triomphe Chain Bag", brand: "Celine", price: 72000, badge: "新品", category: "bags" },
  { id: "miumiu-wander-1", name: "Miu Miu Wander Matelassé Bag", brand: "Miu Miu", price: 65000, badge: "限量", category: "bags" },
  { id: "dior-lady-1", name: "Dior Lady D-Joy Bag", brand: "Dior", price: 120000, category: "bags" },
  { id: "celine-ava-1", name: "Celine Ava Bag — Black", brand: "Celine", price: 58000, badge: "新品", category: "bags" },
  { id: "miumiu-cleo-1", name: "Miu Miu Cleo Shoulder Bag", brand: "Miu Miu", price: 55000, category: "bags" },
  { id: "issey-miyake-1", name: "Issey Miyake Bao Bao Tote — Ice", brand: "Issey Miyake", price: 22000, badge: "新品", category: "bags" },
  { id: "celine-cabas-1", name: "Celine Cabas Phantom Tote", brand: "Celine", price: 62000, badge: "熱銷", category: "bags" },
];

export const beauty: Product[] = [
  { id: "elegance-1", name: "エレガンス ラ プードル オートニュアンス リクスィーズ〈フェイスパウダー〉", brand: "Elegance", price: 3200, badge: "新品", category: "beauty", imageUrl: "https://cloudflare.lipscosme.com/product/189c6fa50d99d5bc8ec6c89c-1557548317.png" },
  { id: "lamer-1", name: "La Mer Crème de la Mer 60ml", brand: "La Mer", price: 8900, originalPrice: 9800, badge: "特價", category: "beauty" },
  { id: "cle-de-peau-1", name: "Clé de Peau The Serum 75ml", brand: "Clé de Peau", price: 14200, badge: "熱銷", category: "beauty" },
  { id: "sisley-1", name: "Sisley Black Rose Cream Mask", brand: "Sisley", price: 5600, category: "beauty" },
  { id: "shiseido-1", name: "Shiseido Vital Perfection Eye Cream 25ml", brand: "Shiseido", price: 4800, badge: "熱銷", category: "beauty" },
  { id: "cosme-decorte-1", name: "Cosme Decorté AQ Meliority Serum", brand: "Cosme Decorté", price: 18000, badge: "新品", category: "beauty" },
  { id: "lamer-essence-1", name: "La Mer The Treatment Lotion", brand: "La Mer", price: 6200, category: "beauty" },
  { id: "jill-stuart-1", name: "Jill Stuart Beauty Blush", brand: "Jill Stuart", price: 2200, badge: "熱銷", category: "beauty" },
  { id: "paul-joe-1", name: "Paul & Joe Lip Treatment Balm", brand: "Paul & Joe", price: 1800, category: "beauty" },
];

export const fashion: Product[] = [
  { id: "snidel-1", name: "SNIDEL Floral Midi Dress", brand: "SNIDEL", price: 8200, badge: "限量", category: "fashion" },
  { id: "miumiu-tweed-1", name: "Miu Miu Tweed Mini Skirt", brand: "Miu Miu", price: 32000, badge: "新品", category: "fashion" },
  { id: "celine-blazer-1", name: "Celine Double-Breasted Blazer", brand: "Celine", price: 48000, category: "fashion" },
  { id: "dior-silk-1", name: "Dior Silk Scarf — Toile de Jouy", brand: "Dior", price: 18500, badge: "熱銷", category: "fashion" },
];

export const allProducts: Product[] = [...bestSellers, ...japanEdit, ...bags, ...beauty, ...fashion];
