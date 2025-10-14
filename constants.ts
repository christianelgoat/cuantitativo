
import type { InfographicData } from './types';

export const infographicData: InfographicData = [
  {
    title: "Registro de Nuevo Producto",
    observedInteractions: [
      "El 90.5% de los usuarios calificó la tarea con 4 o 5 (fácil/muy fácil), completándola de forma mayormente autónoma.",
    ],
    errors: [
      "Confusión en terminología: Varios usuarios dudaron sobre el significado de campos como \"SKU\" o \"Stock mínimo\".",
      "Incidente técnico: Un usuario reportó un \"pequeño congelamiento\" de la pantalla al hacer clic en el botón de registrar.",
    ],
    positives: [
      "\"No tuve dificultades, todo me resulto completamente fácil, el app es muy amigable.\"",
      "\"Me gusta que sea tan simple y directo, sin tantos botones que confundan.\"",
    ],
    suggestions: [
      "Funcionalidades: Que se pueda añadir imagen de referencia de cada tipo de producto.",
      "Funcionalidades: Colocaría una validación de seguridad para evitar duplicados de productos.",
    ],
  },
  {
    title: "Registro de Movimientos (Entrada/Salida)",
    observedInteractions: [
      "El 85.7% de los usuarios sintió que la acción se guardó de forma clara e inmediata.",
    ],
    errors: [
      "Falta de confirmación: 3 usuarios (14.3%) manifestaron no estar 100% seguros de que el dato se había guardado, sintiendo la necesidad de verificar manualmente.",
      "Ambigüedad: Un usuario no sabía si debía llenar el campo \"observaciones\" y otro dudó sobre el significado exacto del campo \"Cantidad\".",
    ],
    positives: [
      "(Se infiere que la velocidad fue un punto positivo implícito)",
      "\"Es mucho más rápido que anotarlo en mi cuaderno.\"",
    ],
    suggestions: [
      "Feedback visual: \"Necesito una confirmación visual más clara, como un mensaje verde que diga 'Guardado con éxito'.\"",
      "Detalle de información: \"En la parte de ver quisiera saber los ingreso y salidas con mas detalle.\"",
    ],
  },
  {
    title: "Navegación General y Diseño",
    observedInteractions: [
      "Los usuarios navegaron principalmente entre las 3-4 secciones principales para completar las tareas.",
    ],
    errors: [
      "Diseño y UX: La crítica más recurrente. Comentarios como: \"la interfaz se sentía muy básica\", \"el diseño debería mejorar\", \"que las pestañas de cambio estén arriba y no al costado\".",
      "Confusión en Dashboard: Un usuario se confundió con la lógica de \"Sin Stock: 1\" vs \"Stock Bajo: 0\".",
      "Descubrimiento de funciones: Un usuario mencionó que era confuso entender las funciones de botones sin descripción como \"Actualizar Stock\" o \"Solo Alertas\".",
    ],
    positives: [
      "\"Durante la experiencia no tuve ninguna duda.\"",
      "\"No, todo me quedó claro.\"",
      "\"En general la aplicación es muy intuitiva y agradable.\"",
    ],
    suggestions: [
      "Mejoras de Interfaz (UI/UX): Implementar botones de atajo y más indicadores en el dashboard (KPI asociado).",
      "Mejoras de Interfaz (UI/UX): Agregar un filtro o una lupa de búsqueda.",
      "Ayuda y Onboarding: Emplear una guía de usuario o botón de información.",
      "Ayuda y Onboarding: Un pequeño bot que de instrucciones cuando entras por primera vez.",
    ],
  },
];
