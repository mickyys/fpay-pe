export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE_PATH}${path}`;

export const PORTAL_LOGIN = "https://fpay.pe/comercios/cuenta/login";
export const PORTAL_FORGOT = "https://fpay.pe/comercios/cuenta/forgot-password";
export const WHATSAPP = "https://wa.link/oiyxeh";
export const MERCHANT_FORM = "https://fpay.cl/comercios/formulario/";
export const INTEGRITY = "https://canaldeintegridad.ines.cl/Fpay/";

export const nav = [
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/tasas", label: "Tasas" },
  { href: "/calculadora", label: "Calculadora" },
  { href: "/comercios/preguntas-frecuentes", label: "Preguntas frecuentes" },
];

export const footerSellers = [
  { href: "/comercios/preguntas-frecuentes", label: "Preguntas frecuentes" },
  { href: "/comercios/terminos-y-condiciones", label: "Términos y condiciones" },
  { href: "/comercios/politica-de-privacidad", label: "Políticas de privacidad" },
  { href: "/comercios/politica-de-cookies", label: "Políticas de cookies" },
  { href: "/tasas", label: "Tasas y comisiones" },
];

export const footerMore = [
  { href: MERCHANT_FORM, label: "Formulario de comercios", external: true },
  { href: INTEGRITY, label: "Canal de integridad", external: true },
  { href: "/docs/Codigo-de-Etica-Digital-Payments-Peru.pdf", label: "Código de ética", external: true },
  { href: "/docs/Politica-de-Diversidad-e-Inclusion-FIF.pdf", label: "Política de diversidad e inclusión", external: true },
  { href: "/docs/Encargados-del-Tratamiento-de-Datos-Personales.pdf", label: "Encargados del tratamiento de datos", external: true },
  { href: "/reclamos", label: "Libro de reclamaciones" },
];

export type FaqTopic = "start" | "account" | "payments";

export const faqs: { q: string; a: string; topic: FaqTopic }[] = [
  { topic: "start", q: "¿Qué es Fpay?", a: "Fpay es la solución digital del Grupo Falabella que busca simplificar la experiencia de cobro y pago para clientes y comercios, juntando todo en un solo lugar." },
  { topic: "start", q: "¿Qué es el portal Fpay?", a: "Es una plataforma web para administrar los saldos de tus ventas en falabella.com. Puedes revisar los saldos de tu cuenta, retirar los pagos de los productos vendidos y adelantar pagos futuros." },
  { topic: "start", q: "¿Cómo creo mi cuenta si vendo en falabella.com?", a: "La cuenta Fpay se crea automáticamente con los datos de la empresa y del representante legal ingresados en el registro para vender en falabella.com. El representante legal recibirá un correo con asunto “Bienvenido a Fpay” desde comercios@fpay.cl; debe presionar “Ingresar” para crear su contraseña y aceptar los Términos y Condiciones." },
  { topic: "account", q: "¿Cómo creo mi clave si el representante legal no recibió el correo?", a: "Puede crearla presionando “Recupera tu contraseña” en la pantalla de ingreso al portal, con el correo del representante legal registrado en Falabella Seller Center." },
  { topic: "payments", q: "¿Cómo agrego una cuenta bancaria?", a: "Selecciona la opción “Retiro” dentro del menú y presiona “Agregar cuenta bancaria”. El RUC/DNI de la cuenta bancaria debe coincidir con el DNI del representante legal o el RUC de la empresa." },
  { topic: "payments", q: "¿Cómo obtengo la liquidación o detalle de mis pagos?", a: "El detalle de tu liquidación está en tu cuenta de Falabella Seller Center, en la sección Finanzas. Puedes acceder desde Falabella Seller Center o desde el enlace “Falabella Seller Center” en el portal Fpay." },
  { topic: "account", q: "¿Cómo puedo modificar mis datos en el portal Fpay?", a: "Contacta al centro de soporte desde el botón “Ayuda” en la parte inferior izquierda del portal, o escribe a través del Formulario de comercios." },
  { topic: "account", q: "¿Cómo puedo cerrar mi cuenta del portal Fpay?", a: "Si cierras tu cuenta Fpay, también se cerrará tu cuenta de Falabella Seller Center, ya que no tendrías dónde abonar tus ventas. Para solicitarlo, ingresa a Falabella Seller Center y presiona “Ayuda”, o contacta al equipo Fpay por el Formulario de comercios o WhatsApp." },
];
