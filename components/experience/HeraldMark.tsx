import Image from "next/image";

/** Displays the original Herald H, framed from the supplied brand artwork.
 * The source image is kept intact; CSS excludes the business-specific caption.
 */
export default function HeraldMark() {
  return (
    <span className="herald-mark" aria-hidden="true">
      <Image
        src="/brand/herald-original.png"
        alt=""
        width={1254}
        height={1254}
        sizes="112px"
        draggable={false}
      />
    </span>
  );
}
