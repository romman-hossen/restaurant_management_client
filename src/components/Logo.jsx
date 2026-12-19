import Image from "next/image";

const alt = "HungryMania - Food & Restaurant Hub";

// The letters of the normal logo are dark blue, so the dark look has its own.
// Only the one that is shown gets loaded.
export default function Logo({ light, dark, className }) {
  return (
    <>
      <Image {...light} alt={alt} className={`${className} dark:hidden`} />
      <Image {...dark} alt={alt} className={`${className} hidden dark:block`} />
    </>
  );
}
