import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const ParallaxImage = ({ src, alt, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
        style={{ y }}
      />
    </div>
  );
};

export default ParallaxImage;
