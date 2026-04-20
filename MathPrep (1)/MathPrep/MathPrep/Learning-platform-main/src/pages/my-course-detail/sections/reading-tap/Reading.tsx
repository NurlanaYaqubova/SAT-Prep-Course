import React from "react";
import "./reading.scss";
import { IoCheckmarkCircleSharp } from "react-icons/io5";

const Reading = () => {
  return (
    <section className="reading">
      <h3 className="reading_title">Description</h3>
      <p className="reading_text">
        `The community's need for applications that can facilitate daily
        activities is increasing as technology advances. Currently, many
        companies are looking for developers so that they can sell products
        (goods or services) that can reach wider buyers online. To become a
        developer, we are not required to understand all the science of design,
        but at least we can know the basics so that we can realize the design
        into code into a complete application more effectively. This class is
        the right medium to learn design and coding at the same time. With
        Mentor, you will create useful applications by adding animations to
        applications that are made to make them more interesting and
        interactive.
      </p>
      <p className="reading_text">
        Our expert Mentors will explain how to create a furniture application
        from the design to code stage using the flagship Google Flutter SDK
        framework. By using the popular design tool Figma, you will learn the
        basics of creating interactive mockups as an illustration into an
        application or commonly known as a prototype. Then you will learn to
        apply animation between screens to make the prototype come alive. After
        that, the process will continue to slicing with a variety of
        ready-to-use Flutter Widgets so that the developer's work can be more
        efficient, saving time and effort. This class is suitable for those of
        you who want to deepen complete mobile application development on the
        front-end side. Later the application that is successfully built can
        become a portfolio for applying for work or your personal business
        needs. If you encounter difficulties while studying, please ask our
        Mentor directly through the Telegram group, OK? Register now and we are
        waiting in class!`
      </p>

      <h3 className="reading_title">Key Point</h3>
      <ul className="reading_list">
        <li className="reading_list_item">
          <IoCheckmarkCircleSharp className="icon" />
          <span>Understand the basics of Prototype & Animation</span>
        </li>
        <li className="reading_list_item">
          <IoCheckmarkCircleSharp className="icon" />
          <span>Understand the basics of Microinteraction</span>
        </li>
        <li className="reading_list_item">
          <IoCheckmarkCircleSharp className="icon" />
          <span>Creating Animation (20 case studies) for mobile</span>
        </li>
        <li className="reading_list_item">
          <IoCheckmarkCircleSharp className="icon" />
          <span>Presenting designs using Animation</span>
        </li>
      </ul>
    </section>
  );
};

export default Reading;
