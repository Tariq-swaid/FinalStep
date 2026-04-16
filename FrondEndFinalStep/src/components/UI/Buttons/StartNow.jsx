import { Link } from "react-router-dom";

export function StartNow({ Text }) {
  return (
    <Link
      to="/HowToStartPage"
      className="bg-white text-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)]  hover:text-[var(--text-light)]  rounded-4xl transition-var(--btn-transition) font-[var(--btn-font-family)] transition-[var(--btn-font-size)]  shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer inline-block
     "
      style={{
        paddingLeft: "60px",
        paddingRight: "60px",
        fontSize: "20px",
        paddingTop: "20px",
        paddingBottom: "20px",
      }}
    >
      {Text}
    </Link>
  );
}

export default StartNow;
