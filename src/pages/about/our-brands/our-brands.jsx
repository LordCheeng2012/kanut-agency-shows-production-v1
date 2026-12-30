import {CardAnimate,Image} from "@components";
import { useServices } from "@absolute/hooks";
import styles from "./our-brands.module.css";
import Galery from "@components/galery";
import { Paths } from "@utils/index";
import { useState } from "react";

function OurBrands() {
  const { brands: path } = Paths();
  const { Loadservice, Allservices } = useServices();

  const listServices = Allservices.slice(0, 3).map((s) => {
    return { path: `${path}/${s["name"]}.webp`, name: `${s["name"]}` };
  });

  const [imageList, setImageList] = useState(listServices);

  const onChangeImage = (e) => {
    const { alt } = e.target;
    const currentIndex = imageList.findIndex((i) => alt === i.name);
    if (currentIndex >= 0) {
      imageList[currentIndex].path = `${path}/hover/${alt}-hover.webp`;
      setImageList([...imageList]);
    }
  };

  const onChangeImageRestart = (e) => {
    const { alt } = e.target;
    const currentIndex = imageList.findIndex((i) => alt === i.name);
    if (currentIndex >= 0) {
      imageList[currentIndex].path = `${path}/${alt}.webp`;
      setImageList([...imageList]);
    }
  };

  return (
    <section className={styles["content-about-marcas"]}>
      <section className={styles["content-our-brands"]}>
        <h1 className="title text-white font-sans space-lg">Nuestros Proyectos</h1>
        <section className={styles["brands-content"]}>
          <ul className={`${styles["our-brands-list"]}`}>
            {imageList.map((b) => (
              <CardAnimate
                ref={`./About?serviceType=${b.name}`}
                onMouseEnter={onChangeImage}
                onMouseLeave={onChangeImageRestart}
              >
                <Image src={b.path} alt={b.name} />
              </CardAnimate>
            ))}
          </ul>
          <div className={`${styles["description___brand"]} description-md`}>
            {Loadservice["details"][0]["descriptions"].map((description) => (
              <p className="text-white">{description}</p>
            ))}
          </div>
        </section>
        <Galery />
      </section>
    </section>
  );
}
export default OurBrands;
