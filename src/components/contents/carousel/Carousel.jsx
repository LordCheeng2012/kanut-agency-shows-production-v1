import s from "./carousel.module.css";
import { Interface } from "./interface-button/interface-buttons.jsx";
import { Pagination } from "./pagination/pagination.jsx";
import { defWidth, toogleItems } from "./carousel-config.js";
import { useEffect, useRef } from "react";
import { Container } from "@components";
export const Carousel = ({
  classname = "",
  items = [],
  automatic = true,
  size = null,
  startIn = 0,
  id = "carousel-container",
  scroll = false,
}) => {
  if (!items || !Array.isArray(items))
    return console.log("error items not is array valid -> ", items);
  const refCarousel = useRef(null);
  const refPagination = useRef(null);
  const itemsCarousel = {
    carousel: refCarousel,
    indexs: refPagination,
    totalItems: items.length,
  };

  useEffect(() => {
    automatic == true && toogleItems(refCarousel, refPagination);
    return () => undefined;
  }, []);

  return (
    <Container
      id={id}
      cssMerge={false}
      className={`${s["carousel-content"]} ${classname}`}
      size={size || "auto"}
      ref={refCarousel}
    >
      <Interface isghost={automatic || scroll} refItemsCarousel={itemsCarousel} />
      <section className={`${s["overflow-container"]} ${scroll && s["scroll"]}`}>
        <ul
          data-carousel-active={automatic ? "true" : "false"}
          style={{ ...defWidth(items.length, startIn) }}
        >
          {items.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </section>
      {!scroll && <Pagination ref={refPagination} startIn={startIn} items={items.length} /> }
    </Container>
  );
};
