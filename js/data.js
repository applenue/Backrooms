const DATA = {
  levels: [
    {
      id: 0,
      name: "The Lobby",
      slug: "level-0",
      class: 0,
      classLabel: "SAFE",
      description: "El Level 0 es el punto de entrada más común para quienes hacen noclip por primera vez. Se presenta como una extensión infinita de oficinas comerciales vacías: moqueta húmeda de color amarillo mostaza, paredes de papel pintado en tonos crema deteriorados, y luz fluorescente que parpadea con una frecuencia que resulta imposible de ignorar. El espacio no tiene techo visible: la iluminación parece emanar directamente del aire.",
      environment: "Oficinas industriales vacías. Moqueta amarillo mostaza. Papel pintado descolorido. Luz fluorescente omnipresente. Temperatura: ~18°C constante. Olor a humedad antigua y plástico caliente.",
      entities: ["Facelings (poco frecuentes)", "Smilers (solo en zonas oscuras)"],
      entryMethods: ["Noclip en espacios físicos con paredes de color amarillo mostaza", "Exposición prolongada a luces fluorescentes de frecuencia 60Hz"],
      exitMethods: ["Noclip inverso en paredes específicas marcadas por humedad", "Encontrar las puertas de madera sin marca documentadas en los registros MEG-07"],
      objects: ["Almond Water (frecuente)", "Ropa abandonada", "Páginas de texto sin coherencia"],
      notes: "Mantente alejado de las zonas oscuras. Si la luz fluorescente deja de parpadear, muévete inmediatamente. El silencio absoluto en el Level 0 es siempre una señal de advertencia. El espacio es teóricamente infinito: no intentes mapear el perímetro.",
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/3/3c/ASYNC_Hallway_teaser.png/revision/latest",
      sketchfab: "f2c4a5ba14754c9eb09a3daeab0b3c0f",
      featuredEntry: true
    },
    {
      id: 1,
      name: "Habitable Zone",
      slug: "level-1",
      class: 1,
      classLabel: "ENCOUNTER",
      description: "Un almacén industrial de dimensiones imposibles. Techos de 30 metros de altura con vigas de acero oxidado. El suelo es de hormigón agrietado y la humedad aquí es perceptiblemente mayor que en el Level 0. Las luces de seguridad de emergencia —siempre en rojo o naranja— son la única fuente de iluminación constante.",
      environment: "Almacén industrial. Hormigón. Vigas de acero. Iluminación de emergencia rojiza. Temperatura variable: 10-25°C. Olor a óxido, humedad y gas industrial.",
      entities: ["Crawlers (frecuentes en oscuridad)", "Facelings (dispersos)", "Hounds (avistados en secciones B y C)"],
      entryMethods: ["Noclip desde Level 0 en zonas de alta humedad", "Descender por escaleras industriales sin destino lógico"],
      exitMethods: ["Montacargas funcionales en pasillo de carga Este", "Noclip a través de puertas de emergencia específicas"],
      objects: ["Almond Water (moderado)", "Herramientas de almacén", "Equipo de seguridad abandonado"],
      notes: "Las luces rojas parpadean antes de la aparición de un Crawler. Si las luces se apagan completamente, permanece inmóvil y en silencio durante al menos tres minutos. Las cajas apiladas no son seguras: el ruido atrae entidades.",
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/1/17/ASYNC_Hallway_Location.jpg/revision/latest",
      sketchfab: "429f3c9ea8024f5e9bb78f6649c7bd26",
      featuredEntry: false
    },
    {
      id: 2,
      name: "Pipe Dreams",
      slug: "level-2",
      class: 2,
      classLabel: "MODERATE DANGER",
      description: "Una serie de túneles de tubería y conductos de ventilación industriales que se extienden en todas las direcciones posibles. El calor aquí es sofocante —entre 35 y 45°C en la mayoría de zonas documentadas— y el sonido constante de vapor y metal en contracción hace imposible escuchar aproximaciones de entidades.",
      environment: "Túneles de tubería. Conductos de ventilación. Temperatura extrema. Vapor constante. Oscuridad casi total salvo por destellos de calor. Olor a metal caliente y aceite de máquina.",
      entities: ["Bursters (peligro crítico en zonas de alta presión)", "Crawlers (muy frecuentes)", "Wretches (avistados en conducciones anchas)"],
      entryMethods: ["Noclip desde Level 1 en zonas de mayor temperatura", "Entrar por rejillas de ventilación específicas del Level 0"],
      exitMethods: ["Válvulas de presión en estado cerrado que generan portales", "Conductos de 60cm de diámetro marcados con pintura azul MEG"],
      objects: ["Almond Water (raro)", "Herramientas mecánicas", "Equipo de protección térmica"],
      notes: "El nivel de hidratación es crítico aquí. Sin Almond Water, la supervivencia máxima documentada es de 8 horas. Los Bursters son impredecibles: si detectas vibración en la tubería, abandona el sector.",
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/8/8d/ASYNC_Maintenance_Hallway.jpg/revision/latest",
      sketchfab: "b5c9fe79d00f41df9b40a8d25d1eb82c",
      featuredEntry: false
    },
    {
      id: 7,
      name: "Thalassophobia",
      slug: "level-7",
      class: 4,
      classLabel: "EXTREME DANGER",
      description: "Una extensión oceánica sin límite visible. El agua oscura y fría se extiende en todas las direcciones hasta un horizonte que nunca cambia, bajo un cielo de nubes grises sin movimiento. La profundidad es desconocida. Los registros MEG documentan objetos que emergen del agua sin explicación y siluetas que se mueven a grandes profundidades.",
      environment: "Océano oscuro sin fin. Agua salada a 7°C. Cielo nublado estático. Sin tierra visible. Olas de 0.5 a 3 metros sin viento aparente. Olor a sal y materia orgánica descompuesta.",
      entities: ["The Creature (presencia bajo el agua, naturaleza desconocida)", "Skin-Stealers (avistados en superficie)", "Unknown entities (múltiples registros no clasificados)"],
      entryMethods: ["Noclip desde superficies acuáticas del Level 2", "Caída libre en huecos del Level 4"],
      exitMethods: ["Extremadamente difícil. Noclip en la cresta de olas específicas. Ningún método confirmado de forma fiable."],
      objects: ["Balsas de emergencia (raras)", "Equipo de buceo deteriorado", "Notas selladas en botellas"],
      notes: "ADVERTENCIA CRÍTICA: No entres al agua. Los registros de supervivientes que han nadado son inexistentes. Mantente sobre cualquier superficie flotante disponible. Si ves algo moverse bajo la superficie, no lo mires directamente.",
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/4/48/ASYNC_Pit_Room_teaser.png/revision/latest",
      sketchfab: "d9b98eca8d064d0eafcd7f5484bb61ed",
      featuredEntry: false
    },
    {
      id: 11,
      name: "Electrical Station",
      slug: "level-11",
      class: 1,
      classLabel: "ENCOUNTER",
      description: "Una subestación eléctrica de tamaño sobrenatural. Transformadores del tamaño de edificios, cables de alta tensión que cruzan el espacio en todas las alturas, y el zumbido constante de corriente eléctrica de alta potencia. La iluminación es intensa y fría: azul-blanca, sin sombras suaves.",
      environment: "Subestación eléctrica. Transformadores masivos. Cables de alta tensión. Luz fría e intensa. Temperatura: 22°C. Olor a ozono y metal caliente.",
      entities: ["Facelings (frecuentes)", "Electrics (entidad específica de este nivel, no tocar)"],
      entryMethods: ["Noclip desde Level 1 en proximidad a cajas eléctricas", "Portales documentados desde Level 3"],
      exitMethods: ["Paneles de control marcados con símbolo MEG (cuadrícula roja)", "Noclip bajo transformadores principales"],
      objects: ["Equipo eléctrico funcional", "Almond Water (moderado)", "Ropa con propiedades conductoras"],
      notes: "El campo electromagnético interfiere con dispositivos electrónicos. Los registros de audio y video se corrompen a los 20 minutos de exposición. Usa equipamiento analógico cuando sea posible.",
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/0/09/ASYNC_Server_Room.jpg/revision/latest",
      sketchfab: "74d33201827541368e9ad894341badaf",
      featuredEntry: false
    }
  ],

  entities: [
    {
      id: 1,
      name: "Smilers",
      slug: "smilers",
      threatClass: "CLASE B — PELIGRO MODERADO",
      description: "Los Smilers son entidades que solo existen en la oscuridad completa. Son invisibles excepto por dos puntos de luz blanca —sus ojos— y una sonrisa de dientes que emite su propia iluminación tenue. No tienen cuerpo visible documentado con certeza.",
      behavior: "Permanecen completamente inmóviles mientras sean observados. Si el explorador deja de mirarlos o la fuente de luz falla, se acercan en silencio. Atacan únicamente cuando la oscuridad es total. Múltiples individuos coordinan su movimiento.",
      evasion: "Mantener fuente de luz constante. Nunca cerrar los ojos. Si detectas dos puntos luminosos, mantén contacto visual hasta alcanzar zona iluminada. No corras: el movimiento rápido parece acelerarlos.",
      levels: ["Level 0 (zonas oscuras)", "Level 1", "Level 6"],
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/b/bd/ASYNC_Workers_Blur.jpg/revision/latest",
      sketchfab: "e5c6b30995ff442d9852a1dd697aaef1"
    },
    {
      id: 2,
      name: "Facelings",
      slug: "facelings",
      threatClass: "CLASE A — PELIGRO BAJO",
      description: "Humanoides de complexión normal —altura, peso y proporciones humanas estándar— cuyo rasgo definitorio es la ausencia de rasgos faciales. La piel en la zona de la cara es lisa, sin ojos, nariz, boca ni orejas visibles. Visten ropa común y corriente, frecuentemente de estética de oficina de los años 90.",
      behavior: "Ignorantes de la presencia humana en la mayoría de circunstancias. Caminan por los espacios sin propósito aparente. Si son confrontados directamente —voz, contacto físico— reaccionan con confusión y posteriormente agresión.",
      evasion: "Evitar el contacto. No hablarles. Rodearlos sin acercarse a menos de 3 metros. Si uno se detiene y 'mira' en tu dirección, detente también.",
      levels: ["Level 0 (dispersos)", "Level 1", "Level 11 (frecuentes)"],
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/0/0f/ASYNC_Staff_teaser.jpg/revision/latest",
      sketchfab: "631c34010001430488114dbb77cf32f2"
    },
    {
      id: 3,
      name: "Crawlers",
      slug: "crawlers",
      threatClass: "CLASE C — PELIGRO ALTO",
      description: "Cuadrúpedos de anatomía imposible: proporciones corporales que cambian entre avistamientos, extremidades que doblan en ángulos incorrectos y una velocidad de desplazamiento muy superior a la humana. La piel es blanca o gris muy pálida, sin pelo, con textura similar al cartílago.",
      behavior: "Cazadores activos. Detectan movimiento y calor corporal. Su rango auditivo documentado supera el humano en factor 4x. Una vez en persecución, no se detienen hasta alcanzar o perder al objetivo. No actúan en grupos: son solitarios.",
      evasion: "Quietud absoluta. El frío reduce la detección por calor. Si hay suficiente distancia, el cambio de dirección abrupto puede confundirlos temporalmente. Nunca escalar: son más eficientes en superficies verticales.",
      levels: ["Level 1 (muy frecuentes)", "Level 2 (frecuentes)", "Level 5"],
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/1/13/ASYNC_Researcher_Glow.jpg/revision/latest",
      sketchfab: "3a7c1800683b4d1392cf87f55b297e33"
    },
    {
      id: 4,
      name: "The Partygoers",
      slug: "partygoers",
      threatClass: "CLASE D — PELIGRO EXTREMO",
      description: "Entidades que se asemejan vagamente a figuras de cartón con decoraciones de fiesta —gorros de cumpleaños, confeti adherido a la superficie corporal, una expresión de sonrisa que no tiene escala proporcional con el resto del rostro. Su presencia es precedida por el sonido distante de trompetas de fiesta.",
      behavior: "Agresivos sin provocación aparente. Se mueven en grupos de 3 a 12 individuos. Cuando detectan a un explorador, todo el grupo converge. El ruido que emiten aumenta de volumen de forma constante hasta el momento del contacto.",
      evasion: "Correr en línea recta: su movimiento en grupo es menos coordinado que el de entidades solitarias. No entrar al Level 974 sin equipo suficiente. El sonido de trompetas es el único aviso.",
      levels: ["Level 974 (hábitat principal)", "Level 0 (avistamientos raros)", "Level 3"],
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/6/6a/Anthony.png/revision/latest",
      sketchfab: "472b932845a447a788712a81305526c6"
    },
    {
      id: 5,
      name: "Hounds",
      slug: "hounds",
      threatClass: "CLASE C — PELIGRO ALTO",
      description: "Cuadrúpedos de apariencia canina pero de proporciones incorrectas: extremidades delanteras más largas que las traseras, cabeza desproporcionadamente pequeña, piel sin pelo de textura similar al cuero seco. Sus ojos —cuando son visibles— tienen una luminiscencia amarilla apagada.",
      behavior: "Cazadores en manada de 2 a 8 individuos. Usan comunicación sonora inaudible para el oído humano (documentado por equipo de registro infrasónico MEG). Una vez que un Hound te rastrea, comunica tu posición a la manada.",
      evasion: "El Almond Water enmascara el olor humano temporalmente (duración documentada: 40-90 minutos según concentración). Alturas superiores a 4 metros parecen disuadirlos. El agua reduce el rastro olfativo.",
      levels: ["Level 1 (secciones B y C)", "Level 5", "Level 9"],
      image: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/a/af/Ancient_Sketch_1.jpg/revision/latest",
      sketchfab: "875b0005014d4b42bf1e9b2ff53ed4c4"
    }
  ],

  objects: [
    {
      id: 1,
      name: "Almond Water",
      slug: "almond-water",
      description: "Líquido translúcido con un leve tono dorado y sabor ligeramente dulce a almendra. Se encuentra en botellas de plástico sin marca, en charcos de origen desconocido y en fuentes documentadas en niveles específicos. Es el recurso más valioso de los Backrooms.",
      effects: "Hidratación superior al agua convencional. Supresión temporal del olor corporal humano (efectivo contra Hounds). Efectos calmantes documentados en exploradores con niveles extremos de estrés. No tiene efectos secundarios conocidos en ninguna concentración.",
      levels: ["Level 0 (frecuente)", "Level 1 (moderado)", "Level 2 (raro)"],
      rarity: "COMÚN",
      rarityClass: "common"
    },
    {
      id: 2,
      name: "Liquid Pain",
      slug: "liquid-pain",
      description: "Líquido de color rojo oscuro casi negro, de consistencia ligeramente más densa que el agua. Se encuentra en recipientes sin marca similar a los del Almond Water, lo que lo hace peligrosamente difícil de distinguir en condiciones de poca luz.",
      effects: "Efectos inmediatos: dolor agudo generalizado, pérdida temporal de orientación espacial, alucinaciones auditivas. Efectos a largo plazo insuficientemente documentados. La ingesta accidental está registrada en el 12% de los informes de exploración del MEG.",
      levels: ["Level 0 (raro)", "Level 3 (frecuente)", "Level 6"],
      rarity: "POCO COMÚN",
      rarityClass: "uncommon"
    },
    {
      id: 3,
      name: "Royal Ration",
      slug: "royal-ration",
      description: "Bloques compactos de material comestible de color beige, envueltos en papel encerado sin texto. Sabor neutro a levemente salado. Consistencia densa y seca. Origen completamente desconocido.",
      effects: "Valor nutricional equivalente a una comida completa humana en cada bloque. Sin efectos secundarios documentados. Permanecen comestibles indefinidamente según registros de campo.",
      levels: ["Level 1 (moderado)", "Level 4 (frecuente)", "Level 11"],
      rarity: "POCO COMÚN",
      rarityClass: "uncommon"
    },
    {
      id: 4,
      name: "Firesalt",
      slug: "firesalt",
      description: "Cristales de sal de color naranja intenso con propiedades incendiarias. Reaccionan al contacto con agua o humedad ambiental generando calor de forma controlada. Encontrados en pequeñas bolsas selladas.",
      effects: "Generación de calor controlado. Útil como fuente de calor en niveles de baja temperatura. PRECAUCIÓN: reacción exotérmica puede causar quemaduras si el contacto es directo con piel húmeda. Incompatible con almacenamiento junto a materiales orgánicos.",
      levels: ["Level 2 (moderado)", "Level 5 (frecuente)"],
      rarity: "POCO COMÚN",
      rarityClass: "uncommon"
    },
    {
      id: 5,
      name: "Eternal Flashlight",
      slug: "eternal-flashlight",
      description: "Linterna de apariencia estándar, plástico negro, sin marca. La batería nunca se agota. La luz emitida tiene un espectro ligeramente diferente al de las linternas convencionales: una temperatura de color de aproximadamente 4800K con un ligero halo verde en los bordes.",
      effects: "Fuente de luz indefinida. La longitud de onda específica de la luz parece inhibir parcialmente la aproximación de Smilers (efecto no garantizado, documentado en el 73% de los casos reportados).",
      levels: ["Level 0 (extremadamente raro)", "Level 1 (extremadamente raro)"],
      rarity: "EXTREMADAMENTE RARO",
      rarityClass: "rare"
    },
    {
      id: 6,
      name: "The Key",
      slug: "the-key",
      description: "Llave de latón de diseño estándar sin ningún identificador. No hay cerradura documentada que se corresponda con ella. Los exploradores que la portan reportan con frecuencia encontrar puertas anteriormente invisibles en los niveles que visitan.",
      effects: "Desconocidos con certeza. Hipótesis: generación o revelación de salidas en niveles específicos. Ningún explorador que haya utilizado 'The Key' ha regresado para documentar el resultado.",
      levels: ["Desconocido — avistamientos sin nivel confirmado"],
      rarity: "ÚNICO",
      rarityClass: "rare"
    }
  ],

  theories: [
    {
      id: 1,
      title: "La Hipótesis del Espacio Residual",
      author: "Explorador W.R. — Registros MEG / Archivos Gamma",
      date: "Fecha de archivo: 14 de Marzo de [REDACTADO]",
      content: "Los Backrooms no fueron creados. Fueron dejados. Mi teoría es que los Backrooms son la huella espacial de algo que existió antes que el universo observable, algo lo suficientemente grande como para que sus pasillos vacíos tengan más metros cuadrados que toda la materia conocida. El noclip no es una anomalía física: es el acto de resbalar hacia los intersticios entre lo que existe y lo que existió. La moqueta amarilla, el papel pintado, las luces fluorescentes son proyecciones residuales de una arquitectura que ya no existe en su forma original. Estamos caminando por los fantasmas de un lugar.",
      tags: ["ORIGEN", "NOCLIP", "COSMOLOGÍA"]
    },
    {
      id: 2,
      title: "Las Entidades Son Errores de Compresión",
      author: "Anónimo — Datos sin clasificar, Servidor MEG-North",
      date: "Fecha de archivo: Sin fecha registrada",
      content: "He pasado 340 días documentados en los Backrooms. He visto suficientes entidades para reconocer un patrón que nadie más parece documentar: ninguna entidad actúa de forma coherente cuando es observada directamente durante períodos prolongados. Los Crawlers se detienen. Los Smilers se congelan. Los Facelings entra en bucle. Mi conclusión: no son seres vivos en ningún sentido que reconozcamos. Son artefactos de información. Los Backrooms procesan el espacio de alguna forma que no comprendemos, y las entidades son el equivalente a los píxeles rotos de una pantalla. Están donde el procesamiento falla.",
      tags: ["ENTIDADES", "NATURALEZA", "TEORÍA DIGITAL"]
    },
    {
      id: 3,
      title: "El MEG Sabe Más de Lo que Documenta",
      author: "Registro filtrado — Fuente protegida",
      date: "Fecha de archivo: [REDACTADO]",
      content: "Esta no es una teoría. Es un informe. Los Archivos Gamma del MEG, a los que accedí brevemente durante mi segundo año de exploración, contienen descripciones de niveles que no aparecen en ninguna base de datos pública. Hay referencias a un 'Nivel Final' con coordenadas específicas. Hay menciones de exploradores que han vuelto y que reportan experiencias que se han suprimido. El MEG es la única organización que tiene una comprensión parcial de la estructura real de los Backrooms, y esa comprensión la están gestionando de forma selectiva. Si has recibido este documento, date cuenta de que llegarte no fue accidental.",
      tags: ["MEG", "CONSPIRACIÓN", "ARCHIVOS CLASIFICADOS"]
    },
    {
      id: 4,
      title: "El Ciclo de los Niveles",
      author: "Dr. C.M. — Instituto de Documentación Liminal",
      date: "Fecha de archivo: Ciclo 7, Año 3",
      content: "Propongo que la numeración de los niveles no es arbitraria ni lineal. Es cíclica. Los datos de transición entre niveles, cuando se mapean en un sistema de coordenadas tridimensional en lugar de la lista secuencial convencional, forman estructuras repetitivas con periodicidad de 40 a 60 niveles. El Level 0 y el Level 999 no son el principio y el final: son el mismo punto observado desde ángulos distintos. Nadie ha encontrado un fin de los Backrooms porque los Backrooms son una esfera topológica. Llevamos años caminando en la superficie de una forma cerrada convencidos de que avanzamos.",
      tags: ["TOPOLOGÍA", "ESTRUCTURA", "NIVELES"]
    }
  ],

  glossary: [
    { term: "Noclip", definition: "Acto de atravesar materia sólida mediante mecanismos no comprendidos, resultando en la transición al espacio de los Backrooms o entre niveles. El término proviene de la mecánica de videojuegos en la que los personajes pueden desactivar las colisiones físicas." },
    { term: "Wanderers", definition: "Término colectivo para los seres humanos que se encuentran dentro de los Backrooms, ya sea por accidente o voluntariamente. No implica ninguna habilidad o nivel de experiencia." },
    { term: "MEG", definition: "Major Exploratory Group (Grupo Mayor de Exploración). Organización de Wanderers que documenta los Backrooms, establece protocolos de supervivencia y mantiene los archivos de información más completos conocidos dentro del universo." },
    { term: "Noclip inverso", definition: "Proceso inverso al noclip: mecanismo por el cual un Wanderer puede regresar al mundo real o transitar entre niveles de los Backrooms. Considerablemente más difícil de ejecutar que el noclip de entrada." },
    { term: "Clase de supervivencia", definition: "Sistema de clasificación del MEG para indicar el nivel de peligro de un nivel. Va de Clase 0 (seguro) a Clase 5 (mortalidad extrema). La clasificación incluye factores como presencia de entidades, acceso a recursos y dificultad de salida." },
    { term: "Almond Water", definition: "El recurso más valorado de los Backrooms. Líquido dorado con propiedades hidratantes superiores y efectos de supresión de olor ante entidades como los Hounds. Su origen dentro del universo es desconocido." },
    { term: "Partygoers", definition: "Entidades de peligro extremo (Clase D) que se asemejan a figuras de fiesta. Su llegada es anunciada por sonidos de trompeta. Actúan en grupos y son extremadamente agresivos." },
    { term: "Smilers", definition: "Entidades de oscuridad absoluta (Clase B). Solo visibles por sus ojos y sonrisa luminosa. Inmóviles cuando son observados directamente. Uno de los primeros tipos de entidades documentados en el universo." },
    { term: "Facelings", definition: "Humanoides sin rasgos faciales (Clase A). Mayormente no agresivos salvo cuando son provocados. Los más frecuentemente avistados en el Level 0 y entornos de oficina." },
    { term: "Level 0 / The Lobby", definition: "El primer nivel documentado de los Backrooms y el punto de entrada más común. Oficinas industriales de moqueta amarilla con luz fluorescente. El origen de la creepypasta original de 4chan (2019)." },
    { term: "Kane Pixels", definition: "Creador de la serie de videos de found footage de los Backrooms en YouTube que popularizó masivamente el universo a partir de 2022. Su trabajo es considerado parte del canon expandido por la mayoría de la comunidad." },
    { term: "Espacio liminal", definition: "Espacio de tránsito vacío de su propósito original: pasillos, salas de espera, aparcamientos nocturnos. La estética liminal es el núcleo visual de los Backrooms y uno de los fenómenos estéticos de internet más reconocidos de la década de 2020." },
    { term: "Entidad", definition: "Seres no humanos que habitan los Backrooms. No todos son hostiles, pero ninguno ha demostrado tener intenciones benevolentes confirmadas. Su origen, naturaleza y relación con el espacio de los Backrooms es uno de los principales objetos de teorización dentro del lore." },
    { term: "Archivos MEG", definition: "Base de datos de documentación interna del Major Exploratory Group. Incluye registros de niveles, protocolos de entidades y datos de campo de exploradores. Los Archivos Gamma (nivel de clasificación máximo) no son de acceso público." }
  ],

  gallery: [
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/3/3c/ASYNC_Hallway_teaser.png/revision/latest", caption: "Level 0 — Pasillo Principal", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/1/17/ASYNC_Hallway_Location.jpg/revision/latest", caption: "Level 1 — Zona Industrial", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/8/8d/ASYNC_Maintenance_Hallway.jpg/revision/latest", caption: "Level 2 — Corredor de Mantenimiento", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/0/09/ASYNC_Server_Room.jpg/revision/latest", caption: "Level 11 — Sala de Servidores", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/1/13/ASYNC_Researcher_Glow.jpg/revision/latest", caption: "Investigador — Registro de Campo", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/0/0f/ASYNC_Staff_teaser.jpg/revision/latest", caption: "Personal ASYNC — Clasificado", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/4/48/ASYNC_Pit_Room_teaser.png/revision/latest", caption: "Zona Restringida — Sin Designación", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/b/bd/ASYNC_Workers_Blur.jpg/revision/latest", caption: "Presencias Documentadas — Baja Visibilidad", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/e/e7/ASYNC_Machines_Picture.jpg/revision/latest", caption: "Maquinaria Desconocida — Sin Clasificar", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/3/39/ASYNC_Backrooms_Sketch.jpg/revision/latest", caption: "Boceto Arquitectónico — Archivo ASYNC", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/a/af/Ancient_Sketch_1.jpg/revision/latest", caption: "Registro Antiguo — Origen Desconocido", credit: "Kane Pixels / ASYNC" },
    { url: "https://static.wikia.nocookie.net/kane-pixels-backrooms/images/c/c7/Ancient_Sketch_2.jpg/revision/latest", caption: "Registro Antiguo II — Pre-ASYNC", credit: "Kane Pixels / ASYNC" }
  ],

  models3d: [
    { uid: "e5c6b30995ff442d9852a1dd697aaef1", name: "Original Backrooms", desc: "Recreación del Level 0 canónico. Moqueta amarilla, luz fluorescente." },
    { uid: "f2c4a5ba14754c9eb09a3daeab0b3c0f", name: "Backrooms Level 0", desc: "Modelado detallado de The Lobby con iluminación inmersiva." },
    { uid: "429f3c9ea8024f5e9bb78f6649c7bd26", name: "Backrooms Another Level", desc: "Nivel alternativo con arquitectura industrial y acabados oscuros." },
    { uid: "b5c9fe79d00f41df9b40a8d25d1eb82c", name: "Backrooms Long Hall", desc: "Pasillo infinito. Perspectiva forzada, iluminación cenital tenue." },
    { uid: "472b932845a447a788712a81305526c6", name: "Partygoer", desc: "Modelo 3D de una de las entidades más temidas de los Backrooms.", entity: true },
    { uid: "631c34010001430488114dbb77cf32f2", name: "A Liminal Space", desc: "Espacio liminal con atmósfera contenida. Piscina vacía, luz suave." },
    { uid: "2c36079726a84d5db6369c7261d73152", name: "Backrooms Wallpapers", desc: "Entornos atmosféricos del universo Backrooms en alta fidelidad." },
    { uid: "875b0005014d4b42bf1e9b2ff53ed4c4", name: "Dreamcore Liminal Space", desc: "Variante onírica de espacio liminal. Colores desaturados y silencio." },
    { uid: "3a7c1800683b4d1392cf87f55b297e33", name: "BackRooms Again", desc: "Versión extendida del universo con detalles de alta resolución." }
  ]
};
