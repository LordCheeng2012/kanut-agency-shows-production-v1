import { Carousel, CommentCard, Image } from "@components";
import { prepareItems } from "./prepare-items.js";
import { Paths } from "@utils/index";
import styles from "./section-comments.module.css";
import { UseViewVersion } from "@absolute/hooks";
import { useState } from "react";
import { useEffect } from "react";

export default function CommentsSection() {
  const { fonts } = Paths();
  const [isMobile, isTablet, isDesktopL] = UseViewVersion();
  const totalItems = isMobile ? 1 : isDesktopL ? 3 : isTablet ? 2 : 4;
  const hydrateItems = () =>
    prepareItems(totalItems).result.map((items) => {
      console.log(items);
      return (
        <>
          {items.map((i) => {
            return <CommentCard id="comment-card-item" {...i} />;
          })}
        </>
      );
    });

  const [items, setItems] = useState(hydrateItems());
  useEffect(() => {
    setItems(hydrateItems());
  }, [isTablet, isDesktopL]);

  return (
    <section className={styles["content-comments"]}>
      {!isMobile ? (
        <Image
          src={`${fonts}/font_2.png`}
          alt="Kanulovers"
          picture={{className : styles["title-coments"]}}
        />
      ) : (
        <h1 className={`title ${styles["title-coments"]}`}>
          Nuestros Kanulovers
        </h1>
      )}

      <Carousel
        classname={styles["comment-carousel"]}
        size="auto"
        items={items}
        automatic={false}
        scroll = {isMobile}
      />
    </section>
  );
}
