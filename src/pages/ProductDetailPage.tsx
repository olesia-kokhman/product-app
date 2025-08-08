import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../hooks/hooks';
import { Product } from '../types/models';
import AddProductModal from '../components/AddProductModal';
import { updateProduct } from '../slice';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const product = useAppSelector(state =>
    state.products.list.find(p => p.id === Number(id))
  );

  const [showEdit, setShowEdit] = useState(false);

  if (!product) return <div>Product not found</div>;

  const handleUpdate = (updated: Product) => {
    dispatch(updateProduct(updated));
    setShowEdit(false);
  };

  return (
    <div>
      <h2>{product.name}</h2>
      <p>Count: {product.count}</p>
      <p>Weight: {product.weight}</p>
      <p>Size: {product.size.width}x{product.size.height}</p>
      <img src={product.imageUrl} alt={product.name} width={100} />
      <div>
        <button onClick={() => setShowEdit(true)}>Edit</button>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
      {showEdit && (
        <AddProductModal
          initialData={product}
          onConfirm={handleUpdate}
          onCancel={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;
