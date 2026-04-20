import React from "react";
import "./QNA.scss";
import { FiSearch } from "react-icons/fi";
import FilterMenuDropDown from "../../ui/filter-menu-dropdown/FilterMenuDropDown";
import { RxQuestionMarkCircled } from "react-icons/rx";
import { useState } from "react";

const QnA = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <section className="qna">
      <div className="qna_header">
        <div className="qna_header_titles">
          <h3 className="title">Q/A</h3>
          <p className="subtitle">
            Browse questions from other students or ask your own
          </p>
        </div>
        <button>Ask a Question</button>
      </div>
      <div className="qna_controls">
        <div className="qna_controls_left">
          <div className="qna_controls_left_searchbox">
            <input type="text" placeholder="Search questions" />
            <FiSearch className="search-icon" />
          </div>
          <div className="qna_controls_left_buttons">
            <button>Most answered</button>
            <button>My questions</button>
          </div>
        </div>
        <div className="qna_controls_right">
          <FilterMenuDropDown />
        </div>
      </div>
      <div className="qna_list">
        {[...Array(3)].map((question) => (
          <div className="qna_list_item">
            <div className="qna_list_item_icon-box">
              <RxQuestionMarkCircled className="icon" />
            </div>
            <div className="qna_list_item_content">
              <h4 className="question">
                How do I use the new features in the latest version?
              </h4>
              <span className="meta">
                Posted 2 days ago by <span>Liam Harper</span>
              </span>
              <p className="answer">
                1 answer · The first line of the answer or the most upvoted
                answer will be displayed here as a preview.
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="qna_footer">
        <button className="qna_footer_more">See more review</button>

        <form className="qna_footer_askform">
          <h3 className="qna_footer_askform_title">Ask a Question</h3>
          <div className="qna_footer_askform_questionlabels">
            <label htmlFor="title" className="question-title-lable">
              Question Title
              <input type="text" placeholder="Enter your question title" />
            </label>
            <label htmlFor="description" className="question-description-lable">
              Detailed Description (Optional)
              <textarea />
            </label>
          </div>
          <div className="qna_footer_askform_question-submit">
            <button type="submit"> Submit Question</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default QnA;
