import React from 'react'
import { useState } from "react";
import { FaCalculator } from "react-icons/fa";

function Content() {

    const [amount, setAmount] = useState("");
    const [discount, setDiscount] = useState("");
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        if (!amount || !discount) {
            alert("Please enter both Amount and Discount!");
            return;
        }

        const amt = parseFloat(amount);
        const disc = parseFloat(discount);
        const discountAmount = (amt * disc) / 100;
        const newPrice = amt - discountAmount;

        setResult({
            actual: amt.toFixed(2),
            discountAmt: discountAmount.toFixed(2),
            newPrice: newPrice.toFixed(2),
        });
    };

    const handleReset = () => {
        setAmount("");
        setDiscount("");
        setResult(null);
    };

    return (

        <div className="container mt-5">
            <div className="card shadow-lg p-4" style={{ maxWidth: "450px", margin: "auto" }}>
                <h3 style={{backgroundColor:'white'}} className="text-center mb-4"><FaCalculator style={{ background: "none", color: "black", marginRight: "8px" }} />Discount Calculator</h3>

                <div className="mb-3" style={{backgroundColor:'white'}}>
                    <label style={{backgroundColor:'white'}} className="form-label">Amount (₹)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                    />
                </div>

                <div className="mb-3" style={{backgroundColor:'white'}}>
                    <label style={{backgroundColor:'white'}} className="form-label">Discount (%)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        placeholder="Enter discount"
                    />
                </div>

                <div style={{backgroundColor:'white'}} className="d-flex justify-content-between">
                    <button  className="btn btn-success w-50 me-2" onClick={handleCalculate}>
                        Calculate
                    </button>
                    <button className="btn btn-warning w-50" onClick={handleReset}>
                        Reset
                    </button>
                </div>

                {result && (
                    <div className="mt-4 border rounded p-3 bg-light">
                        <h5 style={{backgroundColor:'white'}} className="text-center mb-3">Amount Paid</h5>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>Actual Price:</strong> ₹{result.actual}</h6>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>Discount Amount:</strong> ₹{result.discountAmt}</h6>
                        <h6 style={{backgroundColor:'white'}}><strong style={{backgroundColor:'white'}}>New Price:</strong> ₹{result.newPrice}</h6>
                    </div>
                )}
            </div>
        </div>
    );
}



export default Content
