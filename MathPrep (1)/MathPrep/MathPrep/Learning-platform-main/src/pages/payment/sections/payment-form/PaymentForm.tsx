import React, { useEffect, useState } from "react";
import styles from "./payment-form.module.scss";
import visaImage from "../../../../assets/paymentImages/Visa.png";
import masterImage from "../../../../assets/paymentImages/Mastercard.png";
import {
  useAddPurchasedCourseMutation,
  useGetCoursesQuery,
} from "../../../../redux/api/coursesApi";
import { useSearchParams } from "react-router";
import { showError } from "../../../../utils/toastService";
import type { Course } from "../../../../types/course";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../redux/store";
import { IoIosArrowDown } from "react-icons/io";
import DropDownCard from "../../../../components/ui/drop-down-card/DropDownCard";
import PaymentStepsProgress from "../../../../components/ui/paymentStepsProgress/PaymentStepsProgress";

type PaymentProps = {
  handlePay: () => void;
  selectedCourse: Course | null;
  setSelectedCourse: (value: Course | null) => void;
  setIsVerified: (value: boolean) => void;
  isVerified: boolean;
  setStep: (value: 0 | 1 | 2) => void;
  step: 0 | 1 | 2;
  steps: string[];
};

const PaymentForm = ({
  handlePay,
  selectedCourse,
  setSelectedCourse,
  setIsVerified,
  isVerified,
  setStep,
  step,
  steps,
}: PaymentProps) => {
  const [addPurchaseCourse, { isLoading }] = useAddPurchasedCourseMutation();
  const [searchParams] = useSearchParams();
  const ids = searchParams.get("ids");
  const id = ids?.split(",")[0];
  const { data: allCourses = [], isSuccess } = useGetCoursesQuery();
  const [savedCardToggle, setSavedCardToggle] = useState<boolean>(true);
  const [cardType, setCardType] = useState<"visa" | "mastercard" | "">("");
  const [savedCardIsOpen, setCardSavedIsOpen] = useState<boolean>(false);
  const urlSearchParams = new URLSearchParams(location.search);
  const source = urlSearchParams.get("source"); // "cart"
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const selectedCourses = source === "cart" ? cartItems : [];

  useEffect(() => {
    if (allCourses.length > 0) {
      const found = allCourses.find((course) => course.id === id);
      setSelectedCourse(found ?? null);
    }
  }, [allCourses, isSuccess]);

  const handleSavedCardToggle = () => {
    setSavedCardToggle((prev) => !prev);
  };

  const handlePurchase = async () => {
    if (source !== "cart") {
      try {
        if (selectedCourse) {
          await addPurchaseCourse(selectedCourse).unwrap();
          handlePay();
        }
      } catch (error) {
        showError("Error when try to purchase");
      }
    }
    if (source === "cart") {
      try {
        await Promise.all(
          selectedCourses.map((course) => addPurchaseCourse(course).unwrap())
        );
        handlePay();
      } catch (error) {
        showError("Something went wrong");
      }
    }
  };

  return (
    <section className={styles.form}>
      <div className={styles.form_header}>
        <div className={styles.form_header_left}>
          <h2>Checkout</h2>
          <span>All fields are required</span>
        </div>
        <div className={styles.form_header_right}>
          <span className={styles.form_header_enrolled}>
            25,524 already enrolled!
          </span>
        </div>
      </div>
      <PaymentStepsProgress step={step} steps={steps} />
      <div className={styles.form_billing}>
        <h3>Billing Address</h3>
        <label htmlFor="name">
          Name
          <input name="name" id="name" value={"Jamil"} />
        </label>
        <label htmlFor="country" id="country">
          Country
          <input name="country" value={"Azerbaijan"} />
        </label>
      </div>

      <div className={styles.form_method}>
        <h3>Payment Method</h3>
        <p>Pay With:</p>
        <div className={styles.form_method_cards}>
          <label
            htmlFor="visa"
            className={`${
              cardType === "visa" ? styles.selected : styles.unselected
            }`}
          >
            <input
              type="radio"
              id="visa"
              name="card"
              checked={cardType === "visa"}
              onChange={() => setCardType("visa")}
            />
            <img src={visaImage} alt="visa Card" /> Visa
          </label>
          <label
            htmlFor="master"
            className={`${
              cardType === "mastercard" ? styles.selected : styles.unselected
            }`}
          >
            <input
              type="radio"
              id="master"
              name="card"
              checked={cardType === "mastercard"}
              onChange={() => setCardType("mastercard")}
            />
            <img src={masterImage} alt="master Card" /> MasterCard
          </label>
        </div>
        {!savedCardToggle && (
          <div className={styles["new-card-labels"]}>
            <p>Add new Card information</p>
            <span onClick={handleSavedCardToggle}>Pay with saved card</span>
          </div>
        )}

        {isVerified ? (
          <div className={styles["form_method_saved-card"]}>
            <div className={styles["saved-card-labels"]}>
              <p>Saved Card information</p>
              <span onClick={handleSavedCardToggle}>Pay with another card</span>
            </div>
            <div className={styles["selected-card"]}>
              <span>name surname</span>
              <span>4134 23** ****7428</span>
              <span>5/26</span>
              <span>
                {cardType === "mastercard" ? (
                  <img src={masterImage} alt="" />
                ) : (
                  <img src={visaImage} alt="" />
                )}
              </span>
            </div>
          </div>
        ) : savedCardToggle ? (
          <div className={styles["form_method_saved-card"]}>
            <div className={styles["saved-card-labels"]}>
              <p>Saved Card information</p>
              <span onClick={handleSavedCardToggle}>Pay with another card</span>
            </div>
            <div className={styles["saved-card-info"]}>
              <button onClick={() => setCardSavedIsOpen((prev) => !prev)}>
                All Cards
                <IoIosArrowDown
                  className={`${styles.arrowicon} ${
                    savedCardIsOpen && styles["arrowicon-active"]
                  }`}
                />
              </button>

              <div
                className={`${styles.cards} ${
                  savedCardIsOpen ? styles["cards--active"] : ""
                }`}
              >
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
                <DropDownCard />
              </div>
            </div>
          </div>
        ) : (
          <div>
            <div className={styles.form_method_details}>
              <label htmlFor="number">
                Card Number
                <input
                  type="text"
                  name="number"
                  id="number"
                  value={"1234 3445 6534 4567"}
                />
              </label>
              <label htmlFor="expiry">
                Exparation Date
                <input name="expiry" placeholder="MM/YY" />
              </label>
              <label htmlFor="cvv">
                CVV
                <input name="cvv" value={123} />
              </label>
            </div>

            <label>
              <input type="checkbox" /> Save card details
            </label>
          </div>
        )}
      </div>

      {isVerified ? (
        <button className={styles["form_pay-button"]} onClick={handlePurchase}>
          Pay USD
        </button>
      ) : (
        <button
          className={styles["form_pay-button"]}
          onClick={() => setStep(1)}
        >
          Proceed to checkout
        </button>
      )}

      <p className={styles["form_disclaimer"]}>
        Your personal data will be used to process your order, support your
        experience throughout this website, and for other purposes described in
        our privacy policy.
      </p>
    </section>
  );
};

export default PaymentForm;
