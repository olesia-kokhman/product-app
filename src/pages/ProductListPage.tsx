import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/hooks';
import {
  fetchProducts,
  addProduct,
  deleteProduct,
} from '../slice';
import AddProductModal from '../components/AddProductModal';
import DeleteProductModal from '../components/DeleteProductModal';
import { Link } from 'react-router-dom';
import { Product } from '../types/models';

const ProductListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(state => state.products.list);
  const [showForm, setShowForm] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [toDelete, setToDelete] = useState<Product | null>(null);
  const [sortMode, setSortMode] = useState<'alpha' | 'count'>('alpha');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = (p: Product) => {
    dispatch(addProduct(p));
    setShowForm(false);
  };

  const handleDelete = () => {
    if (toDelete) {
      dispatch(deleteProduct(toDelete.id));
      setToDelete(null);
      setShowDelete(false);
    }
  };

  const sorted = [...products].sort((a, b) => {
    if (sortMode === 'alpha') return a.name.localeCompare(b.name);
    return a.count - b.count;
  });

  return (
    <div>
      <h1>Product List</h1>
      <button onClick={() => setShowForm(true)}>Add Product</button>
      <select value={sortMode} onChange={e => setSortMode(e.target.value as any)}>
        <option value="alpha">Alphabetical</option>
        <option value="count">By Count</option>
      </select>
      <ul>
        {sorted.map(p => (
          <li key={p.id}>
            <Link to={`/product/${p.id}`}>{p.name}</Link>
            <button onClick={() => {
              setToDelete(p);
              setShowDelete(true);
            }}>Delete</button>
          </li>
        ))}
      </ul>
      {showForm && (
        <AddProductModal onConfirm={handleAdd} onCancel={() => setShowForm(false)} />
      )}
      {showDelete && toDelete && (
        <DeleteProductModal
          productName={toDelete.name}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </div>
  );
};

export default ProductListPage;
