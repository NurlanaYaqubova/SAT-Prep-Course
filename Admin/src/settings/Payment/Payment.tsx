import React from "react";
import "./Payment.scss";
import receiptLogo from "./receipt.png";
import mathprepLogo from "./mathprep.png";

const Payment: React.FC = () => {
  return (
    <div className="payment-container">
      <aside className="payment-sidebar">
        <div className="payment-sidebar-top">
          <h2 className="payment-logo">
            <span className="payment-logo-icon">
              <img src={mathprepLogo} alt="" />
            </span>{" "}
            MathPrep
          </h2>
        </div>

        <div className="payment-sidebar-menu">
          <ul className="payment-menu">
            <li>Reporting</li>
            <li>Personal Data</li>
            <li>Quiz History</li>
            <li>Payment History</li>
            <li className="payment-active">Activity</li>
          </ul>
        </div>

        <div className="payment-sidebar-bottom">
          <a href="#" className="payment-logout">
            <span className="payment-logout-icon">
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </span>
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
                    <input type="date" id="from" name="from" placeholder="dd-mm-yyyy" />
                  </div>
                </div>
              </div>

              <div className="payment-filter-item">
                <div className="payment-filter-item-inline">
                  <label htmlFor="to">To</label>
                  <div className="payment-input-with-icon">
                    <i className="fa-solid fa-calendar"></i>
                    <input type="date" id="to" name="to" placeholder="dd-mm-yyyy" />
                  </div>
                </div>
              </div>
            </div>

            <div className="payment-filters-right">
              <button className="payment-btn payment-export-btn">
                <p>Apply</p>
              </button>
            </div>
          </div>
        </div>

        <div className="payment-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>№</th>
                <th>Date & Time</th>
                <th>Transaction ID</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 15 }).map((_, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>03 Mart 2025</td>
                  <td>149125580055800</td>
                  <td
                    className={`payment-amount ${
                      index % 3 === 0 ? "payment-green" : index % 3 === 1 ? "payment-orange" : "payment-red"
                    }`}
                  >
                    <i className="fa-solid fa-manat-sign"></i>{" "}
                    {index % 2 === 0 ? 800 : 700}
                  </td>
                  <td>{index % 2 === 0 ? "UPI" : "IMPS"}</td>
                  <td
                    className={`payment-status ${
                      index % 3 === 0
                        ? "payment-success"
                        : index % 3 === 1
                        ? "payment-incomplete"
                        : "payment-due"
                    }`}
                  >
                    {index % 3 === 0
                      ? "Success"
                      : index % 3 === 1
                      ? "Incomplete"
                      : "Due"}
                  </td>
                  <td>
                    <button className="payment-receipt-btn">
                      <img src={receiptLogo} alt="Receipt" /> Receipt download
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

export default Payment;
