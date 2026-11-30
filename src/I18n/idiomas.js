// Idiomas de la tienda y elección automática según el país del visitante
export const IDIOMAS = [
  { codigo: "es", nombre: "Español" },
  { codigo: "fr", nombre: "Français" },
  { codigo: "it", nombre: "Italiano" },
  { codigo: "en", nombre: "English" },
  { codigo: "nl", nombre: "Nederlands" },
  { codigo: "pt", nombre: "Português" },
];

export const esIdioma = (codigo) => IDIOMAS.some((i) => i.codigo === codigo);

const PAISES = {
  es: "ES AD MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ",
  fr: "FR MC SN CI ML BF NE TG BJ GA CG CD GP MQ GF RE YT NC PF",
  it: "IT SM VA",
  en: "GB IE US AU NZ",
  nl: "NL SR AW CW",
  pt: "PT BR AO MZ CV GW ST",
};

// Países con varios idiomas: decide el navegador; si no encaja, el primero de la lista
const PAISES_MIXTOS = {
  BE: ["nl", "fr"],
  CH: ["fr", "it"],
  LU: ["fr"],
  CA: ["en", "fr"],
};

/** Primer idioma del navegador que la tienda tiene, dentro de los permitidos. */
function idiomaDelNavegador(acceptLanguage, permitidos) {
  return acceptLanguage
    .split(",")
    .map((parte) => parte.trim().slice(0, 2).toLowerCase())
    .find((codigo) => permitidos.includes(codigo));
}

/** Orden: elección manual > país (IP) > idioma del navegador > inglés. */
export function elegirIdioma({ elegido, pais, acceptLanguage = "" }) {
  if (esIdioma(elegido)) return elegido;

  const codigoPais = (pais ?? "").toUpperCase();
  const mixto = PAISES_MIXTOS[codigoPais];
  if (mixto) return idiomaDelNavegador(acceptLanguage, mixto) ?? mixto[0];

  for (const [idioma, paises] of Object.entries(PAISES)) {
    if (codigoPais && paises.split(" ").includes(codigoPais)) return idioma;
  }

  return (
    idiomaDelNavegador(
      acceptLanguage,
      IDIOMAS.map((i) => i.codigo),
    ) ?? "en"
  );
}
