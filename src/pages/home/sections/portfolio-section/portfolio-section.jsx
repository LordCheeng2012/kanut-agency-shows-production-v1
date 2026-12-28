import styles from "./portfolio-section.module.css";
import { appData as data } from "@absolute/data/data.js";
import { utils, Paths } from "@utils/index";
import { Container, Image } from "@components";
import { UseViewVersion } from "@absolute/hooks";

export default function PortfolioSection() {
  const { banners } = Paths();
  const { redirect } = utils();
  const [isMobile] = UseViewVersion();

  return (
    <section className={`center ${styles["portfolio-content"]}`}>
      <h1 className="title kanut-title">Portafolio</h1>
      <div className={`${styles["portfolio-list"]}`}>
        {data.portfolio.map((cv, index) => (
          <Container
            className={styles["container-image-project-service"]}
            size={isMobile ? "auto":"inline-md"}
            key={index}
            onClick={() => redirect(`Portfolio/${cv.id}`)}
          >
            <Image display="fill" src={ cv.image && `${banners}/${cv.image}`} className={styles["image-portfolio"]} />
            <section className={`center ${styles["portfolio-subtitle-of-service"]}`}>
              <h3 className="gris text-center">{cv.title}</h3>
              <h2 className="oblique" style={{color:`var(${cv.color})`}}>{cv.service}</h2>
            </section>
          </Container>
        ))}
      </div>
    </section>
  );
};
