import React from 'react';
import './Dashboard.scss';
import mathprepLogo from './mathprep.png';
import medalIcon from './medal.png';

const quizData = [
  {
    subject: 'Mathematics | Algebra',
    title: 'Linear Functions',
    description:
      'Delve into linear functions and their applications. Understand input-output relationships, interpret graphs, and discover how to model real-world scenarios.',
    stats: {
      played: '0/0',
      time: '2s',
      level: 'NOVICE',
    },
  },
  {
    subject: 'Mathematics | Algebra',
    title: 'Linear Functions',
    description:
      'Delve into linear functions and their applications. Understand input-output relationships, interpret graphs, and discover how to model real-world scenarios.',
    stats: {
      played: '0/0',
      time: '2s',
      level: 'NOVICE',
    },
  },
  {
    subject: 'Mathematics | Algebra',
    title: 'Linear Functions',
    description:
      'Delve into linear functions and their applications. Understand input-output relationships, interpret graphs, and discover how to model real-world scenarios.',
    stats: {
      played: '0/0',
      time: '2s',
      level: 'NOVICE',
    },
  },
];

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-layout">
      <div className="dashboard-sidebar">
        <h2 className="dashboard-logo">
          <img src={mathprepLogo} alt="MathPrep Logo" /> MathPrep
        </h2>
        <a href="#" className="dashboard-logout">
          <i className="fa-solid fa-right-from-bracket"></i> Logout
        </a>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-top-bar">
          <h1>Quiz</h1>
          <button className="dashboard-create-new">
            <i className="fa-solid fa-plus"></i> Create quiz
          </button>
        </div>

        <div className="dashboard-quiz-options">
          <span className="dashboard-tab dashboard-tab--active">
            <b>Quiz from course</b>
          </span>
          <span className="dashboard-tab">
            <b>General quiz</b>
          </span>
        </div>

        <div className="dashboard-quiz-list">
          {quizData.map((quiz, index) => (
            <div className="dashboard-quiz-card" key={index}>
              <div className="dashboard-card-header">
                {quiz.subject}
                <div className="dashboard-menu-dots">
                  <i className="fa-solid fa-ellipsis-vertical"></i>
                </div>
              </div>
              <h2>{quiz.title}</h2>
              <p>
                {quiz.description.split('. ').map((line, i) => (
                  <React.Fragment key={i}>
                    {line.trim()}
                    {line.endsWith('.') ? '' : '.'}
                    <br />
                  </React.Fragment>
                ))}
              </p>

              <div className="dashboard-card-footer">
                <div className="dashboard-info-block">
                  <img src={medalIcon} alt="Medal" />
                  <div className="dashboard-info-text">
                    <div className="dashboard-info-main">
                      {quiz.stats.played}
                    </div>
                    <div className="dashboard-info-label">Won/Played</div>
                  </div>
                </div>
                <div className="dashboard-info-block">
                  <img src={medalIcon} alt="Medal" />
                  <div className="dashboard-info-text">
                    <div className="dashboard-info-main">{quiz.stats.time}</div>
                    <div className="dashboard-info-label">Time Trained</div>
                  </div>
                </div>
                <div className="dashboard-info-block">
                  <img src={medalIcon} alt="Medal" />
                  <div className="dashboard-info-text">
                    <div className="dashboard-info-main">
                      {quiz.stats.level}
                    </div>
                    <div className="dashboard-info-label">Mastery Level</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-bottom-bar">
          <div className="dashboard-pagination">
            <span className="dashboard-pagination__disabled">
              <i className="fa-solid fa-arrow-left"></i> Previous
            </span>
            <span className="dashboard-pagination__active">1</span>
            <span>2</span>
            <span>...</span>
            <span>9</span>
            <span>10</span>
            <span>
              Next <i className="fa-solid fa-arrow-right"></i>
            </span>
          </div>
          <button className="dashboard-create-btn">Create Quiz</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
