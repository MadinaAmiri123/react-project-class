import React from "react";
import { Navbar } from "./Components";
import styles from "./Styles";

export default function App() {
  return (
    <>
      <div className="bg-primary w-full overflow-hidden text-white">
        <div className="{`${styles.paddingX} ${styles.flexCenter}`}"></div>
        <div className="{`${styles.boxwidth}`}">
          <Navbar />
        </div>
      </div>
    </>
  );
}
