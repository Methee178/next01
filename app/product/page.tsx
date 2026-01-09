'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product } from '@/types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const API_URL = 'http://localhost:3001/products';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(data);
    } catch {
      setError('ไม่สามารถโหลดข้อมูลสินค้าได้');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (res.ok) fetchProducts();
      else alert('ลบไม่สำเร็จ');
    } catch {
      alert('เกิดข้อผิดพลาด');
    }
  };

  if (loading) return <p style={{ textAlign: 'center' }}>กำลังโหลดข้อมูล...</p>;
  if (error) return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px', color: '#fcfeffff' }}>
        รายการสินค้า
      </h1>

      <div style={{ textAlign: 'right', marginBottom: '10px' }}>
        <Link href="/product/create">
          <button style={{
            backgroundColor: '#3498db',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '5px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            + เพิ่มสินค้าใหม่
          </button>
        </Link>
      </div>

      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
      }}>
        <thead style={{ backgroundColor: '#2980b9', color: '#fff' }}>
          <tr>
            <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>ชื่อสินค้า</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>ราคา</th>
            <th style={{ padding: '12px', textAlign: 'left' }}>รายละเอียด</th>
            <th style={{ padding: '12px', textAlign: 'center' }}>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={p.id} style={{
              backgroundColor: i % 2 === 0 ? '#ecf0f1' : '#fff'
            }}>
              <td style={{ padding: '10px', color: '#2c3e50' }}>{p.id}</td> 
              <td style={{ padding: '10px', color: '#2c3e50' }}>{p.name}</td>
              <td style={{ padding: '10px', color: '#2c3e50' }}>{p.price}</td>
              <td style={{ padding: '10px', color: '#2c3e50' }}>{p.description}</td>
              
              <td style={{ padding: '10px', textAlign: 'center' }}>
                <Link href={`/product/${p.id}`} style={{ marginRight: '10px', color: '#2980b9' }}>รายละเอียด</Link>
                <Link href={`/product/${p.id}/edit`} style={{ marginRight: '10px', color: '#27ae60' }}>แก้ไข</Link>
                <button
                  onClick={() => handleDelete(p.id)}
                  style={{
                    color: '#e74c3c',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                  }}
                >
                  ลบ
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
