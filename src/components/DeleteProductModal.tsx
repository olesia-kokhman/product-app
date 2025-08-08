import React from 'react';
import './modal.css';

type Props = {
  productName: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const DeleteProductModal: React.FC<Props> = ({ productName, onConfirm, onCancel }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Are you sure you want to delete "{productName}"?</h3>
        <div className="modal-buttons">
          <button onClick={onCancel}>Cancel</button>
          <button onClick={onConfirm}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteProductModal;
