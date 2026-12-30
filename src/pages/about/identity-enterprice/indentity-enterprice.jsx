import { Container, Valores } from "@components";
import styles from "./identity-enterprice.module.css";
import ball from "@imgs/icons/air-balloon.png";
import cupcakge from "@imgs/icons/cupcakge.png";
import { Image } from "@components";
function IdentityEnterprice() {
  return (
    <div className={styles["about-content-etic"]}>
      <section className={styles["content-identity-enterprice"]}>
        <div className={styles["mision-vision"]}>
          <section className={styles["item"]}>
            <Container
              id={styles["ctn-about-item"]}
              cssMerge={true}
              className={`description text-white`}
              size="inline-md"
              flex="column"
            >
              <h1 className={`${styles["item-title"]} title start`}>Misión</h1>
              <p className={styles["kanut-description-altern"]}>
                Llevamos emociones y diversión a cada celebración a través de
                experiencias auténticas que transforman momentos en recuerdos
                inolvidables, mientras impulsamos el desarrollo artístico y
                creativo de nuestros colaboradores, potenciando sus talentos
                ocultos para convertirlos en futuros artistas y líderes del
                espectáculo.
              </p>
            </Container>
            <div className={styles["logo"]}>
              <Image src={cupcakge} alt="" />
            </div>
          </section>

          <section className={`${styles["item"]} ${styles["reverse"]}`}>
            <Container
              id={styles["ctn-about-item"]}
              cssMerge={true}
              className={`description text-white`}
              size="inline-md"
              flex="column"
            >
              <h1 className={`${styles["item-title"]} title start`}>Visión</h1>
              <p className={styles["kanut-description-altern"]}>
                Soñamos con ser la agencia de espectáculos líder a nivel
                nacional, reconocida por transformar celebraciones en
                experiencias auténticas, emotivas y memorables.
                <br />
                <br />
                En <strong>Kanut Espectáculos</strong>, aspiramos a contribuir
                al desarrollo de un país donde el arte inspire, transforme y
                genere oportunidades reales en el ámbito artístico, formando a
                nuevos talentos con pasión, profesionalismo y espíritu
                emprendedor.
              </p>
            </Container>
             <div className={styles["logo"]}>
              <Image src={ball} alt="" />
            </div>
          </section>
        </div>
      </section>
      <Valores />
    </div>
  );
}
export default IdentityEnterprice;
