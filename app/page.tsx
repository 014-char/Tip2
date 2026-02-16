"use client";
import React, { useState } from 'react';

export default function TipCalculator() {
  const [bill, setBill] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  const handleBillChange = (e: any) => {
    setBill(Number(e.target.value));
  };

  const handleTip = (percent: number) => {
    const tip = (bill * percent) / 100;
    setTipTotal(tip);
    setBillTotal(bill + tip);
  };

 
  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: 'white', 
    border: '1px solid #333', 
    borderRadius: '4px', 
    cursor: 'pointer', 
    fontSize: '16px'
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2 style={{ borderBottom: '2px solid #91B1F2', padding: '10px' }}>Tip Calculator</h2>

      {/* BillForm */}
      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', marginBottom: '8px' }}>Bill:</label>
        <input 
          type="text" 
          placeholder="0.00" 
          onChange={handleBillChange}
          style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      {/* HandleTip */}
      <div style={{ marginBottom: '25px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => handleTip(5)} 
          style={buttonStyle}
        >
          Tip 5%
        </button>
        
        <button 
          onClick={() => handleTip(0)} 
          style={buttonStyle}
        >
          No tip (0%)
        </button>
      </div>

      {/* ShowSummary */}
      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
        <p>Tip Total: <span style={{ float: 'right' }}><b>{tipTotal.toLocaleString()} bath</b></span></p>
        <p>Bill Total: <span style={{ float: 'right' }}><b>{billTotal.toLocaleString()} bath</b></span></p>
        <div style={{ clear: 'both' }}></div>
      </div>
    </div>
  );
}
