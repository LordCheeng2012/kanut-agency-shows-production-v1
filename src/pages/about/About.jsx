import styles from "./about.module.css";
import IdentityEnterprice from "./identity-enterprice";
import OurBrands from "./our-brands";
import { Questions } from "./questions/Questions.jsx";

export default function About() {
  return (
    <>
      <IdentityEnterprice />
      <Questions />
      <OurBrands />
    </>
  );
}
