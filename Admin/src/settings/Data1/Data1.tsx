import React from "react";
import "./Data1.scss";
import mathprepLogo from "./mathprep.png"; 
import femaleLogo from "./female.png"; 
import copyLogo from "./Copy.png"; 
import creditcardLogo from "./CreditCard.png"; 
import visaLogo from "./Visa.png"; 

const Data1: React.FC = () => {
  return (
    <div className="container">
      {/* Sidebar */}
      <aside className="data1-sidebar">
  <div className="data1-sidebar-top">
    <h2 className="data1-logo">
      <span className="data1-logo-icon">
        <img src={mathprepLogo} alt="MathPrep Logo" />
      </span>
      <p>MathPrep</p>
    </h2>
  </div>

  <nav className="data1-sidebar-menu">
    <ul className="data1-menu">
      <li>Reporting</li>
      <li className="data1-menu-active">Personal Data</li>
      <li>Quiz History</li>
      <li>Payment History</li>
      <li>Activity</li>
    </ul>
  </nav>

  <div className="data1-sidebar-bottom">
    <a href="#" className="data1-logout">
      <i className="fa-solid fa-right-from-bracket"></i>
      <span>Logout</span>
    </a>
  </div>
</aside>

      {/* Main Content */}
      <main className="main">
        <div className="header">
          <h1>Basic details</h1>
          <button className="public-view">
            <i className="fa-regular fa-eye"></i> See Public View
          </button>
        </div>
        <p className="subtext">
          Fill your personal information. Some of these information will appear on your public profile.
        </p>

        {/* Personal Info Section */}
        <section className="personal-info-section">
          <div className="personal-info-box">
            <div className="avatar-box">
              <img src={femaleLogo} alt="Avatar" className="avatar-img" />
              <button className="edit-btn">
                <span className="edit-icon">
                  <i className="fa-solid fa-pencil"></i>
                </span>
              </button>
            </div>
            <div className="info-text">
              <h3>
                Personal info<span className="required">*</span>
              </h3>
              <p>Update your photo and personal details.</p>
            </div>
          </div>

          <div className="personal-info-right">
            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" defaultValue="Samara Macias" />
            </div>
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Email" />
            </div>
            <div className="input-group full-width">
              <label htmlFor="parent-email">Parent Email</label>
              <input type="email" id="parent-email" placeholder="Email" />
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="cards-section">
          <div className="cards-left">
            <h3>
              Cards info<span className="required">*</span>
            </h3>
            <p>Update your photo and personal details.</p>

            <div className="credit-card">
              <div className="card-top">
                <img src={visaLogo} className="card-logo" alt="Visa Logo" />
                <div className="card-menu">⋯</div>
              </div>
              <div className="card-number">
                **** **** **** <span className="card-last">4855</span>
                <span className="copy-icon">
                  <img src={copyLogo} alt="Copy Icon" />
                </span>
              </div>
              <div className="card-bottom">
                <span className="card-label">CARD NAME</span>
                <span className="card-holder">Vako Shvili</span>
              </div>
            </div>

            <div className="add-card">
              <button className="add-card-btn">
                <p>
                  <i className="fa-solid fa-plus"></i> Add new card
                </p>
              </button>
            </div>
          </div>

          <div className="cards-right">
            <div className="form-header">
              <h4>New Payment Card</h4>
              <button className="close-btn">
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form className="card-form">
              <div className="input-group">
                <label>Name</label>
                <input type="text" placeholder="Name on card" />
              </div>

              <div className="input-group">
                <label>Card Number</label>
                <div className="input-with-icon">
                  <img src={creditcardLogo} alt="Card Icon" className="input-icon" />
                  <input type="text" placeholder="|  Label" />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn cancel">
                  Cancel
                </button>
                <button type="submit" className="btn save">
                  Save
                </button>
              </div>

              <div className="form-actions1">
                <button type="button" className="btn cancel">
                  Cancel
                </button>
                <button type="submit" className="btn save">
                  Save
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Data1;
