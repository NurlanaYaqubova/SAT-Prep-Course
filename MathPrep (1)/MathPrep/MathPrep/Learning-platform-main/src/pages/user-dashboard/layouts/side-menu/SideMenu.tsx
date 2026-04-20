import styles from "./side-meni.module.scss";
import logo from "../../../../assets/home-page-imgs/Page-Logo-Dark.png";
import { MdOutlineLogout } from "react-icons/md";
import { Link } from "react-router";
import { PiVideoFill } from "react-icons/pi";
import { IoSearchSharp } from "react-icons/io5";
import { RiGalleryView2 } from "react-icons/ri";
import { GrCopy } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import { useTestSubmit } from "../../../../context/TestSubmitContext";
type SideMenuProps = {
  setActiveTab: (value: "explore" | "my-courses" | "quiz") => void;
  activeTab: "explore" | "my-courses" | "quiz";
};

const SideMenu = ({ setActiveTab, activeTab }: SideMenuProps) => {
  const navigate = useNavigate();
  const { setIsSubmitted } = useTestSubmit();
  return (
    <aside className={styles["my-courses_side-menu"]}>
      <div className={styles["my-courses_side-menu_head"]}>
        <Link to="/">
          <h1>
            <img src={logo} alt="logo" />
            MathPrep
          </h1>
        </Link>
      </div>
      <div className={styles["my-courses_side-menu_body"]}>
        <span>
          <RiGalleryView2 className={styles.icon} />
          Overview
        </span>

        <span
          className={activeTab === "explore" ? styles.active : ""}
          onClick={() => {
            setActiveTab("explore");
            setIsSubmitted(false);
          }}
        >
          <IoSearchSharp className={styles.icon} />
          Explore Courses
        </span>

        <span
          className={activeTab === "my-courses" ? styles.active : ""}
          onClick={() => setActiveTab("my-courses")}
        >
          <PiVideoFill className={styles.icon} />
          My Courses
        </span>
        <span
          className={activeTab === "quiz" ? styles.active : ""}
          onClick={() => {
            setActiveTab("quiz");
            
          }}
        >
          <GrCopy className={styles.icon} />
          Quiz
        </span>
      </div>
      <div className={styles["my-courses_side-menu_bottom"]}>
        <p>
          <MdOutlineLogout /> Logout
        </p>
      </div>
    </aside>
  );
};

export default SideMenu;
