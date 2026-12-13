import Image from "next/image";
import { avatar, photo } from "@/data/profile";

/**
 * Photo beside the bio on /about, with the memoji tucked on its corner.
 */
export default function ProfileAvatar() {
  return (
    <div className="relative shrink-0 self-start">
      <Image
        src={photo.path}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        priority
        sizes="(min-width: 640px) 220px, 170px"
        className="h-auto w-[170px] rounded-2xl shadow-card sm:w-[220px]"
      />
      {avatar.available ? (
        <Image
          src={avatar.path}
          alt=""
          aria-hidden="true"
          width={avatar.width}
          height={avatar.height}
          sizes="72px"
          className="absolute -bottom-4 -right-5 h-auto w-[58px] rotate-6 drop-shadow-md transition-transform duration-300 ease-out motion-safe:hover:rotate-0 motion-safe:hover:scale-110 sm:w-[72px]"
        />
      ) : null}
    </div>
  );
}
