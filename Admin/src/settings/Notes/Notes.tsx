import React from "react";
import "./Notes.scss";
import mathprepLogo from "./mathprep.png";

const Notes: React.FC = () => {
  return (
    <div className="notes-container">
      <aside className="notes-sidebar">
        <div className="notes-sidebar-top">
          <h2 className="notes-logo">
            <span className="notes-logo-icon">
              <img src={mathprepLogo} alt="" />
            </span>{" "}
            MathPrep
          </h2>
        </div>

        <div className="notes-sidebar-menu">
          <ul className="notes-menu">
            <li>Reporting</li>
            <li>Personal Data</li>
            <li>Quiz History</li>
            <li>Payment History</li>
            <li className="notes-active">Activity</li>
          </ul>
        </div>

        <div className="notes-sidebar-bottom">
          <a href="#" className="notes-logout">
            <span className="notes-logout-icon">
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </span>
          </a>
        </div>
      </aside>

      <main className="notes-main">
        <div className="notes-header">
          <h1>Payment History</h1>
        </div>

        <div className="notes-tabs">
          <button className="notes-tab">Comments</button>
          <button className="notes-tab notes-active">Notes</button>
        </div>

        <div className="notes-notes-list">
          {/* Note Card 1 */}
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          {/* Note Card 2 */}
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          {/* Note Card 3 */}
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          {/* Note Card 4 */}
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>

          {/* Note Card 5 */}
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
          <div className="notes-note-card">
            <div className="notes-note-left">
              <span className="notes-note-time">0:11</span>
            </div>
            <div className="notes-note-content">
              <div className="notes-note-title">
                How do I use the new features in the latest version?
              </div>
              <div className="notes-note-preview">
                The first line of the answer or the most upvoted answer will be
                displayed here as a preview.
              </div>
            </div>
            <div className="notes-note-actions">
              <button className="notes-note-edit">
                <i className="fa-regular fa-pen-to-square"></i>
              </button>
              <button className="notes-note-delete">
                <i className="fa-regular fa-trash-can"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="notes-pagination">
          <button className="notes-prev" disabled>
            <i className="fa-solid fa-arrow-left"></i> Previous
          </button>
          <button className="notes-page notes-active">1</button>
          <button className="notes-page">2</button>
          <span>...</span>
          <button className="notes-page">9</button>
          <button className="notes-page">10</button>
          <button className="notes-next">Next <i className="fa-solid fa-arrow-right"></i></button>
        </div>
      </main>
    </div>
  );
};

export default Notes;

