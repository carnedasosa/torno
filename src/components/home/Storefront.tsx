import { DitherImage } from "@/components/motion/DitherImage";
import { Registered } from "@/components/ui/Tag";
import vetrina from "@/assets/images/vetrina.jpg";
import styles from "./home.module.css";

export function Storefront() {
  return (
    <section aria-label="Vieni a trovarci" className={`${styles.storefront} theme-night`}>
      <DitherImage
        src={vetrina}
        alt="La vetrina di TORNO con la panca in alluminio"
        fill
        focus={[0.5, 0.45]}
        sizes="100vw"
      />
      <p className={`${styles.sloganBox} t-title`}>
        E torno da Torno
        <Registered />
      </p>
    </section>
  );
}
