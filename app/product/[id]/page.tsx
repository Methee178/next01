'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { Product } from '@/types/product';

export default function ProductDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/products/${id}`);
        setProduct(res.data);
      } catch {
        alert('ไม่พบสินค้านี้');
        router.push('/product');
      }
    };
    fetchProduct();
  }, [id, router]);

  if (!product) return <p>กำลังโหลด...</p>;

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>รายละเอียดสินค้า</h1>
      <p><strong>ID:</strong> {product.id}</p>
      <p><strong>ชื่อ:</strong> {product.name}</p>
      <p><strong>ราคา:</strong> {product.price}</p>
      <p><strong>รายละเอียด:</strong> {product.description || '-'}</p>
      <div style={{ textAlign: 'right', marginTop: '10px' }}>
        <Link href="/product">
          <button style={{ padding: '5px 15px', backgroundColor: '#7f8c8d', color: '#fff', border: 'none', borderRadius: '5px' }}>กลับ</button>
        </Link>
      </div>
    </div>
  );
}
