import Image from "next/image";
import styles from "./Frames.module.css";

interface FrameProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** A desktop screenshot inside a light browser window. The address bar shows where it lives. */
export function BrowserFrame({ src, alt, sizes, priority, className, address }: FrameProps & { address: string }) {
  return (
    <div className={`${styles.browser} ${className ?? ""}`}>
      <div className={styles.chrome} aria-hidden="true">
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.address}>{address}</span>
      </div>
      <div className={styles.screen}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
      </div>
    </div>
  );
}

/** A phone-sized screenshot in a slim device frame. */
export function PhoneFrame({ src, alt, sizes, priority, className }: FrameProps) {
  return (
    <div className={`${styles.phone} ${className ?? ""}`}>
      <div className={styles.phoneScreen}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
      </div>
    </div>
  );
}
