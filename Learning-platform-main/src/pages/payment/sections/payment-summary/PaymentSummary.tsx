import styles from "./payment-summary.module.scss";
import { RiDeleteBin2Line } from "react-icons/ri";
import cartItemImg from "../../../../assets/cart-images/cartItemImage.png";
import type { Course } from "../../../../types/course";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../redux/store";

type PaymentSummaryProps = {
  selectedCourse: Course | null;
};

const PaymentSummary = ({ selectedCourse }: PaymentSummaryProps) => {
  const selectedCourses = useSelector(
    (state: RootState) => state.cartReducer.items
  );
  const urlSearchParams = new URLSearchParams(location.search);
  const source = urlSearchParams.get("source"); // "cart"
  return (
    <aside className={styles.summary}>
      <h3>Order Summary</h3>

      {selectedCourses.length > 1 && source === "cart"
        ? selectedCourses.map((item) => (
            <div className={styles.summary_item} key={item.id}>
              <div className={styles.summary_item_left}>
                <div className={styles.image}>
                  <img src={cartItemImg} alt="cart item image" />
                </div>
                <div className={styles.content}>
                  <h4 className={styles.content_title}>{item.title}</h4>
                </div>
              </div>
              <div className={styles.summary_item_right}>
                <RiDeleteBin2Line className={styles.icon} />
                <span>{item.price}</span>
              </div>
            </div>
          ))
        : selectedCourse && (
            <div className={styles.summary_item}>
              <div className={styles.summary_item_left}>
                <div className={styles.image}>
                  <img src={cartItemImg} alt="cart item image" />
                </div>
                <div className={styles.content}>
                  <h4 className={styles.content_title}>
                    {selectedCourse?.title}
                  </h4>
                </div>
              </div>
              <div className={styles.summary_item_right}>
                <RiDeleteBin2Line className={styles.icon} />
                <span>{selectedCourse?.price}</span>
              </div>
            </div>
          )}

      <div className={styles.summary_totals}>
        <div className={styles.summary_totals_monthly}>
          <p>Monthly subscription</p>
          <span> $57.04</span>
        </div>
        <div className={styles.summary_totals_promo}>
          <p>Promo code</p>
          <span>-$10.00</span>
        </div>
        <div className={styles.summary_totals_taxes}>
          <p>Taxes</p>
          <span>$2.23</span>
        </div>
        <div className={styles.summary_totals_total}>
          <div className={styles.left}>
            <p>Total</p>
            <span>including $2.24</span>
          </div>
          <div className={styles.right}>
            <p>{selectedCourse?.price}</p>
          </div>
        </div>
      </div>
  
      
    </aside>
  );
};

export default PaymentSummary;
