// Iconos renderizados en el servidor para pasarlos como nodos a componentes de cliente.
// Así Phosphor no entra en el JS de la página (cada icono trae sus 6 pesos).
// Importar SOLO desde Server Components.
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import Icon from "./ui/Icon";

export const contactIcons = {
  mapPin: <Icon icon={MapPinIcon} size={20} />,
  calendar: <Icon icon={CalendarBlankIcon} size={20} />,
  user: <Icon icon={UserIcon} size={20} />,
  caret: <Icon icon={CaretDownIcon} size={18} />,
  whatsapp: <Icon icon={WhatsappLogoIcon} size={20} />,
  check: <Icon icon={CheckCircleIcon} size={20} className="flex-none text-success" />,
  warning: <Icon icon={WarningCircleIcon} size={18} className="flex-none" />,
  minus: <Icon icon={MinusIcon} size={20} />,
  plus: <Icon icon={PlusIcon} size={20} />,
};
export type ContactIcons = typeof contactIcons;

export const headerIcons = {
  menu: <Icon icon={ListIcon} size={22} />,
  close: <Icon icon={XIcon} size={22} />,
  whatsapp: <Icon icon={WhatsappLogoIcon} size={20} />,
};
export type HeaderIcons = typeof headerIcons;

export const arrowIcon = <Icon icon={ArrowRightIcon} size={20} className="btn-arrow" />;
