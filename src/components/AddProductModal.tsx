import React, { useState } from 'react';
import { Product } from '../types/models';
import './modal.css';

type Props = {
  onConfirm: (productData: Product) => void;
  onCancel: () => void;
  initialData?: Product;
};

const AddProductModal: React.FC<Props> = ({ onConfirm, onCancel, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [count, setCount] = useState(initialData?.count.toString() || '');
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '');
  const [weight, setWeight] = useState(initialData?.weight || '');
  const [width, setWidth] = useState(initialData?.size.width.toString() || '');
  const [height, setHeight] = useState(initialData?.size.height.toString() || '');

  const isValid = name && count && imageUrl && weight && width && height;

  const handleSubmit = () => {
    if (!isValid) return;
    const product: Product = {
      id: initialData?.id || Date.now(),
      name,
      imageUrl,
      count: Number(count),
      weight,
      size: {
        width: Number(width),
        height: Number(height),
      },
      comments: initialData?.comments || [],
    };
    onConfirm(product);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{initialData ? 'Edit Product' : 'Add Product'}</h2>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Count" type="number" value={count} onChange={e => setCount(e.target.value)} />
        <input placeholder="Image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
        <input placeholder="Weight" value={weight} onChange={e => setWeight(e.target.value)} />
        <input placeholder="Width" type="number" value={width} onChange={e => setWidth(e.target.value)} />
        <input placeholder="Height" type="number" value={height} onChange={e => setHeight(e.target.value)} />

        <div className="modal-buttons">
          <button onClick={onCancel}>Cancel</button>
          <button onClick={handleSubmit} disabled={!isValid}>Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;
