import React, { useState } from 'react';
import './Add7.scss';

const Add7: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(true);

  // Modalı kapat
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  // Onayla ve yükle
  const handleConfirm = () => {
    // Yükleme işlemi yapılabilir
    console.log('Confirmed and uploaded');
    setIsModalVisible(false);
  };

  if (!isModalVisible) return null; // Modal kapalıysa hiçbir şey render edilmesin

  return (
    <div className="add7-modal-page">
      <div className="add7-modal">
        <h1>Confirm and Upload</h1>
        <p className="add7-description">
          Are you sure you want to permanently delete this SAT Math question?<br />
          This action cannot be undone.
        </p>

        <div className="add7-summary">
          <h2>Summary</h2>
          <div className="add7-row">
            <div className="add7-column">
              <div className="add7-field">
                <div className="add7-value">SAT Math Quiz 1</div>
                <label>Title</label>
              </div>
              <div className="add7-field">
                <div className="add7-value">Algebra, Geometry</div>
                <label>Topics</label>
              </div>
            </div>

            <div className="add7-column">
              <div className="add7-field">
                <div className="add7-value">Advanced</div>
                <label>Level</label>
              </div>
              <div className="add7-field">
                <div className="add7-value">1</div>
                <label>Order</label>
              </div>
            </div>
          </div>
        </div>

        <div className="add7-buttons">
          <button className="add7-cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button className="add7-confirm-btn" onClick={handleConfirm}>
            Confirm and Upload
          </button>
        </div>
      </div>
    </div>
  );
};

export default Add7;
