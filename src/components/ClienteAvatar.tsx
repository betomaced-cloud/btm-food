import React, { useEffect, useState } from 'react';

export function getClienteInitials(name?: string | null): string {
  const raw = String(name ?? '')
    .trim()
    .replace(/\s+/g, ' ');
  if (!raw) return 'CL';

  const parts = raw
    .split(' ')
    .filter((p) => p.length > 0 && !/^(da|de|do|dos|das|e)$/i.test(p));
  const usable = parts.length > 0 ? parts : raw.split(' ').filter(Boolean);

  if (usable.length === 0) return 'CL';
  if (usable.length === 1) {
    return usable[0].slice(0, 2).toUpperCase();
  }
  return `${usable[0][0]}${usable[usable.length - 1][0]}`.toUpperCase();
}

export function isSafeClientePhotoSrc(src?: string | null): boolean {
  if (typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (trimmed.length <= 4) return false;
  if (trimmed.startsWith('data:image/')) {
    return !trimmed.startsWith('data:image/svg+xml');
  }
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

export type ClienteAvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ClienteAvatarShape = 'circle' | 'rounded';
export type ClienteAvatarRing = 'orange' | 'white' | 'none';

interface ClienteAvatarProps {
  src?: string | null;
  name?: string | null;
  alt?: string;
  size?: ClienteAvatarSize;
  shape?: ClienteAvatarShape;
  ring?: ClienteAvatarRing;
  className?: string;
}

const SIZE_CLASSES: Record<ClienteAvatarSize, { box: string; text: string; radius: string }> = {
  xs: { box: 'w-6 h-6', text: 'text-[10px]', radius: 'rounded-lg' },
  sm: { box: 'w-9 h-9', text: 'text-xs', radius: 'rounded-xl' },
  md: { box: 'w-11 h-11', text: 'text-sm', radius: 'rounded-xl' },
  lg: { box: 'w-16 h-16 sm:w-20 sm:h-20', text: 'text-xl sm:text-2xl', radius: 'rounded-2xl' },
  xl: { box: 'w-24 h-24', text: 'text-3xl', radius: 'rounded-3xl' },
};

const RING_CLASSES: Record<ClienteAvatarRing, string> = {
  orange: 'border border-[#FF6A00]/60 shadow-xs',
  white: 'border-2 border-white/80 shadow-sm',
  none: '',
};

/**
 * Avatar padrão exclusivo do CLIENTE (não usado para Loja nem Entregador).
 * - Se houver foto válida e carregar sem erro: exibe a foto normalmente.
 * - Sem foto ou se a foto falhar ao carregar: exibe iniciais em branco sobre
 *   degradê laranja BTM, no mesmo formato arredondado da foto.
 */
export const ClienteAvatar: React.FC<ClienteAvatarProps> = ({
  src,
  name,
  alt,
  size = 'md',
  shape = 'circle',
  ring = 'orange',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const trimmedSrc = typeof src === 'string' ? src.trim() : '';

  useEffect(() => {
    setImgFailed(false);
  }, [trimmedSrc]);

  const { box, text, radius } = SIZE_CLASSES[size];
  const shapeClass = shape === 'circle' ? 'rounded-full' : radius;
  const ringClass = RING_CLASSES[ring];
  const canShowImg = isSafeClientePhotoSrc(trimmedSrc) && !imgFailed;
  const initials = getClienteInitials(name);

  if (canShowImg) {
    return (
      <div
        className={`${box} ${shapeClass} ${ringClass} overflow-hidden shrink-0 bg-gradient-to-br from-[#FF8A33] via-[#FF6A00] to-[#D94F00] ${className}`}
      >
        <img
          src={trimmedSrc}
          alt={alt || name || 'Foto do cliente'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt || name || 'Cliente'}
      className={`${box} ${shapeClass} ${ringClass} ${text} shrink-0 overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#FF8A33] via-[#FF6A00] to-[#D94F00] text-white font-extrabold tracking-tight select-none shadow-inner ring-1 ring-inset ring-white/25 ${className}`}
    >
      <span className="leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
        {initials}
      </span>
    </div>
  );
};
