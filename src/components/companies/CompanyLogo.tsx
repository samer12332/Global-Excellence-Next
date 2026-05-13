"use client";

import Image from "next/image";
import { useState } from "react";
import { initials } from "@/lib/utils";

export const CompanyLogo = ({ name, logo, size = 48 }: { name: string; logo: string; size?: number }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-gold/15 to-amber/20 font-bold text-gold"
        style={{ width: size, height: size, fontSize: Math.max(12, size * 0.3) }}
      >
        {initials(name)}
      </div>
    );
  }

  return (
    <Image
      src={logo}
      alt={`${name} logo`}
      width={size}
      height={size}
      className="rounded-xl border border-white/15 object-cover"
      onError={() => setFailed(true)}
    />
  );
};