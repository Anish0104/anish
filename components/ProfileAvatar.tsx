import Image from "next/image";
import { avatar } from "@/data/profile";

/** Beside the bio on /about: the memoji (the site shows no real photo). */
export default function ProfileAvatar() {
  if (!avatar.available) return null;
  return (
    <div className="relative shrink-0 self-start">
      <span className="grid h-[150px] w-[150px] place-items-center rounded-full bg-gradient-to-br from-[#c9b8ff] via-[#ffd2bf] to-[#bfe0ff] p-[3px] sm:h-[180px] sm:w-[180px]">
        <span className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-surface">
          <Image
            src={avatar.path}
            alt={avatar.alt}
            width={avatar.width}
            height={avatar.height}
            priority
            sizes="180px"
            className="h-[78%] w-auto"
          />
        </span>
      </span>
    </div>
  );
}
