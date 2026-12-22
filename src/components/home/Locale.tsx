import { DitherImage } from "@/components/motion/DitherImage";
import pareteVinili from "@/assets/images/parete-vinili.jpg";
import consolle from "@/assets/images/consolle.jpg";
import styles from "./home.module.css";

export function Locale() {
  return (
    <section id="locale" className={`${styles.locale} theme-paper`}>
      <div className={styles.localeInner}>
        <div className={styles.split}>
          <p className={`${styles.splitLabel} t-eyebrow`} data-reveal="pixel">
            A1 — Il locale
          </p>
          <div className={styles.splitBody}>
            <h2 className={styles.localeTitle}>
              Il bancone e la consolle stanno nella stessa stanza, e si fanno compagnia fino a tardi.
            </h2>
            <div className={styles.twoCols}>
              <p className="t-body">I selector scelgono i dischi sul momento, guardando chi c’è.</p>
              <p className="t-body">
                In via dei Ritorni, a Lecce, TORNO è il posto dove passare per un drink e restare per il lato B. Al bancone
                i classici e qualche ricetta nostra, in consolle un selector diverso ogni settimana.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.photos}>
          <div className={styles.photoMain}>
            <DitherImage
              src={pareteVinili}
              alt="La parete di vinili sotto il soffitto in sughero"
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </div>
          <figure className={styles.photoSide} style={{ margin: 0 }}>
            <div className={styles.photoSideImg}>
              <DitherImage
                src={consolle}
                alt="Giradischi e mixer rotativo in consolle"
                fill
                sizes="(max-width: 900px) 100vw, 38vw"
              />
            </div>
            <figcaption className="t-eyebrow">La consolle: giradischi e mixer rotativo</figcaption>
          </figure>
        </div>

        <blockquote className={styles.split}>
          <span className={styles.splitLabel} aria-hidden="true" />
          <p className={`${styles.splitBody} ${styles.quote}`}>“Il volume giusto è quello che ti fa restare.”</p>
        </blockquote>
      </div>
    </section>
  );
}
