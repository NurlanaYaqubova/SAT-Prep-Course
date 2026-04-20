import React from "react";
import styles from "./mentors.module.scss";
import { Button } from "@mui/material";
import { mentorsImages } from "../../../../assets/home-page-imgs/whyChooseImgs";
import { IoMdPlayCircle } from "react-icons/io";

const mentors = [
  {
    name: "Mr. Sandi Tofang",
    role: "Mentoring  •  Artist class",
    image: mentorsImages[0],
    pi: `Lorem ipsum dolor sit amet consectetur. 
    Scelerisque quisque duis sed lobortis suscipit consequat nunc.
     Duis ultricies sit aliquet posuere id sit velit consectetur.
      Diam a lobortis risus interdum quis accumsan vitae turpis ut.
       Metus commodo nunc arcu lectus enim. Purus egestas lorem in elit purus.
        Elit sit egestas turpis pretium sit volutpat adipiscing vulputate.
     Commodo dictumst eu id a integer.
     Viverra nulla urna eros dignissim rhoncus bibendum a odio sit. Pulvinar integer proin `,
  },
];

const Mentors = () => {
  return (
    <section className={styles.mentors}>
      <div className={styles.mentors_container}>
        <div className={styles.mentors_container_head}>
          <h4 className={styles.title}>Teachers available 24/7</h4>
          <p className={styles.text}>
            Mentors around the world teach millions of participants on Edumena.
            We provide the tools and skills.
          </p>
        </div>
        <div className={styles.mentors_container_cards}>
          {mentors.map((mentor, idx) => (
            <div className={styles.mentors_container_cards_card} key={idx}>
              <div className={styles["card-image"]}>
                <img src={mentor.image} alt="mentor-Image" />
                <IoMdPlayCircle className={styles.play} />
              </div>
              <div className={styles["card-content"]}>
                <div className={styles["card-content_info"]}>
                  <h4 className={styles.title}>{mentor.name}</h4>
                  <div className={styles.stats}>
                    <span>
                      <img src={mentorsImages[9]} alt="rating star icon" />
                      4.8 Instructor Rating
                    </span>

                    <span className={styles.dot} />
                    <span>
                      <img src={mentorsImages[8]} alt="reviews icon" />
                      35,034 Reviews
                    </span>
                    <span className={styles.dot} />
                    <span>
                      <img src={mentorsImages[10]} alt="users icon" />
                      1,000,000+ Students
                    </span>
                    <span className={styles.dot} />
                    <span>
                      <img src={mentorsImages[7]} alt="" />
                      27 Courses
                    </span>
                  </div>
                  <p className={styles.text}>{mentor.pi}</p>
                </div>
                <Button
                  variant="contained"
                  sx={{
                    height: "3.25rem",
                    padding: "0.75rem 1.5rem",
                    backgroundColor: "#F72585",
                    borderRadius: "0.5rem",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "1rem",
                    lineHeight: "1.5rem",
                    mt: "1rem",
                    fontFamily: "Montserrat",
                    "&:hover": {
                      boxShadow: "0px 2px 6px rgba(247, 37, 133, 0.25)",
                    },
                  }}
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
        <img
          src={mentorsImages[4]}
          alt="spiral_decor-icon"
          className={styles["decor-spiral"]}
        />

        <img
          src={mentorsImages[6]}
          className={styles["test-icon"]}
          alt="test-icon"
        />
      </div>
      <img
        src={mentorsImages[5]}
        alt="thunder_decor-icon"
        className={styles["decor-thunder"]}
      />
    </section>
  );
};

export default Mentors;

// import React from "react";
// import styles from "./mentors.module.scss";
// import { Button } from "@mui/material";
// import { mentorsImages } from "../../../../assets/home-page-imgs/whyChooseImgs";
// const mentors = [
//   {
//     name: "Mr. Sandi Tofang",
//     role: "Mentoring  •  Artist class",
//     image: mentorsImages[0],
//   },
//   {
//     name: "Mr. Sandi Tofang",
//     role: "Mentoring  •  Artist class",
//     image: mentorsImages[1],
//   },
//   {
//     name: "Mr. Sandi Tofang",
//     role: "Mentoring  •  Artist class",
//     image: mentorsImages[2],
//   },
//   {
//     name: "Mr. Sandi Tofang",
//     role: "Mentoring  •  Artist class",
//     image: mentorsImages[3],
//   },
// ];

// const Mentors = () => {
//   return (
//     <section className={styles.mentors}>
//       <div className={styles.mentors_container}>
//         <div className={styles.mentors_container_head}>
//           <h4 className={styles.title}>Teachers available 24/7</h4>
//           <p className={styles.text}>
//             Mentors around the world teach millions of participants on Edumena.
//             We provide the tools and skills.
//           </p>
//         </div>
//         <div className={styles.mentors_container_cards}>
//           {mentors.map((mentor, idx) => (
//             <div className={styles.mentors_container_cards_card} key={idx}>
//               <div className={styles["card-image"]}>
//                 <img src={mentor.image} alt="mentor-Image" />
//               </div>
//               <div className={styles["card-text"]}>
//                 <h4>{mentor.name}</h4>
//                 <p>{mentor.role}</p>
//               </div>
//               <Button
//                 variant="contained"
//                 sx={{
//                   height: "3.25rem",
//                   padding: "0.75rem 1.5rem",
//                   backgroundColor: "#F72585",
//                   borderRadius: "0.5rem",
//                   textTransform: "none",
//                   fontWeight: 500,
//                   fontSize: "1rem",
//                   mt: "1rem",
//                   fontFamily: "Poppins",
//                   "&:hover": {
//                     boxShadow: "0px 2px 6px rgba(247, 37, 133, 0.25)",
//                   },
//                 }}
//               >
//                 View Details
//               </Button>
//             </div>
//           ))}
//         </div>
//         <img
//           src={mentorsImages[4]}
//           alt="spiral_decor-icon"
//           className={styles["decor-spiral"]}
//         />

//         <img
//           src={mentorsImages[6]}
//           className={styles["test-icon"]}
//           alt="test-icon"
//         />
//       </div>
//       <img
//         src={mentorsImages[5]}
//         alt="thunder_decor-icon"
//         className={styles["decor-thunder"]}
//       />
//     </section>
//   );
// };

// export default Mentors;
