import React, { useState } from "react";
import styles from "./my_course_detail.module.scss";
import MyCourseDetailSidebar from "./layouts/my-course-detail-sidebar/MyCourseDetailSidebar";
import MyCourseDetailHeader from "./layouts/my-course-detail-header/MyCourseDetailHeader";
import MyCourseDetailPlayer from "./layouts/my-course-detail-player/MyCourseDetailPlayer";
import MyCourseDetailTabs from "./layouts/my-course-detail-tabs/MyCourseDetailTabs";
import { useParams } from "react-router";
import Reading from "./sections/reading-tap/Reading";
import QnA from "./sections/Q-A-tab/QnA";

import Review from "./sections/review-tab/Review";
import NotesTab from "./sections/notes-tab/NotesTab";

const MyCourseDetail = () => {
  const { id } = useParams<string>();

  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <div className={styles.detail}>
      <MyCourseDetailSidebar />
      <div className={styles.detail_container}>
        <MyCourseDetailHeader />
        <MyCourseDetailPlayer />
        <div className={styles.tabs}>
          <MyCourseDetailTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
          {activeTab === 0 && <Reading />}
          {activeTab === 1 && <QnA />}
          {activeTab === 2 && <NotesTab />}
          {activeTab === 3 && <Review />}
        </div>
      </div>
    </div>
  );
};

export default MyCourseDetail;
