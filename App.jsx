import React, { useState } from "react";

export default function App() {
  const [productCost, setProductCost] = useState(0);
  const [packagingCost, setPackagingCost] = useState(0);
  const [shippingAmazon, setShippingAmazon] = useState(0);
  const [shippingFlipkart, setShippingFlipkart] = useState(0);
  const [commissionAmazon, setCommissionAmazon] = useState(10);
  const [commissionFlipkart, setCommissionFlipkart] = useState(10);
  const [ads, setAds] = useState(0);
  const [returns, setReturns] = useState(0);
  const [overhead, setOverhead] = useState(0);
  const [profitMargin, setProfitMargin] = useState(20);
  const [sellingPrice, setSellingPrice] = useState(0);

  const calcProfit = (sp, commission, shipping) => {
    const cost = parseFloat(productCost) + parseFloat(packagingCost) + parseFloat(overhead) + parseFloat(shipping);
    const commissionAmt = (commission / 100) * sp;
    const returnLoss = (returns / 100) * sp;
    const totalCost = cost + commissionAmt + parseFloat(ads) + returnLoss;
    return sp - totalCost;
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20, maxWidth: 600, margin: "auto" }}>
      <h2>E-commerce Pricing Calculator</h2>
      
      <label>Product Cost: </label>
      <input type="number" value={productCost} onChange={e => setProductCost(e.target.value)} /><br />

      <label>Packaging Cost: </label>
      <input type="number" value={packagingCost} onChange={e => setPackagingCost(e.target.value)} /><br />

      <label>Shipping (Amazon): </label>
      <input type="number" value={shippingAmazon} onChange={e => setShippingAmazon(e.target.value)} /><br />

      <label>Shipping (Flipkart): </label>
      <input type="number" value={shippingFlipkart} onChange={e => setShippingFlipkart(e.target.value)} /><br />

      <label>Amazon Commission %: </label>
      <input type="number" value={commissionAmazon} onChange={e => setCommissionAmazon(e.target.value)} /><br />

      <label>Flipkart Commission %: </label>
      <input type="number" value={commissionFlipkart} onChange={e => setCommissionFlipkart(e.target.value)} /><br />

      <label>Ad Budget (per unit): </label>
      <input type="number" value={ads} onChange={e => setAds(e.target.value)} /><br />

      <label>Return %: </label>
      <input type="number" value={returns} onChange={e => setReturns(e.target.value)} /><br />

      <label>Overhead Cost: </label>
      <input type="number" value={overhead} onChange={e => setOverhead(e.target.value)} /><br />

      <label>Target Profit Margin %: </label>
      <input type="number" value={profitMargin} onChange={e => setProfitMargin(e.target.value)} /><br />

      <label>Enter Selling Price to Test: </label>
      <input type="number" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)} /><br /><br />

      <h3>Results:</h3>
      <p><b>Amazon Profit:</b> ₹{calcProfit(sellingPrice, commissionAmazon, shippingAmazon).toFixed(2)}</p>
      <p><b>Flipkart Profit:</b> ₹{calcProfit(sellingPrice, commissionFlipkart, shippingFlipkart).toFixed(2)}</p>
    </div>
  );
}
