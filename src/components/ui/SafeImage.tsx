"use client";

import Image from "next/image";
import { ImageOff } from "lucide-react";
import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Класс контейнера: задаёт пропорции и фон-заглушку */
  wrapperClassName?: string;
}

/**
 * Изображение с запасным фоном: пока фото грузится или если оно не загрузилось,
 * блок остаётся аккуратным и не показывает «сломанную» картинку.
 */
export function SafeImage({ src, alt, sizes, priority, className = "", wrapperClassName = "" }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const remote = src.startsWith("http");

  return (
    <div
      className={`relative overflow-hidden bg-linear-to-br from-sand via-line to-sand ${wrapperClassName}`}
    >
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-graphite-2/50" role="img" aria-label={alt}>
          <ImageOff className="size-10" aria-hidden="true" />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={remote}
          onError={() => setFailed(true)}
          ref={(img) => {
            // Ошибка могла произойти до гидрации — проверяем уже завершённую неудачную загрузку
            if (img && img.complete && img.naturalWidth === 0) setFailed(true);
          }}
          className={`object-cover ${className}`}
        />
      )}
    </div>
  );
}
