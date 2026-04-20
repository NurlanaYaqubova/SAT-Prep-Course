import React from "react";
import "./Paymenthistory.scss"; // SCSS istifadə edirsinizsə, .scss olaraq dəyişin
import mathprepLogo from "./mathprep.png";
import receiptLogo from "./receipt.png";

const Paymenthistory: React.FC = () => {
  return (
    <div className="payment-container">
      <aside className="payment-sidebar">
        <div className="payment-sidebar-logo">
          <div className="payment-logo">
            <img src={mathprepLogo} alt="MathPrep Logo icon" />
            MathPrep
          </div>
        </div>
        <div className="payment-sidebar-content">
          <p className="payment-section-title">Student details</p>
          <p className="payment-student-name">
            <b>Əli Məmmədov Tofiq</b>
          </p>
          <nav className="payment-sidebar-nav">
            <a href="#">Quiz history</a>
            <a href="#">All courses</a>
            <a href="#" className="active">
              Payment History
            </a>
            <a href="#">Discussions</a>
          </nav>
        </div>
        <div className="payment-sidebar-logout">
          <a href="#" className="logout">
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </a>
        </div>
      </aside>

      <main className="payment-main">
        <div className="payment-header">
          <h1>Payment History</h1>
          <div className="payment-filters-container">
            <div className="payment-filters-left">
              <div className="payment-filter-item">
                <div className="payment-filter-item-inline">
                  <label htmlFor="from">From</label>
                  <div className="payment-input-with-icon">
                    <i className="fa-solid fa-calendar"></i>
                    <input
                      type="date"
                      id="from"
                      name="from"
                      placeholder="dd-mm-yyyy"
                    />
                  </div>
                </div>
              </div>
              <div className="payment-filter-item">
                <div className="payment-filter-item-inline">
                  <label htmlFor="to">To</label>
                  <div className="payment-input-with-icon">
                    <i className="fa-solid fa-calendar"></i>
                    <input
                      type="date"
                      id="to"
                      name="to"
                      placeholder="dd-mm-yyyy"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="payment-filters-right">
              <button type="button" className="btn request-btn">Request Payment</button>
              <button type="button" className="btn export-btn">
                <i className="fa-solid fa-arrow-up-from-bracket"></i> Export Data
              </button>
            </div>
          </div>
        </div>

        <div className="payment-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>№</th>
                <th>Date &amp; Time</th>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055800",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055801",
                  amount: 700,
                  paymentMethod: "IMPS",
                  status: "incomplete",
                  amountClass: "orange",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055803",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "due",
                  amountClass: "red",
                },
                  {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "IMPS",
                  status: "success",
                  amountClass: "green",
                },
                 {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055801",
                  amount: 700,
                  paymentMethod: "UPI",
                  status: "incomplete",
                  amountClass: "orange",
                },
                   {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055803",
                  amount: 800,
                  paymentMethod: "IMPS",
                  status: "due",
                  amountClass: "red",
                },
                 {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },
                  {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055801",
                  amount: 700,
                  paymentMethod: "UPI",
                  status: "incomplete",
                  amountClass: "orange",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "IMPS",
                  status: "success",
                  amountClass: "green",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055803",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "due",
                  amountClass: "red",
                },
                {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },
                 {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055801",
                  amount: 700,
                  paymentMethod: "IMPS",
                  status: "incomplete",
                  amountClass: "orange",
                },
                   {
                  id: 1,
                  date: "03 Mart 2025",
                  transactionId: "149125580055802",
                  amount: 800,
                  paymentMethod: "UPI",
                  status: "success",
                  amountClass: "green",
                },

                // Add more items here as needed
              ].map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.date}</td>
                  <td>{payment.transactionId}</td>
                  <td className={`amount ${payment.amountClass}`}>
                    <i className="fa-solid fa-manat-sign"></i> {payment.amount}
                  </td>
                  <td>{payment.paymentMethod}</td>
                  <td className={`status ${payment.status}`}>
                    {payment.status.charAt(0).toUpperCase() +
                      payment.status.slice(1)}
                  </td>
                  <td>
                    <button type="button" className="receipt-btn">
                      <img src={receiptLogo} alt="Receipt icon" /> Receipt download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="payment-pagination">
          <a href="#">
            <i className="fa-solid fa-arrow-left"></i> Previous
          </a>
          <a className="payment-active" href="#">
            1
          </a>
          <a href="#">2</a>
          <span>...</span>
          <a href="#">9</a>
          <a href="#">10</a>
          <a href="#">
            Next <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </main>
    </div>
  );
};

export default Paymenthistory;
