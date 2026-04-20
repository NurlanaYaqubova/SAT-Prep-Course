import React, { useState } from "react";
import "./review.scss";
import { FiSearch } from "react-icons/fi";

import StarRating from "../../../../components/ui/star-rating/StarRating";
import FilterMenuDropDown from "../../ui/filter-menu-dropdown/FilterMenuDropDown";

const Review = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  return (
    <section className="review">
      <div className="review_top">
        <div className="review_top_searchbar">
          <input type="text" placeholder="Search Review" />
          <FiSearch className="search-icon" />
        </div>

        <FilterMenuDropDown/>
      </div>
      <div className="review_list">
        {[1, 2, 3, 4].map((item) => (
          <div className="review_list_item">
            <div className="item-left">
              <h3 className="title">Name Surname</h3>
              <StarRating rating={item} />
              <p className="text">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit,
                autem?
              </p>
            </div>
            <div className="item-right">
              <span>20 Feb 2022</span>
            </div>
          </div>
        ))}
      </div>
      <button className="review_more">See more review</button>
    </section>
  );
};

export default Review;
