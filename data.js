var COURSE_DATA = {
  summaries: {
    UF1441: {
      UD1: {
        title: "UD1. Organización de proyectos de obra o montaje de electrificación",
        badge: "UF1441 · Unidad Didáctica 1",
        sections: [
          {
            heading: "1. Instalaciones eléctricas tipo y reglamentación (REBT)",
            points: [
              "<strong>Acometida (ITC-BT-11):</strong> Parte de la red de distribución que alimenta la Caja General de Protección (CGP). Puede ser aérea, subterránea o mixta.",
              "<strong>Instalaciones de enlace (ITC-BT-12 a ITC-BT-16):</strong> Unen la CGP con las instalaciones interiores. Comprenden CGP, Línea General de Alimentación (LGA), elementos para la ubicación de contadores, Derivación Individual (DI), caja para ICP y dispositivos generales de mando y protección.",
              "<strong>Instalaciones interiores (ITC-BT-19 a ITC-BT-27):</strong> Electrificación básica (mínimo 5.750 W a 230 V, circuitos C1 a C5) y elevada (> 9.200 W o > 160 m², circuitos C6 a C12).",
              "<strong>Locales de pública concurrencia y especiales (ITC-BT-28 a ITC-BT-30):</strong> Requieren alumbrado de emergencia (mínimo 1 lux en evacuación durante 1 hora), suministro complementario según aforo y protección contra humedad, corrosión o incendio."
            ]
          },
          {
            heading: "2. Documentación técnica y administrativa (ITC-BT-04)",
            points: [
              "<strong>Memoria Técnica de Diseño (MTD):</strong> Obligatoria para instalaciones pequeñas (ej. viviendas hasta 50 kW, locales de pública concurrencia sin proyecto específico).",
              "<strong>Proyecto Técnico:</strong> Redactado y firmado por técnico titulado competente cuando se superan los límites de la MTD (ej. edificios de viviendas con potencia > 100 kW por CGP, industrias > 20 kW, locales húmedos > 10 kW, alumbrado exterior > 5 kW).",
              "<strong>Certificado de Instalación Eléctrica (CIE):</strong> Documento emitido por el instalador autorizado tras superar las verificaciones previas a la puesta en servicio."
            ]
          },
          {
            heading: "3. Replanteo, rendimientos y calidad en el montaje",
            points: [
              "<strong>Replanteo en obra:</strong> Traslado de las cotas de planos al terreno respetando recorridos rectilíneos, ángulos de giro menores de 45°, alturas reglamentarias de mecanismos y distancias de seguridad respecto a conducciones de agua y gas.",
              "<strong>Gestión de tiempos y recursos:</strong> Cálculo de rendimientos de mano de obra, acopio ordenado de materiales con marcado CE y aplicación de planes de aseguramiento de la calidad."
            ]
          }
        ]
      },
      UD2: {
        title: "UD2. Planificación del montaje de instalaciones eléctricas en edificios",
        badge: "UF1441 · Unidad Didáctica 2",
        sections: [
          {
            heading: "1. Emplazamiento y montaje de las instalaciones de enlace",
            points: [
              "<strong>CGP (ITC-BT-13):</strong> En fachada o límite de propiedad, libre y permanente acceso. En subterránea, dentro de nicho con puerta metálica IK 10 a ≥ 30 cm del suelo (máximo 2 CGP por nicho).",
              "<strong>LGA (ITC-BT-14):</strong> Trazado por zonas comunes lo más corto y rectilíneo posible. Intensidad máxima de 250 A (150 kW a 400 V) por línea y canalización sobredimensionada para ampliar sección un 100 %.",
              "<strong>Centralización de contadores (ITC-BT-16):</strong> Obligatorio en local exclusivo si hay > 16 contadores (hasta 12 plantas). Altura entre 0,25 m y 1,80 m, pasillo frontal mínimo de 1,10 m, puerta con apertura exterior, alumbrado de emergencia (5 lux) y extintor 21B.",
              "<strong>Derivación Individual (ITC-BT-15):</strong> Tubo de diámetro exterior ≥ 32 mm (ampliación 100 %), 1 tubo de reserva por cada 10 DI o fracción, cortafuegos y registros precintables cada 3 plantas y cajas cada 15 m. Sección mínima: 6 mm² (fases, neutro, tierra) y 1,5 mm² (hilo de mando)."
            ]
          },
          {
            heading: "2. Herramientas de planificación: Gantt y PERT",
            points: [
              "<strong>Diagrama de Gantt:</strong> Representación gráfica en barras horizontales que muestra el inicio, duración y solapamiento temporal de cada fase de obra.",
              "<strong>Diagrama PERT:</strong> Red de sucesos y actividades orientada a identificar el <em>camino crítico</em> (secuencia de tareas sin holgura que determina la duración mínima total del proyecto)."
            ]
          },
          {
            heading: "3. Canalizaciones, equipos auxiliares y prevención",
            points: [
              "<strong>Canalizaciones:</strong> Tubos empotrados, en superficie, enterrados, canales protectoras y bandejas perforadas o de rejilla.",
              "<strong>Medios auxiliares y seguridad:</strong> Uso seguro de andamios tubulares, escaleras de tijera aislantes y plataformas elevadoras, manteniendo distancias a partes en tensión y bloqueando circuitos."
            ]
          }
        ]
      },
      UD3: {
        title: "UD3. Medidas, verificaciones y seguridad en las instalaciones",
        badge: "UF1441 · Unidad Didáctica 3",
        sections: [
          {
            heading: "1. Parámetros reglamentarios e instrumentación (ITC-BT-18 y 19)",
            points: [
              "<strong>Resistencia de puesta a tierra:</strong> Debe garantizar que las tensiones de contacto no superen 24 V en locales conductores ni 50 V en el resto. Se mide con <strong>telurómetro</strong> desconectando el borne principal y clavando dos electrodos auxiliares en línea recta.",
              "<strong>Resistencia de aislamiento:</strong> Mínimo <strong>0,5 MΩ</strong> aplicando una tensión de ensayo de <strong>500 V CC</strong> durante 1 minuto con <strong>megóhmetro (Megger)</strong> en tramos de hasta 100 m (sin tensión y con receptores desconectados).",
              "<strong>Otros instrumentos:</strong> Multímetro (tensión, intensidad, continuidad), pinza amperimétrica de fugas, comprobador de diferenciales y analizador de redes."
            ]
          },
          {
            heading: "2. Normativa y Prevención de Riesgos Laborales (PRL)",
            points: [
              "<strong>Marco normativo:</strong> REBT (RD 842/2002), normas UNE/EN/CENELEC y RD 614/2001 sobre riesgo eléctrico (5 reglas de oro para trabajos sin tensión).",
              "<strong>Equipos de Protección:</strong> Protecciones colectivas (barandillas, redes, señalización, bloqueos) y EPI homologados (casco dieléctrico, guantes aislantes, calzado de seguridad, gafas y arnés)."
            ]
          }
        ]
      }
    },

    UF1442: {
      UD1: {
        title: "UD1. Representación y simbología de las instalaciones eléctricas",
        badge: "UF1442 · Unidad Didáctica 1",
        sections: [
          {
            heading: "1. Emplazamiento y replanteo de instalaciones",
            points: [
              "<strong>Fases de montaje:</strong> Replanteo sobre paramentos, apertura de rozas o fijación de canalizaciones, tendido de conductores con guía pasacables sin cruzamientos, conexionado y verificación.",
              "<strong>Prescripciones de trazado:</strong> Recorridos horizontales y verticales paralelos a aristas de paredes, cajas de derivación registrables y respeto de volúmenes de protección en cuartos de baño (ITC-BT-27)."
            ]
          },
          {
            heading: "2. Normalización y simbología eléctrica (UNE-EN 60617)",
            points: [
              "<strong>Organismos de normalización:</strong> UNE (España), CENELEC (Europa) e IEC (Internacional).",
              "<strong>Tipos de esquemas:</strong> Esquema unifilar (representa varios conductores con un único trazo y marcas oblicuas indicando su número), esquema multifilar (representa cada conductor individualmente), plano de emplazamiento y esquema topográfico."
            ]
          }
        ]
      },
      UD2: {
        title: "UD2. Montaje de instalaciones eléctricas en edificios de viviendas",
        badge: "UF1442 · Unidad Didáctica 2",
        sections: [
          {
            heading: "1. Cálculos eléctricos y caídas de tensión máximas",
            points: [
              "<strong>Caídas de tensión reglamentarias:</strong> LGA con centralización total: <strong>0,5 %</strong> (1 % con centralización parcial); Derivación Individual con contadores totalmente concentrados: <strong>1 %</strong> (0,5 % si es centralización parcial y 1,5 % para un único usuario); Instalación interior de vivienda: <strong>3 %</strong> (5 % en industrias para fuerza y 3 % para alumbrado).",
              "<strong>Criterios de cálculo de sección:</strong> Se selecciona la sección mayor resultante de comprobar la intensidad máxima admisible (calentamiento), la caída de tensión máxima y la intensidad de cortocircuito."
            ]
          },
          {
            heading: "2. Puesta a tierra, iluminación y verificaciones (UNE 20460-6-61)",
            points: [
              "<strong>Código de colores:</strong> Fases en negro, marrón y gris; neutro en azul claro; conductor de protección (PE) en verde-amarillo.",
              "<strong>Verificación inicial:</strong> Inspección visual seguida de ensayos de continuidad de conductores de protección, resistencia de aislamiento, protección por separación de circuitos, resistencia de tierra y disparo de interruptores diferenciales."
            ]
          }
        ]
      },
      UD3: {
        title: "UD3. Montaje de instalaciones de edificios comerciales e industrias",
        badge: "UF1442 · Unidad Didáctica 3",
        sections: [
          {
            heading: "1. Suministros, compensación de reactiva e iluminación",
            points: [
Usa el código con precaución.
"Compensación del factor de potencia: Instalación de baterías de condensadores automáticas o fijas para reducir la energía reactiva inductiva, evitar penalizaciones tarifarias y liberar capacidad en transformadores y líneas.",
"Iluminación comercial e industrial: Selección de luminarias según flujo luminoso (lúmenes), iluminancia (lux), índice de reproducción cromática (IRC/Ra) y grado de protección IP/IK."
]
},
{
heading: "2. Canalizaciones industriales, pruebas EN 61557 y diagnóstico",
points: [
"Canalizaciones: Bandejas metálicas (con continuidad equipotencial puesta a tierra), tubos de acero o PVC rígido y canalizaciones eléctricas prefabricadas.",
"Equipos de ensayo (EN 61557): Comprobación de impedancia de bucle de defecto, tiempo e intensidad de disparo de diferenciales, secuencia de fases y elaboración del protocolo de control de calidad."
]
}
]
}
},
UF1443: {
UD1: {
title: "UD1. Planificación del montaje de instalaciones eléctricas tipo",
badge: "UF1443 · Unidad Didáctica 1",
sections: [
{
heading: "1. Planning, rendimientos y replanteo de obra",
points: [
"Parámetros básicos: Coste, tiempo y satisfacción del cliente, clasificando los proyectos según la matriz Riesgo/Valor.",
"Unidades de obra y rendimientos: Definición mediante epígrafe, medición, cubicación, precio unitario y desglose de tiempos de mano de obra (ejecución, acopio, transporte y espera).",
"Replanteo: Traslado al terreno de planos y esquemas (UNE-EN 60617-2), verificando interferencias con fontanería, solar térmica, PCI, telecomunicaciones, ascensores y fotovoltaica mediante medidor láser, nivelador y detector de metales."
]
},
{
heading: "2. Recursos, herramientas de programación e informes",
points: [
"Diagramas Gantt y PERT: Control de fechas, asignación y nivelación de recursos (fija, variable o combinada) y determinación del camino crítico (tiempos optimista, pesimista y más probable).",
"Informes y certificaciones: Visitas de obra, Libro de Órdenes, precios contradictorios, certificaciones de obra e informes de contingencias (encabezado, objeto, antecedentes, desarrollo, conclusiones y anexos)."
]
},
{
heading: "3. Plan de Calidad y Norma UNE 66916",
points: [
"Ciclo PDCA y costes: Planificar, Ejecutar, Comprobar y Actualizar. Diferenciación entre costes de calidad (evaluación/inspección y prevención — regla 1-10-100) y costes de no calidad (internos y externos).",
"Documentación ISO 9000: Política de calidad, Manual de calidad, Procedimientos obligatorios, Procesos, Instrucciones de trabajo y Registros."
]
}
]
},
UD2: {
title: "UD2. Supervisión del montaje de instalaciones eléctricas de interior en edificio de viviendas",
badge: "UF1443 · Unidad Didáctica 2",
sections: [
{
heading: "1. Supervisión de instalaciones de enlace y protecciones (REBT)",
points: [
"Acometidas y CGP (ITC-BT-11 y 13): Tipos de esquemas (CGP-7, 9, 10, 11), CGPM para unifamiliares (IP43, IK09) y BTV para potencias > 320 kW.",
"LGA, DI y Contadores (ITC-BT-14 a 16): Coeficientes de simultaneidad en edificios, cables RZ1-K (AS) 0,6/1 kV, canaladuras de DI, contadores tipos A, B y BCAR y requisitos del local de contadores.",
"ICP, DGMP y circuitos interiores (ITC-BT-17 a 27): Electrificación básica (5.750 W, C1-C5) y elevada (9.200 W, C6-C12), limitadores de sobretensión (categorías I-IV) y volúmenes de protección 0, 1, 2 y 3 en baños."
]
},
{
heading: "2. Puntos de control, parámetros y diagnóstico de averías",
points: [
"Verificaciones e inspecciones (ITC-BT-05): Verificación inicial por instalador autorizado e inspección por OCA (resultado favorable, condicionada o negativa). Clasificación de defectos en muy graves, graves y leves.",
"Técnicas de diagnóstico: Examen visual, continuidad de conductores de protección, resistencia de tierra (telurómetro), aislamiento (megóhmetro a 500 V CC), comprobación de diferenciales y termografía infrarroja (emisividad, reflexión y conductividad térmica)."
]
}
]
},
UD3: {
title: "UD3. Medidas de prevención de riesgos en las operaciones de montaje",
badge: "UF1443 · Unidad Didáctica 3",
sections: [
{
heading: "1. Evaluación de riesgos y riesgos específicos (LPRL y RD 614/2001)",
points: [
"Matriz de priorización: Combinación de Probabilidad (Baja, Media, Alta) y Consecuencias (Ligeramente dañino, Dañino, Extremadamente dañino) obteniendo riesgos Trivial, Tolerable, Moderado, Importante e Intolerable.",
"Efectos de la corriente en el cuerpo humano: Percepción (1-3 mA), tetanización muscular (10 mA), paro respiratorio (25-30 mA) y fibrilación ventricular (60-75 mA)."
]
},
{
heading: "2. Protecciones colectivas, EPI y trabajos sin/con tensión",
points: [
"Las 5 Reglas de Oro: 1) Desconectar, 2) Prevenir realimentación, 3) Verificar ausencia de tensión, 4) Poner a tierra y en cortocircuito, 5) Proteger frente a elementos próximos en tensión y señalizar.",
"Protección colectiva y EPI: Prioridad de protección colectiva (redes S, T, V, U; andamios; señalización rojo/amarillo/azul/verde; extintores según clase de fuego A, B, C, D) y EPI dieléctricos (casco, guantes clase 00/0, banqueta aislante, calzado aislante y arnés)."
]
},
{
heading: "3. Investigación de accidentes",
points: [
"Procedimiento: Toma inmediata de datos in situ (evidencias físicas, testigos, entrevistas individuales y documentación previa) y análisis causal mediante Árbol de Causas y Árbol de Fallos y Errores para implantar medidas preventivas."
]
}
]
}
}
},
questions: [
// UF1441 - UD1 (10 preguntas)
{ id: "UF1441_UD1_1", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Cuál es la parte de la instalación de la red de distribución que alimenta la caja o cajas generales de protección?", options: ["Línea General de Alimentación (LGA).", "Acometida.", "Derivación Individual (DI).", "Instalación de enlace."], correctIndex: 1 },
{ id: "UF1441_UD1_2", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Qué grado de electrificación corresponde a una vivienda cuya superficie útil es superior a 160 m² o cuya previsión de potencia supera los 9.200 W?", options: ["Electrificación básica.", "Electrificación mínima.", "Electrificación elevada.", "Electrificación especial."], correctIndex: 2 },
{ id: "UF1441_UD1_3", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "En locales de pública concurrencia, ¿cuál es la iluminancia horizontal mínima que debe proporcionar el alumbrado de evacuación en el eje de los pasos principales?", options: ["0,5 lux.", "1 lux.", "5 lux.", "15 lux."], correctIndex: 1 },
{ id: "UF1441_UD1_4", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "Según la ITC-BT-04, ¿qué documento técnico requiere una instalación eléctrica en un local húmedo con una potencia prevista de 12 kW?", options: ["Únicamente Memoria Técnica de Diseño (MTD).", "Proyecto técnico redactado y firmado por técnico titulado competente.", "Solo el Certificado de Instalación Eléctrica.", "No requiere documentación previa."], correctIndex: 1 },
{ id: "UF1441_UD1_5", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "Durante el replanteo de una instalación de enlace, ¿qué ángulo de giro máximo se recomienda no superar en los cambios de dirección de las canalizaciones?", options: ["90°.", "60°.", "45°.", "30°."], correctIndex: 2 },
{ id: "UF1441_UD1_6", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Qué diferencia principal existe entre un presupuesto de ejecución material (PEM) y el presupuesto de contrata?", options: ["El PEM incluye el IVA y el beneficio industrial.", "El presupuesto de contrata suma al PEM los gastos generales, el beneficio industrial y los impuestos aplicables.", "Son exactamente iguales en todos los proyectos.", "El PEM solo incluye la mano de obra."], correctIndex: 1 },
{ id: "UF1441_UD1_7", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Qué indica el marcado CE en los materiales y equipos eléctricos utilizados en el montaje?", options: ["Que han sido fabricados exclusivamente en España.", "Que cumplen los requisitos esenciales de seguridad establecidos en las directivas comunitarias aplicables.", "Que tienen una garantía comercial de 10 años.", "Que solo pueden instalarse en alta tensión."], correctIndex: 1 },
{ id: "UF1441_UD1_8", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Qué elemento de la instalación interior de una vivienda tiene por misión proteger contra contactos indirectos y derivaciones a tierra?", options: ["Interruptor de Control de Potencia (ICP).", "Interruptor General Automático (IGA).", "Interruptor Diferencial (ID).", "Pequeño Interruptor Automático (PIA)."], correctIndex: 2 },
{ id: "UF1441_UD1_9", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "En un edificio de viviendas, ¿cuál es la previsión de carga mínima que debe considerarse para cada vivienda con grado de electrificación básica?", options: ["3.450 W.", "5.750 W.", "7.360 W.", "9.200 W."], correctIndex: 1 },
{ id: "UF1441_UD1_10", uf: "UF1441", unit: "UD1", unitTitle: "Organización de proyectos de obra o montaje", question: "¿Qué documento contiene las condiciones técnicas, administrativas y económicas que regulan la ejecución de una obra eléctrica?", options: ["Pliego de Condiciones.", "Estado de Mediciones.", "Esquema Unifilar.", "Certificado de Dirección de Obra."], correctIndex: 0 },
// UF1441 - UD2 (10 preguntas)
{ id: "UF1441_UD2_1", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "Cuando la acometida es subterránea, ¿a qué altura mínima respecto al suelo debe quedar la parte inferior de la puerta de la Caja General de Protección (CGP)?", options: ["10 cm.", "30 cm.", "100 cm.", "300 cm."], correctIndex: 1 },
{ id: "UF1441_UD2_2", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Cuál es la intensidad máxima admisible por cada Línea General de Alimentación (LGA) que alimenta una centralización de contadores?", options: ["160 A.", "200 A.", "250 A.", "400 A."], correctIndex: 2 },
{ id: "UF1441_UD2_3", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "En un edificio de hasta 12 plantas, ¿a partir de qué número de contadores es obligatorio instalar la concentración en un local dedicado exclusivamente a este fin?", options: ["Más de 8 contadores.", "Más de 12 contadores.", "Más de 16 contadores.", "Más de 24 contadores."], correctIndex: 2 },
{ id: "UF1441_UD2_4", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Qué altura máxima respecto al suelo puede alcanzar el cuadrante de lectura del contador situado más alto en una centralización?", options: ["1,50 m.", "1,80 m.", "2,00 m.", "2,30 m."], correctIndex: 1 },
{ id: "UF1441_UD2_5", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Cuántos tubos de reserva deben preverse en la canalización de Derivaciones Individuales de un edificio con 25 viviendas?", options: ["1 tubo de reserva.", "2 tubos de reserva.", "3 tubos de reserva.", "5 tubos de reserva."], correctIndex: 2 },
{ id: "UF1441_UD2_6", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "En tramos verticales de edificios de más de 3 plantas, ¿cada cuántas plantas deben instalarse elementos cortafuegos y tapas de registro precintables en la canaladura de las DI?", options: ["Cada planta.", "Cada 2 plantas.", "Cada 3 plantas.", "Cada 5 plantas."], correctIndex: 2 },
{ id: "UF1441_UD2_7", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Cuál es la sección mínima reglamentaria de los conductores de fase, neutro y protección de una Derivación Individual?", options: ["2,5 mm².", "4 mm².", "6 mm².", "10 mm²."], correctIndex: 2 },
{ id: "UF1441_UD2_8", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "En la planificación mediante diagrama PERT, ¿cómo se denomina la secuencia de actividades cuya holgura total es nula?", options: ["Ruta alternativa.", "Camino crítico.", "Actividad ficticia.", "Suceso inicial."], correctIndex: 1 },
{ id: "UF1441_UD2_9", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Qué anchura mínima de pasillo libre debe dejarse frente a la parte más saliente de una concentración de contadores?", options: ["0,70 m.", "0,90 m.", "1,10 m.", "1,50 m."], correctIndex: 2 },
{ id: "UF1441_UD2_10", uf: "UF1441", unit: "UD2", unitTitle: "Planificación del montaje en edificios de viviendas", question: "¿Qué porcentaje de ampliación futura de sección deben permitir las canalizaciones de la LGA y de las Derivaciones Individuales?", options: ["25 %.", "50 %.", "75 %.", "100 %."], correctIndex: 3 },
// UF1441 - UD3 (10 preguntas)
{ id: "UF1441_UD3_1", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Qué instrumento de medida se utiliza específicamente para determinar el valor de la resistencia de puesta a tierra de un edificio?", options: ["Megóhmetro.", "Telurómetro.", "Vatímetro.", "Frecuencímetro."], correctIndex: 1 },
{ id: "UF1441_UD3_2", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "Según la ITC-BT-19, ¿cuál es el valor mínimo admisible de resistencia de aislamiento en una instalación de 230/400 V (tensión nominal ≤ 500 V)?", options: ["0,25 MΩ a 250 V CC.", "0,5 MΩ a 500 V CC.", "1,0 MΩ a 1.000 V CC.", "2,0 MΩ a 500 V CA."], correctIndex: 1 },
{ id: "UF1441_UD3_3", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "Antes de medir la resistencia de aislamiento de una instalación interior, ¿qué operación debe realizarse obligatoriamente?", options: ["Conectar todas las cargas a máxima potencia.", "Dejar la instalación sin tensión, desconectar receptores y cerrar todos los interruptores de mando y protección.", "Puentear el interruptor diferencial con tensión aplicada.", "Desconectar el conductor de tierra del cuadro."], correctIndex: 1 },
{ id: "UF1441_UD3_4", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Cuál es la tensión de contacto límite convencional que no debe superarse en emplazamientos conductores (húmedos)?", options: ["12 V.", "24 V.", "50 V.", "230 V."], correctIndex: 1 },
{ id: "UF1441_UD3_5", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Cómo se conectan las pinzas de un megóhmetro para medir el aislamiento respecto a tierra de un circuito?", options: ["Con la instalación en carga y entre fase y neutro.", "Uniendo todos los conductores activos entre sí (polo negativo) y midiendo respecto al conductor de protección (polo positivo).", "En serie con el interruptor general automático.", "Directamente sobre las picas auxiliares clavadas en el terreno."], correctIndex: 1 },
{ id: "UF1441_UD3_6", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Cuál es la primera de las cinco reglas de oro para realizar trabajos eléctricos sin tensión (RD 614/2001)?", options: ["Verificar la ausencia de tensión.", "Poner a tierra y en cortocircuito.", "Desconectar con corte visible o efectivo todas las fuentes de tensión.", "Señalizar la zona de trabajo."], correctIndex: 2 },
{ id: "UF1441_UD3_7", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Qué longitud máxima de canalización se establece como referencia antes de fraccionar una instalación para medir su resistencia de aislamiento?", options: ["25 metros.", "50 metros.", "100 metros.", "250 metros."], correctIndex: 2 },
{ id: "UF1441_UD3_8", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "En la medición de puesta a tierra con telurómetro de tres terminales, ¿cómo deben disponerse los dos electrodos auxiliares respecto a la toma de tierra principal?", options: ["Formando un triángulo equilátero de 1 m de lado.", "En línea recta, situando el electrodo de tensión en posición intermedia entre la toma de tierra y el electrodo de corriente.", "Clavados juntos a menos de 10 cm de la arqueta.", "En paralelo y sumergidos en agua."], correctIndex: 1 },
{ id: "UF1441_UD3_9", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Qué tipo de protección tiene prioridad legal frente a los Equipos de Protección Individual (EPI)?", options: ["La protección colectiva.", "La vigilancia de la salud.", "El seguro de responsabilidad civil.", "La señalización acústica."], correctIndex: 0 },
{ id: "UF1441_UD3_10", uf: "UF1441", unit: "UD3", unitTitle: "Medidas, verificaciones y seguridad", question: "¿Qué instrumento permite detectar pequeñas corrientes de fuga a tierra sin necesidad de interrumpir el suministro ni abrir el circuito?", options: ["Luxómetro.", "Pinza amperimétrica de fugas.", "Tacómetro.", "Ohmetro de baja resistencia."], correctIndex: 1 },
// UF1442 - UD1 (10 preguntas)
{ id: "UF1442_UD1_1", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué norma internacional y europea establece los símbolos gráficos normalizados para esquemas eléctricos?", options: ["UNE-EN 60617.", "UNE-EN 60439.", "ISO 9001.", "ITC-BT-01."], correctIndex: 0 },
{ id: "UF1442_UD1_2", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué tipo de esquema eléctrico representa mediante un solo trazo varios conductores que siguen un mismo recorrido, indicando su número con trazos oblicuos?", options: ["Esquema multifilar.", "Esquema unifilar.", "Esquema desarrollado.", "Plano de situación."], correctIndex: 1 },
{ id: "UF1442_UD1_3", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "Según la ITC-BT-27, en un cuarto de baño, ¿qué volumen comprende el interior de la bañera o plato de ducha?", options: ["Volumen 0.", "Volumen 1.", "Volumen 2.", "Volumen 3."], correctIndex: 0 },
{ id: "UF1442_UD1_4", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué organismo es el encargado de elaborar y aprobar las normas técnicas en España?", options: ["CENELEC.", "IEC.", "UNE (Asociación Española de Normalización).", "IEEE."], correctIndex: 2 },
{ id: "UF1442_UD1_5", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "En la ejecución de canalizaciones empotradas en paredes, ¿cómo deben realizarse las rozas?", options: ["En diagonal para ahorrar longitud de cable.", "Siguiendo recorridos horizontales y verticales paralelos a las aristas de las paredes.", "A menos de 5 cm del suelo en cualquier estancia.", "Atravesando pilares estructurales sin tubo."], correctIndex: 1 },
{ id: "UF1442_UD1_6", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué plano muestra la ubicación exacta de los mecanismos, luminarias y trazado de tubos sobre la planta arquitectónica de una vivienda?", options: ["Esquema funcional.", "Plano topográfico o de instalación en planta.", "Diagrama de bloques.", "Curva de disparo magnético."], correctIndex: 1 },
{ id: "UF1442_UD1_7", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Para qué se utiliza la guía pasacables durante el tendido de conductores en tubos?", options: ["Para medir la resistencia de aislamiento.", "Para introducir los conductores en el interior de los tubos sin dañar su cubierta aislante ni provocar cruzamientos.", "Para pelar los extremos de los cables.", "Para fijar los tubos a la pared."], correctIndex: 1 },
{ id: "UF1442_UD1_8", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué indican tres trazos oblicuos sobre la línea de un esquema unifilar?", options: ["Que el circuito es de corriente continua.", "Que por esa canalización discurren tres conductores.", "Que la línea tiene tres empalmes.", "Que el tubo es de 32 mm."], correctIndex: 1 },
{ id: "UF1442_UD1_9", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "¿Qué herramienta debe emplearse para realizar conexiones en el interior de cuadros eléctricos con riesgo de contacto accidental?", options: ["Destornilladores y alicates con aislamiento homologado hasta 1.000 V.", "Herramientas metálicas sin recubrimiento.", "Llave inglesa convencional.", "Cúter metálico."], correctIndex: 0 },
{ id: "UF1442_UD1_10", uf: "UF1442", unit: "UD1", unitTitle: "Representación y simbología eléctrica", question: "En los esquemas eléctricos normalizados, ¿con qué letras se identifica habitualmente un interruptor automático magnetotérmico o dispositivo de protección?", options: ["M.", "Q o F.", "H.", "G."], correctIndex: 1 },
// UF1442 - UD2 (10 preguntas)
{ id: "UF1442_UD2_1", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Cuál es la caída de tensión máxima admisible en una Línea General de Alimentación (LGA) destinada a contadores totalmente centralizados?", options: ["0,5 %.", "1 %.", "1,5 %.", "3 %."], correctIndex: 0 },
{ id: "UF1442_UD2_2", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Cuál es la caída de tensión máxima admisible en una Derivación Individual (DI) cuando los contadores están totalmente concentrados?", options: ["0,5 %.", "1 %.", "1,5 %.", "3 %."], correctIndex: 1 },
{ id: "UF1442_UD2_3", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "Según el código de colores normalizado del REBT, ¿qué colores identifican respectivamente al conductor neutro y al conductor de protección?", options: ["Negro y marrón.", "Azul claro y verde-amarillo.", "Gris y rojo.", "Azul claro y negro."], correctIndex: 1 },
{ id: "UF1442_UD2_4", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Cuál es la sección mínima de los conductores de cobre de una Línea General de Alimentación (LGA)?", options: ["6 mm².", "10 mm².", "16 mm².", "25 mm²."], correctIndex: 1 },
{ id: "UF1442_UD2_5", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "En una centralización de contadores, ¿dónde se sitúa el Interruptor General de Maniobra?", options: ["En el interior de cada vivienda.", "Entre la Línea General de Alimentación y el embarrado general de la concentración.", "A la salida de cada contador.", "En la arqueta de acometida."], correctIndex: 1 },
{ id: "UF1442_UD2_6", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Qué calibre mínimo debe tener el Interruptor General de Maniobra de una centralización de contadores cuya potencia prevista sea de 120 kW?", options: ["100 A.", "160 A.", "250 A.", "400 A."], correctIndex: 2 },
{ id: "UF1442_UD2_7", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Qué tres criterios técnicos deben comprobarse para calcular la sección reglamentaria de un conductor eléctrico?", options: ["Color, marca y precio.", "Intensidad máxima admisible (calentamiento), caída de tensión máxima e intensidad de cortocircuito.", "Longitud, peso y rigidez dieléctrica.", "Frecuencia, factor de potencia y temperatura ambiente exclusivamente."], correctIndex: 1 },
{ id: "UF1442_UD2_8", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "En la instalación interior de una vivienda, ¿cuál es la caída de tensión máxima permitida desde el origen de la instalación interior hasta cualquier punto de utilización?", options: ["1 %.", "1,5 %.", "3 %.", "5 %."], correctIndex: 2 },
{ id: "UF1442_UD2_9", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "¿Cuál es la sección mínima reglamentaria para el hilo de mando de color rojo instalado en cada Derivación Individual?", options: ["1 mm².", "1,5 mm².", "2,5 mm².", "6 mm²."], correctIndex: 1 },
{ id: "UF1442_UD2_10", uf: "UF1442", unit: "UD2", unitTitle: "Montaje en edificios de viviendas", question: "Según la norma UNE 20460-6-61, ¿qué operación debe realizarse siempre antes de los ensayos eléctricos en la verificación inicial de una instalación?", options: ["La puesta en servicio definitiva.", "La inspección visual de toda la instalación.", "El precintado de los contadores por la compañía.", "La medición de armónicos en carga."], correctIndex: 1 },
// UF1442 - UD3 (10 preguntas)
{ id: "UF1442_UD3_1", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué equipo se instala en instalaciones comerciales e industriales para compensar la energía reactiva inductiva y mejorar el factor de potencia?", options: ["Un autotransformador de arranque.", "Una batería de condensadores.", "Un relé térmico diferencial.", "Un limitador de sobretensiones transitorias."], correctIndex: 1 },
{ id: "UF1442_UD3_2", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "En instalaciones industriales alimentadas directamente desde un centro de transformación propio, ¿cuál es la caída de tensión máxima admisible para circuitos de fuerza?", options: ["1,5 %.", "3 %.", "4,5 %.", "5 %."], correctIndex: 3 },
{ id: "UF1442_UD3_3", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué requisito de seguridad es obligatorio al instalar bandejas metálicas portacables en una nave industrial?", options: ["Pintarlas siempre de color rojo.", "Asegurar la continuidad eléctrica entre tramos y conectarlas a la red de puesta a tierra.", "Instalarlas exclusivamente a ras de suelo.", "Utilizar únicamente conductores desnudos en su interior."], correctIndex: 1 },
{ id: "UF1442_UD3_4", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué magnitud luminotécnica mide el nivel de iluminación que incide sobre una superficie de trabajo y se expresa en lux?", options: ["Flujo luminoso.", "Intensidad luminosa.", "Iluminancia.", "Luminancia."], correctIndex: 2 },
{ id: "UF1442_UD3_5", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué norma europea establece los requisitos que deben cumplir los equipos de ensayo y medida utilizados para verificar la seguridad eléctrica en baja tensión?", options: ["EN 61557.", "EN 50110.", "ISO 14001.", "ITC-BT-02."], correctIndex: 0 },
{ id: "UF1442_UD3_6", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "En la medición de la resistencia de puesta a tierra sin tensión mediante el método de caída de tensión con picas en línea recta, ¿a qué porcentaje de la distancia total respecto al electrodo principal suele colocarse la sonda intermedia de tensión?", options: ["Al 10 %.", "Al 25 %.", "Al 62 %.", "Al 95 %."], correctIndex: 2 },
{ id: "UF1442_UD3_7", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Para qué sirve la medición de la impedancia del bucle de defecto en una instalación con esquema TN o TT?", options: ["Para comprobar el consumo mensual en kWh.", "Para verificar que la corriente de defecto es suficiente para provocar el disparo de los dispositivos de protección en el tiempo reglamentario.", "Para medir el nivel de ruido de los contactores.", "Para ajustar el reloj horario del alumbrado."], correctIndex: 1 },
{ id: "UF1442_UD3_8", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué indica la primera cifra del código IP (por ejemplo, el 6 en IP65) de una envolvente o luminaria industrial?", options: ["Protección contra impactos mecánicos.", "Protección contra la penetración de cuerpos sólidos y polvo.", "Protección contra el fuego.", "Resistencia a la corrosión química."], correctIndex: 1 },
{ id: "UF1442_UD3_9", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "En un local comercial o industrial con receptores trifásicos equilibrados y monofásicos, ¿por qué es fundamental realizar un correcto equilibrado de cargas entre las tres fases?", options: ["Para reducir la corriente que circula por el conductor neutro y evitar caídas de tensión desiguales y sobrecargas en una fase.", "Para aumentar el consumo de energía reactiva.", "Para eliminar la necesidad de interruptor diferencial.", "Para poder reducir la sección del conductor de tierra a 1,5 mm²."], correctIndex: 0 },
{ id: "UF1442_UD3_10", uf: "UF1442", unit: "UD3", unitTitle: "Montaje en edificios comerciales e industrias", question: "¿Qué debe comprobarse en el ensayo de funcionamiento de un interruptor diferencial de sensibilidad 30 mA?", options: ["Que no dispare nunca por debajo de 100 mA.", "Que dispare a una intensidad igual o inferior a su sensibilidad nominal (30 mA) y dentro del tiempo límite establecido por la norma.", "Que soporte una tensión continua de 1.000 V sin abrir el circuito.", "Que desconecte únicamente el conductor de protección."], correctIndex: 1 },
// UF1443 - UD1 (10 preguntas - opciones redistribuidas y redacción optimizada)
{ id: "UF1443_UD1_1", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Cuál de los siguientes requisitos debe cumplir la planificación de un proyecto de instalación eléctrica?", options: ["Que no esté definida en el tiempo.", "Que sea concreta.", "Que sea una secuencia de metas ideales sin plazos.", "Que describa únicamente el objetivo final."], correctIndex: 1 },
{ id: "UF1443_UD1_2", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Cuál de estos actores no puede considerarse un cliente externo del proyecto?", options: ["El propietario del inmueble.", "El inversor económico.", "El director de obra de la propia empresa instaladora.", "La entidad financiera."], correctIndex: 2 },
{ id: "UF1443_UD1_3", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Qué herramientas específicas son necesarias para realizar el replanteo geométrico en obra?", options: ["Equipos de Protección Individual.", "Equipos de Protección Colectiva.", "Pinza amperimétrica y telurómetro.", "Medidor láser o electrónico y nivelador."], correctIndex: 3 },
{ id: "UF1443_UD1_4", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "Los mecanismos eléctricos y tomas de corriente se pueden clasificar principalmente en función de…", options: ["Su número de polos o fases y su forma de instalación (empotrada o superficie).", "Su intensidad nominal de pico.", "Su tensión de paso uniforme.", "La escala de medición que emplean."], correctIndex: 0 },
{ id: "UF1443_UD1_5", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Cómo se define técnicamente un pulsador en una instalación eléctrica?", options: ["Un aparato de protección frente a contactos indirectos.", "Un mecanismo eléctrico que cierra o abre un circuito momentáneamente mientras se mantiene accionado.", "Un aparato de medida de diferencia de potencial.", "Un dispositivo de corte omnipolar permanente."], correctIndex: 1 },
{ id: "UF1443_UD1_6", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Qué medida adecuada permite reducir el tiempo necesario para ejecutar una instalación eléctrica sin comprometer el resultado?", options: ["Dejar de ejecutar ciertas partes secundarias de la instalación.", "Reducir la calidad de los subprocesos.", "Asignar mayores recursos de maquinaria y personal cualificado.", "Disminuir las verificaciones finales."], correctIndex: 2 },
{ id: "UF1443_UD1_7", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Cuál es la función principal de las certificaciones de obra?", options: ["Sustituir al Certificado de Instalación Eléctrica (CIE).", "Registrar únicamente las horas extra de los operarios.", "Validar el marcado CE de los cuadros eléctricos.", "Medir y valorar periódicamente los trabajos ejecutados en obras de cierta envergadura."], correctIndex: 3 },
{ id: "UF1443_UD1_8", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "Dentro de un plan de calidad, ¿cómo se denominan las necesidades formuladas directamente por el cliente?", options: ["Explícitas.", "Implícitas.", "Latentes.", "Reglamentarias."], correctIndex: 0 },
{ id: "UF1443_UD1_9", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "¿Cómo se clasifican los costes directos de la calidad (conformidad) en la gestión de proyectos?", options: ["Costes directos y costes alternativos.", "Costes de prevención y costes de evaluación o inspección.", "Costes de ejecución y costes de planificación.", "Costes específicos y costes comunes."], correctIndex: 1 },
{ id: "UF1443_UD1_10", uf: "UF1443", unit: "UD1", unitTitle: "Planificación del montaje de instalaciones eléctricas tipo", question: "En un sistema de gestión de calidad, ¿cuál de los siguientes conceptos NO se considera un coste de fallo externo?", options: ["Los gastos de garantía posventa.", "La liquidación de reclamaciones de clientes.", "El mantenimiento preventivo del propio sistema de calidad.", "La gestión de materiales devueltos por el cliente."], correctIndex: 2 },
// UF1443 - UD2 (10 preguntas - opciones redistribuidas)
{ id: "UF1443_UD2_1", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Cómo se denominan las normas técnicas que desarrollan cada parte específica del Reglamento Electrotécnico para la Baja Tensión (REBT)?", options: ["Instrucciones Complementarias de Instalación.", "Normas Complementarias de Interpretación.", "Normas Comunes de Uso.", "Instrucciones Técnicas Complementarias (ITC)."], correctIndex: 3 },
{ id: "UF1443_UD2_2", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "Según la ITC-BT-11, ¿qué tipos básicos de acometida existen según su trazado?", options: ["Aérea, subterránea y mixta.", "Bipolar y tripolar.", "De polos invertidos y de polos directos.", "Exclusivamente en fachada."], correctIndex: 0 },
{ id: "UF1443_UD2_3", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "Para el esquema de suministro a un único usuario, ¿cuál es la caída de tensión máxima autorizada en la Derivación Individual?", options: ["0,5 %.", "1,5 %.", "3,0 %.", "4,5 %."], correctIndex: 1 },
{ id: "UF1443_UD2_4", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Desde qué elemento de la instalación de enlace parte la Línea General de Alimentación (LGA)?", options: ["Desde el contador individual.", "Desde la red de distribución directamente.", "Desde la Caja General de Protección (CGP).", "Desde el Interruptor General Automático (IGA)."], correctIndex: 2 },
{ id: "UF1443_UD2_5", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Cuál de los siguientes dispositivos NO forma parte de la Derivación Individual?", options: ["El conductor neutro.", "El conductor de protección.", "El hilo de mando.", "El Interruptor de Control de Potencia (ICP)."], correctIndex: 3 },
{ id: "UF1443_UD2_6", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "Para el control reglamentario previo a la puesta en servicio de una instalación, ¿qué actuación realiza el Instalador Autorizado según la ITC-BT-05?", options: ["Las verificaciones previas a la puesta en servicio.", "Las inspecciones periódicas oficiales de OCA.", "La auditoría energética anual.", "La calibración de transformadores de media tensión."], correctIndex: 0 },
{ id: "UF1443_UD2_7", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Cuál de los siguientes parámetros eléctricos caracteriza principalmente la selección de un fusible?", options: ["Frecuencia de pico.", "Intensidad nominal y poder de corte.", "Estabilidad ante sobretensiones atmosféricas.", "Rizado de la corriente continua."], correctIndex: 1 },
{ id: "UF1443_UD2_8", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "Entre las causas más habituales de deterioro en instalaciones eléctricas, ¿cuál se produce por un ataque químico o electroquímico del entorno?", options: ["Sobrecarga térmica.", "Desgaste mecánico.", "Corrosión.", "Defecto de aislamiento por sobretensión."], correctIndex: 2 },
{ id: "UF1443_UD2_9", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Qué técnica de diagnóstico debe aplicarse siempre en primer lugar ante una avería o verificación?", options: ["La termografía infrarroja.", "La medición de impedancia de bucle.", "El análisis de armónicos.", "El examen o inspección visual."], correctIndex: 3 },
{ id: "UF1443_UD2_10", uf: "UF1443", unit: "UD2", unitTitle: "Supervisión del montaje en edificio de viviendas", question: "¿Cuál de las siguientes situaciones constituye una de las averías de origen interno más frecuentes en cuadros y mecanismos?", options: ["Falsos contactos por apriete deficiente de bornes.", "Variaciones de frecuencia de la red pública.", "Corte programado de la compañía distribuidora.", "Descargas atmosféricas directas en subestación."], correctIndex: 0 },
// UF1443 - UD3 (10 preguntas - opciones redistribuidas y redacción optimizada)
{ id: "UF1443_UD3_1", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Qué documentación obligatoria debe acompañar a toda maquinaria utilizada en obra para acreditar su seguridad?", options: ["Listado de conexiones rápidas.", "Declaración de conformidad CE y manual de instrucciones en castellano.", "Certificado de calibración eléctrica.", "Libro de visitas de la inspección de trabajo."], correctIndex: 1 },
{ id: "UF1443_UD3_2", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Cuál es la ley marco fundamental que regula la seguridad y salud de los trabajadores en España?", options: ["Ley 31/1995, de Prevención de Riesgos Industriales.", "Ley 31/1995, de Prevención de Accidentes Laborales.", "Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales.", "Real Decreto 842/2002, de Seguridad Industrial."], correctIndex: 2 },
{ id: "UF1443_UD3_3", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Cuál es el riesgo específico más grave asociado directamente a los trabajos realizados en altura?", options: ["Quemaduras térmicas.", "Choque eléctrico por contacto indirecto.", "Sobreesfuerzo postural.", "Caídas de personas a distinto nivel."], correctIndex: 3 },
{ id: "UF1443_UD3_4", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Cuál de las siguientes opciones corresponde a una medida de protección colectiva en obra?", options: ["Instalación de barandillas, redes de seguridad e interruptores diferenciales.", "Uso de casco dieléctrico individual.", "Uso de guantes aislantes clase 0.", "Calzado de seguridad con puntera reforzada."], correctIndex: 0 },
{ id: "UF1443_UD3_5", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Cuál de los siguientes esquemas de distribución está reconocido por el REBT para la conexión a tierra?", options: ["TC.", "TT.", "HT.", "GH."], correctIndex: 1 },
{ id: "UF1443_UD3_6", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "Respecto a la banqueta aislante para maniobras en instalaciones eléctricas, ¿qué característica es correcta?", options: ["Debe tener base metálica conductora.", "Es un equipo de protección exclusivo para las manos.", "Su altura y nivel de aislamiento aumentan cuanto mayor es la tensión nominal frente a la que protege.", "Se fabrica a medida según la estatura del operario."], correctIndex: 2 },
{ id: "UF1443_UD3_7", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Qué requisito obligatorio deben cumplir los equipos de trabajo destinados a la elevación de cargas?", options: ["No requieren marcado CE si son de uso interior.", "Pueden superar su límite de carga en maniobras cortas.", "No necesitan indicar su capacidad en equipos pequeños.", "Deben llevar indicada de forma bien visible su carga máxima nominal."], correctIndex: 3 },
{ id: "UF1443_UD3_8", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "Según el RD 614/2001, antes de iniciar trabajos en proximidad de elementos en tensión, ¿qué actuación debe realizarse en primer lugar?", options: ["Un trabajador autorizado o cualificado determinará la viabilidad del trabajo y las medidas de seguridad.", "Se retirarán todas las señales de advertencia.", "Se desconectará la puesta a tierra del edificio.", "Se aumentará la tensión de servicio para estabilizar la línea."], correctIndex: 0 },
{ id: "UF1443_UD3_9", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "En materia de prevención de riesgos laborales, los sucesos no deseados ocurridos en el trabajo se clasifican fundamentalmente en…", options: ["Trabajos manuales y trabajos mecánicos.", "Accidentes (con daños) e incidentes o accidentes blancos (sin daños personales).", "Trabajos en tensión y sin tensión.", "Riesgos triviales y riesgos intolerables."], correctIndex: 1 },
{ id: "UF1443_UD3_10", uf: "UF1443", unit: "UD3", unitTitle: "Prevención de riesgos en el montaje", question: "¿Cuál debe ser el objetivo principal de la investigación de un accidente laboral?", options: ["Sancionar económicamente al operario implicado.", "Cumplir únicamente con el trámite administrativo.", "Identificar las causas raíz del suceso para implantar medidas preventivas y evitar que se repita.", "Sustituir la evaluación inicial de riesgos."], correctIndex: 2 }
]
};
