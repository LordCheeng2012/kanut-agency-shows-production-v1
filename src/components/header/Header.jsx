import { useRef, useState } from "react";
import { DrowItem } from "./drop-down-item/drop-down-item.jsx";
import kanut from "@imgs/kanut.png";
import styles from "./header.module.css";
import { ButtonCircle, Separator, WhatsAppIcon } from "@components";
import ArrowDropIcon from "@components/icons/arrow-icon/arrow-drop-icon.jsx";
import { UseViewVersion } from "@absolute/hooks";
function Header() {
  
  const navRef = useRef(null);
  const [desplegableItem, setDesplegableItem] = useState(false);
  const [isMobile] = UseViewVersion();
  const hamburger = (
    <div className={`${styles["mobile-content"]}`}>
      <Separator space="md" />
      <Separator space="md" />
      <Separator space="md" />
    </div>
  );
  const applyDisplay = (open=false)=> {
    if(!navRef || !navRef.current) return console.error("invalid");
    open ? 
      navRef.current.classList.add(styles["active"]):
      navRef.current.classList.remove(styles["active"]);
    console.log(navRef.current)
  }
  const headerNav = (
    <nav className={`${styles["item-header"]} kanut-subtitle-light`} ref={navRef}>
      <ButtonCircle
        size="medium"
        classname={`mb-hidden ${styles["close-menu-bar"]}`}
        type="black"
        onClick={(e) => {
         e.stopPropagation();
         applyDisplay(false);
        }}
      >
        X
      </ButtonCircle>
      <a href="/Home" className={styles["item-list"]}>
        <p>Inicio</p>
        <div className={styles["line-link"]} />
      </a>

      <a href="/about" className={styles["item-list"]}>
        <p>Nosotros</p>
        <div className={styles["line-link"]} />
      </a>
      <div
        className={styles["item-list"]}
        data-drop-down-menu
        onMouseEnter={() => !isMobile && setDesplegableItem(!desplegableItem)}
        onMouseLeave={() => !isMobile && setDesplegableItem(!desplegableItem)}
        onClick={(e)=> {
          e.stopPropagation();
          isMobile && setDesplegableItem(!desplegableItem)
        }}
      >
        <p>
          Servicios
          <ArrowDropIcon className="mb-hidden" active = {desplegableItem}/>
        </p>
        <div className={styles["line-link"]} />
        {desplegableItem && <DrowItem />}
      </div>

      <a href="/Contact" className={styles["item-list"]}>
        <p>Contactenos</p>
        <div className={styles["line-link"]} />
      </a>

      <a href="/bolsa" className={styles["item-list"]}>
        <p>Bolsa de trabajo</p>
        <div className={styles["line-link"]} />
      </a>

      <a
        href="https://walink.co/x856dy"
        className={`${styles["item-list"]} ${styles["btn-whatsap"]}`}
      >
        <WhatsAppIcon/>
        <p className="i-l-wsp kanut-subtitle">WhatsApp</p>
      </a>
    </nav>
  );
  
  return (
    <header>
      <div className={styles["item-header"]}>
        <a href="./">
          <img src={kanut} alt="kanut logo principal" className={styles.icon} />
        </a>
      </div>
      <div
        className={styles["hamburger"]}
        onClick={() => isMobile &&  applyDisplay(true)}
      >
      {headerNav}
      {isMobile && hamburger} 
      </div>
    </header>
  );
}

export default Header;
