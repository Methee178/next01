'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema, ProductFormInputs } from '@/schemas/product.schema';

export default function EditProduct({ params }: { params: { id: string } }) {
  const { id } = params;
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/products/${id}`);
        reset(res.data);
      } catch {
        alert('ไม่พบสินค้านี้');
        router.push('/product');
      }
    };
    fetchProduct();
  }, [id, reset, router]);

  const onSubmit: SubmitHandler<ProductFormInputs> = async (data) => {
    setServerError(null);
    try {
      await axios.patch(`http://localhost:3001/products/${id}`, data);
      router.push('/product');
    } catch (err: any) {
      const msg = err.response?.data?.message;
      setServerError(Array.isArray(msg) ? msg.join(', ') : msg || 'ไม่สามารถเชื่อมต่อกับ Server ได้');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>แก้ไขสินค้า (ID: {id})</h1>

      {serverError && (
        <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '10px' }}>
          Server Error: {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)}>
        <p>
          ชื่อ:
          <input type="text" {...register('name')} style={{ width: '100%', padding: '5px', marginTop: '5px' }} />
          {errors.name && <span style={{ color: 'red' }}> * {errors.name.message}</span>}
        </p>

        <p>
          ราคา:
          <input type="number" {...register('price')} style={{ width: '100%', padding: '5px', marginTop: '5px' }} />
          {errors.price && <span style={{ color: 'red' }}> * {errors.price.message}</span>}
        </p>

        <p>
          รายละเอียด:
          <textarea {...register('description')} style={{ width: '100%', padding: '5px', marginTop: '5px' }} />
        </p>

        <div style={{ marginTop: '15px' }}>
          <button type="submit" style={{ backgroundColor: '#3498db', color: '#fff', padding: '8px 15px', borderRadius: '5px', border: 'none' }}>อัปเดต</button>{' '}
          <Link href="/product">
            <button type="button" style={{ padding: '8px 15px', borderRadius: '5px', border: '1px solid #ccc', marginLeft: '10px' }}>ยกเลิก</button>
          </Link>
        </div>
      </form>
    </div>
  );
}
