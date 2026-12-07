// Iconos propios (no existen en Phosphor). Grilla 256, trazo 12, como Phosphor light.
import type { IconProps } from "@phosphor-icons/react";

function Base({ size = 24, className, children, ...aria }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={12}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={aria["aria-hidden"] ?? true}
      aria-label={aria["aria-label"]}
      role={aria.role}
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Cerro con andenes (terrazas andinas). */
export function TerrazasAndinasIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M24 208 C56 120 96 64 128 64 C160 64 200 120 232 208" />
      <path d="M24 208 H232" />
      <path d="M34 182 C90 192 166 192 222 182" />
      <path d="M54 138 C100 147 156 147 202 138" />
      <path d="M76 103 C112 110 144 110 180 103" />
    </Base>
  );
}

/** Dunas con laguna y palmera (oasis de Huacachina). */
export function DunaOasisIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M16 168 C52 128 100 120 148 150" />
      <path d="M108 176 C136 162 164 158 188 160" />
      <path d="M212 163 C222 165 232 168 240 172" />
      <path d="M40 204 C72 190 136 190 168 204 C136 218 72 218 40 204 Z" />
      <path d="M200 200 C202 164 196 132 184 108" />
      <path d="M184 108 C168 92 148 92 136 104" />
      <path d="M184 108 C200 92 220 92 232 104" />
      <path d="M184 108 C176 88 160 76 144 76" />
      <path d="M184 108 C192 88 208 76 224 76" />
    </Base>
  );
}

/** Llama de perfil, línea continua. */
export function LlamaIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M62 96 C56 92 56 82 62 78 L76 68 L78 40 L90 62 L98 42 L102 66 C108 72 110 80 108 90 L108 128 C108 134 112 138 118 138 L190 138 C206 138 216 150 216 166 C216 176 208 182 198 182 L110 182 C96 182 88 172 88 160 L88 104 C88 98 84 96 78 96 Z" />
      <path d="M112 182 V222" />
      <path d="M132 182 V222" />
      <path d="M176 182 V222" />
      <path d="M196 182 V222" />
      <path d="M214 148 C224 146 230 154 228 162" />
      <circle cx="86" cy="80" r="6" fill="currentColor" stroke="none" />
    </Base>
  );
}
