import React from "react";
import "./notes_tab.scss";
import LectureAccordion from "./ui/LectureAccordion";
import RecentDropDown from "./ui/RecentDropDown";
import { GoPencil } from "react-icons/go";
import { RiDeleteBin6Line } from "react-icons/ri";
const NotesTab = () => {
  return (
    <div className="notes">
      <form className="notes_form">
        <div className="notes_form_header">
          <span>13:34</span>
          <label className="notes_form_header_label" htmlFor="note">
            Detailed Description (note)
            <textarea id="note" className="notes_form_header_label_textarea" />
            <div className="notes_form_header_label_actions">
              <button className="btn-cancel">Cancel</button>
              <button className="btn-save">Save Note</button>
            </div>
          </label>
        </div>
      </form>
      <div className="notes_filters">
        <LectureAccordion />
        <RecentDropDown />
      </div>
      <div className="notes_list">
        <div className="notes_list_item">
          <span>3:34</span>
          <div className="note-content">
            <h4>
              How do i use the new features in the latest version
              <span className="icons">
                <GoPencil />
                <RiDeleteBin6Line />
              </span>
            </h4>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe,
              esse!
            </p>
          </div>
        </div>
       
      </div>
      <button className="btn-more">See more notes</button>
    </div>
  );
};

export default NotesTab;
