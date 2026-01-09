'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { ProductFormInputs } from '@/schemas/product.schema';

export default function ProductDetail({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [product, setProduct] = useState<ProductFormInputs | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        setError('ไม่พบสินค้านี้');
      }
    };
    fetchProduct();
  }, [id]);

  if (error) {
    return (
      <div>
        <p style={{ color: 'red' }}>{error}</p>
        <Link href="/product">กลับไปหน้ารายการ</Link>
      </div>
    );
  }

  if (!product) return <p>กำลังโหลด...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '10px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>รายละเอียดสินค้า (ID: {id})</h1>
      <p><strong>ชื่อ:</strong> {product.name}</p>
      <p><strong>ราคา:</strong> {product.price}</p>
      <p><strong>รายละเอียด:</strong> {product.description || '-'}</p>
      <Link href="/product">
        <button style={{ padding: '5px 15px', marginTop: '10px' }}>กลับไปหน้ารายการ</button>
      </Link>
    </div>
  );
}
