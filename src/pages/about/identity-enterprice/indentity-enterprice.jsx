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
            <h1 className={`${styles["item-title"]} title start`}>Misión</h1>
            <Container id="ctn-about-item" cssMerge = {true} className={`description text-white`} size="inline-md" flex="column">
              <p className={styles["kanut-description-altern"]}>
                Llevamos emociones y diversión a cada celebración a través de
                experiencias auténticas que transforman momentos en recuerdos
                inolvidables, mientras impulsamos el desarrollo artístico y
                creativo de nuestros colaboradores, potenciando sus talentos
                ocultos para convertirlos en futuros artistas y líderes del
                espectáculo.
              </p>
              <div className={styles["logo"]}>
                <Image src={cupcakge} alt="" />
              </div>
            </Container>
          </section>

          <section className={styles["item"]}>
            <h1 className={`${styles["item-title"]} title end`}>Visión</h1>
            <Container id="ctn-about-item" cssMerge = {true}  className={`description text-white`} size="inline-md" flex="column">
              <div className={styles["logo"]}>
                <Image src={ball} alt="" />
              </div>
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
          </section>
        </div>
      </section>
      <Valores />
    </div>
  );
}
export default IdentityEnterprice;
