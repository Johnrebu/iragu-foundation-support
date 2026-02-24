import { motion } from "framer-motion";

type GalleryMarqueeProps = {
  photos: string[];
  altPrefix: string;
  itemHeightClass?: string;
};

const GalleryMarquee = ({ photos, altPrefix, itemHeightClass = "h-64 md:h-80" }: GalleryMarqueeProps) => {
  const loopPhotos = [...photos, ...photos];

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {loopPhotos.map((photo, i) => (
          <div
            key={`${photo}-${i}`}
            className="w-[84vw] shrink-0 overflow-hidden rounded-2xl shadow-md sm:w-[72vw] md:w-[56vw] lg:w-[44vw]"
          >
            <motion.img
              src={photo}
              alt={`${altPrefix} ${i + 1}`}
              className={`${itemHeightClass} w-full object-cover`}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default GalleryMarquee;
