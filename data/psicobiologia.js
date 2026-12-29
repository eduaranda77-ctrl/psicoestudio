// Fundamentos de Psicobiología: contenido de los temas.
// Fuentes: diapositivas del profesor y apuntes de clase.
// Nodo del mapa: { t: título, d: detalle, n: true si viene de los apuntes de clase, x: true si es ampliación (ni diapositivas ni apuntes), c: [hijos] }
// Evento de la línea: { y: año para ordenar, l: etiqueta, t, d, g: grupo, n, x }
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "psicobiologia",
  nombre: "Fundamentos de Psicobiología",
  corto: "Psicobiología",
  color: "#5b2a86",
  temas: [
    {
      n: 1,
      titulo: "La Psicobiología",
      resumen: "Qué estudia la psicobiología, cómo explica la conducta (causas lejanas, próximas e inmediatas), sus disciplinas y cómo investiga.",
      mapa: {
        t: "La Psicobiología",
        d: "Disciplina de la psicología que estudia el comportamiento humano y los procesos mentales que lo sostienen, dando la máxima importancia a su sustrato biológico: el sistema nervioso.",
        c: [
          {
            t: "1. Introducción",
            c: [
              {
                t: "Objeto de estudio",
                d: "La conducta y los procesos mentales (fenómenos cerebrales).",
                c: [
                  { t: "Conducta", n: true, d: "Manifestaciones públicamente observables, reguladas por el SN, con las que el organismo, como un todo, responde a un estímulo y se relaciona activamente con el medio (no somos seres pasivos). La determinan la filogenia (diferencias entre especies) y la ontogenia (diferencias individuales)." },
                  { t: "Procesos mentales", n: true, d: "Objetivos: identificar los sistemas neurales cuya actividad es mental (afectiva, perceptiva, intelectual o volitiva) y explicar esa actividad." }
                ]
              },
              { t: "Naturaleza humana", d: "Es consecuencia de la filogenia (historia evolutiva) y de la actividad de nuestro sistema nervioso." },
              { t: "Sustrato biológico", d: "El sistema nervioso: lo que hace posibles el comportamiento y los procesos mentales." },
              {
                t: "Aproximación histórica",
                d: "De la filosofía a la psicobiología. El orden y las fechas están en la línea de tiempo.",
                c: [
                  { t: "Dualismo mente-cuerpo", n: true, d: "La filosofía supuso un estancamiento: los fenómenos mentales no son físicos y mente y cuerpo son distintos y separables." },
                  { t: "Darwin", d: "Las capacidades mentales del ser humano y de otros animales difieren solo de grado, no de clase. El comportamiento es una característica biológica sujeta a la selección natural. Según los apuntes, esto fue la base para usar modelos animales." },
                  { t: "Wundt", n: true, d: "«Principios de Psicología Fisiológica»: primer intento de hacer de la psicología una ciencia." },
                  { t: "Ramón y Cajal", d: "Teoría neuronal: el SN está formado por neuronas conectadas por contigüidad, no por continuidad. Teoría de la polarización dinámica: las arborizaciones de la neurona reciben las señales. Fundador de la neurociencia." },
                  { t: "William James", d: "Funcionalismo americano: la psicología debe servir para algo. Cimientos de la psicología científica." },
                  { t: "Pavlov", d: "Ley del reflejo condicional: base del condicionamiento clásico (aprendizaje estímulo-estímulo, E-E)." },
                  { t: "Thorndike", d: "Ley del efecto: aprendizaje por consecuencias. Llevó al condicionamiento operante de Skinner." },
                  { t: "Watson: conductismo (E-R)", d: "Solo cuenta lo observable y cuantificable; se excluye la cognición. El cerebro es una «tabula rasa» y la educación lo determina todo («Dadme una docena de niños sanos…»)." },
                  { t: "Neoconductismo (E-O-R)", d: "El organismo es un elemento activo entre E y R, pero sigue siendo un receptáculo no observable." },
                  { t: "Cognitivismo", n: true, d: "Estudia los procesos mentales con un modelo cibernético y considera irrelevante su soporte físico (el SN). Hoy lo corrige la neurociencia cognitiva." },
                  { t: "Dunlap (1914)", d: "Acuña el término «psicobiología». En el esquema E-O-R, el organismo es el SN, fruto de la evolución, donde se procesa la información y ocurren los procesos mentales; no es una tabula rasa." },
                  { t: "Hebb", n: true, d: "«La organización de la conducta»: los constructos mentales (ideas, imágenes, recuerdos) tienen base neurofisiológica. Teoría de la asamblea celular. Impulsó la psicología fisiológica." },
                  { t: "España", d: "Simarro (1902), 1.ª cátedra de Psicología Experimental; JAE presidida por Cajal → CSIC (1939); tras la Guerra Civil, psicología escolástica hasta los años 80. Facultad de Psicología de la UNED: 1983." }
                ]
              }
            ]
          },
          {
            t: "2. Explicación de la conducta",
            c: [
              { t: "Complejo adaptativo", d: "La conducta y los procesos mentales son una propiedad biológica moldeada por la selección natural. Junto con el estímulo y el organismo forman el complejo adaptativo E-O-R, que varía entre especies y, en menor medida, entre individuos." },
              {
                t: "Factor filogenético",
                d: "Historia evolutiva de la especie, representada por su acervo genético.",
                c: [
                  { t: "Acervo genético", d: "Recoge los logros adaptativos de los predecesores. Se plasma en los órganos receptores, los sistemas que integran la señal y los sistemas efectores que emiten la respuesta." },
                  { t: "Patrón general de la especie", d: "Capacita a cualquier miembro para recibir cierto espectro de estímulos, procesarlos y responder." },
                  {
                    t: "Causas lejanas",
                    d: "Explican las diferencias ENTRE especies.",
                    c: [
                      { t: "Ejemplos", n: true, d: "Las abejas reaccionan a la luz ultravioleta, nuestra especie se comunica con lenguaje y las aves vuelan ante un depredador." }
                    ]
                  }
                ]
              },
              {
                t: "Factor ontogenético",
                d: "Circunstancias de la vida del individuo desde su concepción. Explica las diferencias dentro de una MISMA especie y aporta la diversidad que la especie necesita para sobrevivir y evolucionar.",
                c: [
                  { t: "Dotación genética única", d: "Cada individuo tiene una combinación única del genoma." },
                  { t: "Factores epigenéticos", d: "Factores ambientales (externos e internos) que modulan la expresión génica: interacción genotipo-ambiente." },
                  {
                    t: "Efectos del ambiente sobre el SN",
                    c: [
                      { t: "Periodo crítico", d: "Periodo de máxima susceptibilidad del SN. Efectos MENOS reversibles." },
                      { t: "Plasticidad neuronal", d: "Capacidad de las neuronas de cambiar su morfología y fisiología según el ambiente (aprendizaje, memoria). Efectos MÁS reversibles." }
                    ]
                  },
                  { t: "Causas próximas", d: "Factores responsables de la conducta singular de cada individuo. Hacen que los rasgos de la especie se expresen de forma particular en cada uno." }
                ]
              },
              {
                t: "Causación inmediata",
                d: "Mecanismos del momento presente.",
                c: [
                  { t: "Sensación y percepción", d: "Cómo los receptores captan los estímulos y estos se integran en el SNC." },
                  { t: "Motivación, emoción y aprendizaje", d: "Cómo esa representación cambia el estado interno del organismo." },
                  { t: "Medio interno", d: "Cómo los cambios fisiológicos internos influyen en la forma de interactuar con el ambiente." }
                ]
              },
              { t: "Definición de conducta", d: "Conjunto de manifestaciones públicamente observables, reguladas por el sistema nervioso, mediante las cuales el organismo, como un todo, en respuesta a un estímulo interno o externo, se relaciona activamente con el medio de la forma que determine su devenir filogenético y ontogenético." }
            ]
          },
          {
            t: "3. Disciplinas",
            d: "Los apuntes las ordenan según el tipo de causa que estudian: lejanas (especie), próximas (genes e individuo) o inmediatas.",
            c: [
              {
                t: "Causas lejanas",
                n: true,
                c: [
                  { t: "Psicología evolucionista", d: "Explica la conducta por la historia evolutiva, con análisis comparado entre especies. Herramientas: etología, ecología y genética de poblaciones." },
                  { t: "Etología", d: "Conducta en el medio natural (o lo más parecido posible)." },
                  { t: "Neuroetología", d: "Dentro de la etología: control neuronal de esa conducta." },
                  { t: "Ecología del comportamiento", d: "Estrategias conductuales de los animales y sus implicaciones ecológicas y evolutivas." },
                  { t: "Sociobiología", d: "Bases biológicas del comportamiento social y la convivencia." }
                ]
              },
              {
                t: "Causas próximas",
                n: true,
                c: [
                  {
                    t: "Genética de la conducta",
                    d: "Origen: Galton. Tres enfoques.",
                    c: [
                      { t: "Centrado en el gen", d: "Parte de un efecto genético sencillo y estudia su influencia en la conducta." },
                      { t: "Centrado en la fisiología", d: "Estudia los intermediarios fisiológicos entre gen y conducta." },
                      { t: "Centrado en la conducta", d: "Mide cuánto influyen los genes y cuánto el ambiente." }
                    ]
                  },
                  { t: "Psicobiología del desarrollo", d: "Factores epigenéticos: periodo crítico y plasticidad neuronal." }
                ]
              },
              {
                t: "Causas inmediatas",
                n: true,
                c: [
                  { t: "Psicología fisiológica", d: "Estudia la conducta INTERVINIENDO sobre el SN." },
                  { t: "Psicofisiología", d: "Cambios fisiológicos en humanos SIN intervenir sobre el SN." },
                  { t: "Psicofarmacología", d: "Efectos de fármacos y drogas de abuso." },
                  { t: "Psiconeuroendocrinología", d: "Cómo las hormonas afectan al SN y a los procesos psicológicos, y viceversa." },
                  { t: "Neuropsicología", d: "En humanos: efectos de las lesiones del SNC, comparando con personas sanas." },
                  { t: "Neurociencia cognitiva", n: true, d: "En humanos: mecanismos biológicos de la cognición." }
                ]
              }
            ]
          },
          {
            t: "4. Estrategias de investigación",
            c: [
              { t: "Ciencia empírica", d: "Explica la conducta como resultado de la actividad del SN, usando el método científico." },
              {
                t: "Método hipotético-deductivo",
                d: "Lo que se investiga debe ser replicable y refutable.",
                c: [
                  { t: "1. Observación", d: "Información que aporta la experiencia. Planteamiento general del problema." },
                  { t: "2. Hipótesis", d: "Conjetura que explica lo observado. Debe ser verosímil, estar relacionada con conocimientos previos y ser contrastable." },
                  { t: "3. Contrastación empírica", d: "No se contrasta la hipótesis en sí, sino casos concretos deducidos de ella (ejemplo del cloro y las bacterias)." },
                  { t: "4. Ley científica", d: "Relaciona los datos de la observación o la experimentación con la hipótesis." },
                  { t: "5. Teoría", d: "Agrupa leyes que explican fenómenos diversos de forma unificada." }
                ]
              },
              { t: "Falsacionismo (Popper)", d: "No hay dogmas: el conocimiento es provisional. Se intenta refutar las hipótesis con contraejemplos; si resisten, se aceptan provisionalmente." },
              { t: "VI y VD", d: "VI: lo que se manipula (el fertilizante). VD: lo que se mide (el crecimiento de la planta)." },
              { t: "¿Qué método se usa?", n: true, d: "Truco de los apuntes. ¿Intervengo? NO → observación. SÍ → ¿intervengo directamente sobre el organismo? SÍ → intervención somática. NO → intervención conductual." },
              {
                t: "Experimentación",
                c: [
                  {
                    t: "Intervención somática",
                    d: "Se altera el organismo (lesiones, fármacos, hormonas). VI: organismo → VD: conducta.",
                    c: [
                      { t: "Ejemplo", n: true, d: "Hormonas sexuales: se manipula la testosterona en el núcleo del área preóptica (VI) y se mide el comportamiento (VD)." }
                    ]
                  },
                  {
                    t: "Intervención conductual",
                    d: "Se manipula el ambiente o la conducta (temperatura, luz, sonidos, tests…). VI: conducta → VD: organismo.",
                    c: [
                      { t: "Ejemplo", n: true, d: "Hipótesis de Hebb: los tests comportamentales y el ambiente enriquecido (VI) aumentan la enzima AChE en el cerebro (VD)." }
                    ]
                  }
                ]
              },
              {
                t: "Observación (correlacional)",
                d: "Cuando no se puede experimentar: el investigador no interviene. Ejemplos: traumatismos, accidentes cerebrovasculares, cuestionarios, neuroimagen.",
                c: [
                  { t: "Phineas Gage", n: true, d: "Uno de los primeros casos documentados de daño cerebral. A. Damasio no intervino en la lesión: observó y estudió sus consecuencias." }
                ]
              },
              {
                t: "Técnicas",
                c: [
                  {
                    t: "Anatómicas",
                    n: true,
                    d: "Muestran la estructura (una foto).",
                    c: [
                      { t: "TAC", n: true, d: "Tomografía axial computarizada. Rayos X. Menor resolución espacial." },
                      { t: "RMN", n: true, d: "Resonancia magnética nuclear. Imágenes en tres planos. Mayor resolución espacial." }
                    ]
                  },
                  {
                    t: "Funcionales: eléctricas",
                    n: true,
                    c: [
                      { t: "EEG y PE", d: "Electroencefalograma y potenciales evocados. Mucha precisión temporal y poca resolución espacial. Según los apuntes, no es neuroimagen propiamente dicha." },
                      { t: "MEG", d: "Magnetoencefalografía: mide campos electromagnéticos. Localiza con precisión qué zonas generan actividad ante un estímulo." }
                    ]
                  },
                  {
                    t: "Funcionales: metabólicas",
                    n: true,
                    c: [
                      { t: "TEP (PET)", d: "Tomografía por emisión de positrones: se inyecta 2-desoxiglucosa con un isótopo de flúor. Muestra qué regiones están activas y dónde actúan los fármacos. Poco invasiva (trazador radiactivo)." },
                      { t: "RMf", d: "Resonancia magnética funcional: mide el oxígeno en sangre. No invasiva e inocua, con mayor resolución espacial." }
                    ]
                  }
                ]
              },
              { t: "Estrategias combinadas", n: true, d: "No se excluyen entre sí. Ejemplo de la UNED con la autoadministración de morfina en ratas: en la parte conductual, el condicionamiento en la caja de Skinner (VI) cambia los receptores cerebrales (VD, medidos por autorradiografía). En la parte somática, la droga (VI) produce la conducta de autoadministración (VD)." }
            ]
          }
        ]
      },
      linea: [
        { y: 1859, t: "El origen de las especies", d: "Charles Darwin publica su teoría de la evolución por selección natural.", g: "Evolución" },
        { y: 1869, t: "El genio hereditario", d: "Galton: correlación entre proximidad familiar y capacidad mental. Origen de la genética de la conducta.", g: "Psicobiología" },
        { y: 1871, t: "El origen del hombre", d: "Darwin: las diferencias de capacidad mental entre el ser humano y otros animales son de grado, no de clase.", g: "Evolución" },
        { y: 1872, t: "La expresión de las emociones", d: "Darwin: el comportamiento es una característica biológica sujeta a la selección natural.", g: "Evolución" },
        { y: 1874, t: "Principios de Psicología Fisiológica", d: "Wilhelm Wundt: primer intento de hacer de la psicología una ciencia. Aparece en los apuntes sin fecha.", g: "Psicología", n: true, x: true },
        { y: 1888, t: "Teoría neuronal", d: "Santiago Ramón y Cajal: neuronas conectadas por contigüidad. Teoría de la polarización dinámica.", g: "Sistema nervioso" },
        { y: 1890, t: "The Principles of Psychology", d: "William James une a Darwin con los avances sobre el sistema nervioso: cimientos de la psicología científica.", g: "Psicología" },
        { y: 1897, t: "Ley del reflejo condicional", d: "Iván Pavlov: base del condicionamiento clásico.", g: "Aprendizaje" },
        { y: 1902, t: "Primera cátedra de Psicología Experimental", d: "Luis Simarro, en la Universidad Central de Madrid.", g: "Psicología" },
        { y: 1903, t: "Ley del efecto", d: "Edward Thorndike. Más tarde dará lugar al condicionamiento operante de Skinner.", g: "Aprendizaje" },
        { y: 1906, t: "Nobel para Cajal", d: "Premio Nobel de Fisiología y Medicina por la teoría neuronal.", g: "Sistema nervioso" },
        { y: 1913, t: "Conductismo", d: "John B. Watson: paradigma E-R. Ojo: los apuntes ponen «Behaviorism (1890)», pero el manifiesto conductista es de 1913.", g: "Psicología", n: true, x: true },
        { y: 1914, t: "An Outline of Psychobiology", d: "Knight Dunlap acuña el término «psicobiología».", g: "Psicobiología" },
        { y: 1917, t: "Revista Psychobiology", d: "Se funda para publicar investigaciones sobre la conexión entre funciones mentales y fisiológicas.", g: "Psicobiología" },
        { y: 1921, t: "Journal of Comparative Psychology", d: "Psychobiology se fusiona con el Journal of Animal Behavior de Yerkes (1911).", g: "Psicobiología" },
        { y: 1938, l: "1938", t: "Conductismo radical de Skinner", d: "Skinner rechaza los conceptos fisiológicos; diseña su caja para el condicionamiento instrumental. En 1930 Watson publica «Behaviorism».", g: "Aprendizaje" },
        { y: 1949, t: "La organización de la conducta", d: "Donald O. Hebb: base neurofisiológica de los constructos mentales; teoría de la asamblea celular. Aparece en los apuntes sin fecha.", g: "Psicobiología", n: true, x: true },
        { y: 1959, t: "Testosterona prenatal en cobayas", d: "Phoenix, Goy, Gerall y Young: masculiniza la conducta de las hembras adultas. Intervención somática.", g: "Psicobiología" },
        { y: 1960, l: "Años 50–60", t: "Cognitivismo", d: "Procesos mentales con un modelo cibernético, sin importar el soporte físico. Hoy lo corrige la neurociencia cognitiva. Fecha aproximada.", g: "Psicología", n: true, x: true },
        { y: 1975, t: "Sociobiología", d: "Edward Wilson define la disciplina.", g: "Evolución" },
        { y: 1978, t: "Núcleo sexodimórfico del área preóptica", d: "Grupo de Roger Gorski (UCLA). Mayor en machos.", g: "Sistema nervioso" },
        { y: 1983, t: "Behavioral Neuroscience", d: "La revista se divide en Journal of Comparative Psychology y Behavioral Neuroscience. Ese año nace la Facultad de Psicología de la UNED.", g: "Psicobiología" }
      ]
    },
    {
      n: 2,
      titulo: "Genética mendeliana de la conducta",
      resumen: "Leyes de Mendel, meiosis y recombinación, ADN, expresión y regulación génica, mutaciones y alteraciones cromosómicas, patrones de herencia y genes relacionados con la conducta.",
      mapa: {
        t: "Genética mendeliana de la conducta",
        d: "La conducta es un fenotipo bajo el que subyace un genotipo que la explica en mayor o menor medida, según cómo interactúen esos genes con el ambiente.",
        c: [
          {
            t: "1. Introducción",
            c: [
              { t: "Mendel", d: "La herencia de cada progenitor se transmite a los hijos mediante un juego completo de genes." },
              { t: "Darwin", d: "La conducta es importante para la adaptación y es heredable hasta cierto punto." },
              { t: "Teoría sintética (neodarwinismo)", d: "La evolución por selección natural es un cambio en las frecuencias alélicas de la población." },
              { t: "Galton", d: "Primo de Darwin y fundador de la genética de la conducta: la inteligencia y los rasgos conductuales tienen base genética. También fundó la eugenesia, en la que se apoyaron el racismo y la esterilización forzosa durante el siglo XX." },
              {
                t: "Vocabulario básico",
                n: true,
                c: [
                  { t: "Gen", n: true, d: "Unidad mínima de información: un carácter o rasgo (por ejemplo, el color de ojos). Mendel lo llamaba «factor»." },
                  { t: "Alelo", n: true, d: "Cada forma que puede tomar un gen (ojos azules, verdes…). Tenemos dos: uno de la madre y otro del padre." },
                  { t: "Genotipo y fenotipo", n: true, d: "Genotipo: los alelos que tienes. Fenotipo: lo que se ve (la apariencia, incluida la conducta)." },
                  { t: "Homocigoto y heterocigoto", n: true, d: "Homocigoto: dos alelos iguales (AA, aa). Heterocigoto: dos distintos (Aa)." },
                  { t: "Dominante y recesivo", n: true, d: "Dominante (A mayúscula): se expresa con una sola copia. Recesivo (a minúscula): solo se expresa con otro igual." },
                  { t: "Locus, loci y cariotipo", n: true, d: "Locus: sitio fijo de un gen en el cromosoma (loci en plural). Cariotipo: el conjunto de todos los cromosomas." }
                ]
              }
            ]
          },
          {
            t: "2. Leyes de Mendel",
            n: true,
            d: "Mendel (1822–1884), monje agustino en Brno, publicó «Experimentos sobre hibridación de plantas» en 1866. Redescubierto en 1900 por De Vries, Correns y Tschermak.",
            c: [
              { t: "Método", n: true, d: "Usó 7 caracteres discretos o cualitativos del guisante (sin puntos intermedios: alto o bajo). Obtuvo líneas puras por autofecundación y luego hizo fecundación cruzada entre ellas." },
              { t: "1. Requisito de uniformidad", n: true, d: "Al cruzar dos líneas puras (P: AA × aa), toda la F1 es igual (Aa, amarilla), sea cual sea el sentido del cruce." },
              { t: "2. Ley de la segregación", n: true, d: "Los dos alelos se separan al formar los gametos. F1 × F1 → F2: ¾ dominante y ¼ recesivo (3:1). El rasgo recesivo reaparece: no se había perdido." },
              { t: "3. Combinación independiente", n: true, d: "Con dos rasgos (amarilla-lisa × verde-rugosa), la F1 es toda amarilla y lisa y la F2 da 9:3:3:1. Cada pareja de alelos se combina de forma independiente al formar gametos." },
              { t: "Tablero de Punnett", n: true, d: "Cuadro para calcular los genotipos posibles de la descendencia de un cruce." },
              { t: "Cruzamiento prueba", n: true, d: "Se cruza con un homocigoto recesivo (aa) para saber qué genotipo hay detrás de un fenotipo dominante. Si toda la descendencia es dominante, era AA; si sale 50 % y 50 %, era Aa." },
              { t: "Se cumplen siempre", n: true, d: "Las excepciones (herencia intermedia, codominancia, pleiotropismo, epistasia) solo lo son en apariencia: ver la rama 8." }
            ]
          },
          {
            t: "3. Reproducción sexual",
            d: "La meiosis explica por qué se cumplen las leyes de Mendel. Teoría cromosómica de la herencia (Boveri y Sutton): los genes están en lugares concretos de los cromosomas.",
            c: [
              {
                t: "Diploide y haploide",
                c: [
                  { t: "Células somáticas: 2n = 46", d: "23 parejas: 22 de autosomas (44 cromosomas) y 1 de cromosomas sexuales. Cada célula guarda toda la información del organismo." },
                  { t: "Gametos: n = 23", d: "22 autosomas y 1 cromosoma sexual. Cada gameto recibe una copia, y solo una, de cada cromosoma." },
                  { t: "Cromosomas sexuales", n: true, d: "Mujer: XX (homogamética, sus gametos siempre llevan X). Hombre: XY (heterogamético o hemicigótico), por lo que determina el sexo de la descendencia. Siempre tiene que haber al menos un X." }
                ]
              },
              {
                t: "Mitosis",
                d: "Reproducción de las células somáticas: de una célula diploide salen dos idénticas.",
                c: [
                  { t: "Fases", n: true, d: "Interfase (se duplica el ADN) → profase → metafase (los cromosomas se alinean y se enganchan al huso por el centrómero) → anafase (se separan las CROMÁTIDAS) → telofase y citocinesis (dos células 2n)." }
                ]
              },
              {
                t: "Meiosis",
                d: "Una célula diploide da cuatro células haploides (gametos).",
                c: [
                  { t: "Meiosis I (reduccional)", d: "Profase I: sobrecruzamiento. Metafase I: las parejas de homólogos se alinean. Anafase I: se separan los HOMÓLOGOS. Telofase I: dos células n." },
                  { t: "Meiosis II", d: "Sin duplicar el ADN. Anafase II: se separan las CROMÁTIDAS (que ya no son idénticas). Resultado: cuatro células hijas con la mitad de cromosomas." },
                  { t: "Analogía", n: true, d: "Fotocopiar dos dibujos de flores (azul y amarilla), cortarlos, mezclarlos y pegarlos: salen cuatro flores con combinaciones distintas." }
                ]
              },
              {
                t: "Sobrecruzamiento",
                d: "En la profase I, los homólogos se aparean (sinapsis) formando bivalentes o tétradas e intercambian trozos de ADN (crossing over).",
                c: [
                  { t: "Quiasma", d: "Punto de cruce en forma de X donde ocurre el intercambio." },
                  { t: "Recombinación génica", d: "Aparecen en un mismo cromosoma alelos del padre y de la madre. Nº de gametos distintos = 2 elevado al nº de loci heterocigotos." },
                  { t: "Ligamiento", d: "Cuanto más juntos están dos loci, menos probable es el sobrecruzamiento entre ellos. Si la recombinación es casi nula, están ligados y no se combinan de forma independiente. El % de recombinación refleja la distancia física." }
                ]
              }
            ]
          },
          {
            t: "4. Cromosoma y ADN",
            c: [
              { t: "Requisitos del material genético", n: true, d: "Guardar la información, copiarse fielmente y tener capacidad de cambio." },
              {
                t: "ADN",
                d: "Doble cadena ANTIPARALELA de nucleótidos. El esqueleto es ácido fosfórico y desoxirribosa; los escalones son las bases nitrogenadas.",
                c: [
                  { t: "Bases", d: "Púricas: adenina (A) y guanina (G). Pirimidínicas: citosina (C) y timina (T); en el ARN, uracilo (U) en lugar de timina." },
                  {
                    t: "Complementariedad",
                    d: "A siempre con T y G con C, por puentes de hidrógeno. Así hay una relación 1:1 entre púricas y pirimidínicas.",
                    c: [
                      { t: "Ejercicio tipo", n: true, d: "Si la T es el 17 %, la A también es el 17 %. El 66 % restante se reparte entre C y G: 33 % cada una." }
                    ]
                  },
                  { t: "Doble hélice", d: "Las dos cadenas se enrollan en espiral. Estructura descrita por Watson y Crick." }
                ]
              },
              { t: "ARN", n: true, d: "Una sola cadena. Esqueleto de ácido fosfórico y ribosa. Bases A, G, C y U (A con U, G con C). Tipos: mensajero (ARNm), ribosómico (ARNr, forma los ribosomas) y de transferencia (ARNt)." },
              {
                t: "Replicación del ADN",
                n: true,
                d: "Semiconservativa: de una molécula salen dos, y cada una conserva una hebra antigua y una nueva. Las dos serán las cromátidas del cromosoma metafásico.",
                c: [
                  { t: "Helicasa", n: true, d: "Desenrolla el ADN y separa las cadenas: horquilla de replicación." },
                  { t: "ADN polimerasa", n: true, d: "Lee en sentido 3'→5' y crea en sentido 5'→3', siguiendo la complementariedad (si lee A, pone T). Cadena adelantada." },
                  { t: "Primasa y fragmentos de Okazaki", n: true, d: "En la cadena retrasada, la primasa pone cebadores sobre los que trabaja la polimerasa. Así se forman trocitos llamados fragmentos de Okazaki." }
                ]
              },
              {
                t: "Empaquetamiento",
                d: "Cada cromosoma es una molécula de ADN unida a proteínas, sobre todo histonas, que lo condensan de forma ordenada. Para expresarse, el ADN debe estar poco condensado; para transmitirse, totalmente empaquetado.",
                c: [
                  { t: "Nucleosomas", d: "Las histonas forman su núcleo: «collar de cuentas»." },
                  { t: "Fibra de 30 nm", d: "Los nucleosomas se pliegan." },
                  { t: "Cromatina", d: "Eucromatina (más dispersa) y heterocromatina (más densa)." },
                  { t: "Cromosoma metafásico", d: "Máxima condensación: dos cromátidas unidas por el centrómero, con un brazo corto (p) y uno largo (q)." }
                ]
              }
            ]
          },
          {
            t: "5. La información genética",
            c: [
              { t: "Garrod", d: "Garrod (1909), «Inborn errors of metabolism»: el metabolismo es el nexo entre genes y fenotipo." },
              { t: "Beadle y Tatum", d: "Beadle y Tatum (1941): «un gen, una enzima». Después se amplió: un gen codifica un polipéptido. Son los genes estructurales." },
              { t: "Glosario", n: true, d: "Aminoácidos: piezas de las proteínas (hay 20). Péptido o polipéptido: cadena de aminoácidos. Proteína: uno o varios polipéptidos. Enzima: proteína que acelera reacciones químicas. Ribosoma: fábrica de proteínas, situada en el citoplasma." },
              {
                t: "Dogma central (Crick, 1970)",
                d: "ADN → transcripción → ARN → traducción → proteína. El ADN también puede duplicarse. Ojo: los apuntes lo fechan en 1970, pero Crick lo formuló en 1958 y lo reformuló en 1970.",
                c: [
                  { t: "Transcripción (núcleo)", d: "La ARN polimerasa se une al promotor (secuencia de inicio) y copia hasta la secuencia de fin siguiendo la complementariedad (A-U, G-C). Resultado: el transcrito primario (ARNm con intrones y exones)." },
                  { t: "Maduración del ARNm", d: "Se eliminan los intrones (sin información) y quedan los exones. El ARNm maduro sale del núcleo. Ojo: las diapositivas dicen que madura en el citoplasma; los apuntes y el libro, que en el núcleo, que es lo correcto." },
                  {
                    t: "Traducción (citoplasma)",
                    d: "El ribosoma lee el ARNm. Cada ARNt lleva un aminoácido y un anticodón complementario del codón del ARNm. Se forma el polipéptido.",
                    c: [
                      { t: "Triplete, codón y anticodón", n: true, d: "ADN: triplete (con T), por ejemplo ATC. ARNm: codón (con U), UAG. ARNt: anticodón (con U), AUC." },
                      { t: "ARNt", n: true, d: "Unos 80 nucleótidos en forma de hoja de trébol: el anticodón en un bucle y el aminoácido en el extremo 3'." }
                    ]
                  }
                ]
              },
              {
                t: "Código genético",
                d: "Pasa de 4 nucleótidos a 20 aminoácidos. Cada 3 nucleótidos codifican 1 aminoácido: 4³ = 64 combinaciones.",
                c: [
                  { t: "Redundante o degenerado", d: "Varios codones dan el mismo aminoácido." },
                  { t: "Sin superposición", d: "Cada base pertenece a un solo codón." },
                  { t: "Lectura lineal, sin comas", d: "Una vez empieza, el ribosoma no para hasta el STOP." },
                  { t: "Universal", d: "Lo usan todos los seres vivos." }
                ]
              }
            ]
          },
          {
            t: "6. Regulación de la expresión génica",
            d: "Todas las células tienen la misma información; la regulación decide qué genes se activan y convierte una célula en neurona, glóbulo rojo o fibra muscular.",
            c: [
              {
                t: "A corto plazo",
                d: "Transitoria y ligada al metabolismo (depende, por ejemplo, de lo que comas).",
                c: [
                  { t: "Gen regulador", d: "Codifica la proteína reguladora (factor de transcripción o represor). Esta se une a la secuencia reguladora (operador), al inicio del gen estructural, y impide o facilita que se una la ARN polimerasa. Encajan como piezas de un puzle." },
                  { t: "Correpresores", n: true, d: "Dan a la proteína reguladora la forma adecuada para unirse al ADN y BLOQUEAR la expresión." },
                  { t: "Inductores", n: true, d: "Separan del ADN a la proteína reguladora, de modo que la ARN polimerasa puede trabajar y el gen se EXPRESA." },
                  { t: "Operón lac (1961)", n: true, d: "Jacob y Monod (1961), en E. coli. Sin lactosa, el represor bloquea el operador. Con lactosa se forma alolactosa (inductor), que suelta al represor: se transcriben lacZ, lacY y lacA." }
                ]
              },
              {
                t: "A largo plazo",
                d: "Ligada al desarrollo y a la diferenciación celular. Bloqueo permanente, aunque no irreversible. Ocurre al principio del desarrollo y se hereda en la mitosis.",
                c: [
                  { t: "Homeobox", d: "Homeogenes que comparten 180 bases (60 aminoácidos). Clave para la diferenciación celular." },
                  { t: "Metilación", d: "Se añade un grupo metilo (CH₃) al ADN, lo que impide la transcripción." },
                  { t: "Condensación", d: "Grandes regiones o cromosomas enteros se condensan y la ARN polimerasa no llega a los promotores. Ejemplo: la inactivación del cromosoma X." }
                ]
              },
              { t: "¿Es ADN o no?", n: true, d: "SÍ es ADN: cebador, fragmentos de Okazaki, promotor, secuencia de fin, intrón, exón, gen estructural, gen regulador y operador. NO lo es: helicasa, ADN polimerasa, primasa, ARN polimerasa, factor de transcripción, correpresor e inductor." }
            ]
          },
          {
            t: "7. Mutaciones",
            d: "Cambios permanentes en el ADN que se producen al azar. No hay que confundirlos con la segregación ni con la recombinación.",
            c: [
              {
                t: "Clasificación",
                c: [
                  { t: "Por su causa", d: "Espontáneas o inducidas por mutágenos." },
                  { t: "Por la célula", d: "Somáticas: pasan a las células hijas, pero NO a la descendencia. Germinales: SÍ pasan a la descendencia." },
                  { t: "Por el cromosoma", d: "Autosómicas o ligadas a X o Y." },
                  { t: "Por el cambio molecular", d: "Puntuales: se sustituye un nucleótido. De marco (frameshift): se insertan o eliminan nucleótidos y se desplaza la lectura de todos los tripletes." },
                  { t: "Por sus efectos", d: "Pérdida de función: dominantes (la proteína nueva estorba a la normal) o recesivas (la normal basta). Ganancia de función: suelen ser dominantes. Letales: interrumpen un proceso vital, por ejemplo con esterilidad. Neutras: en intrones o silenciosas (el codón cambia, pero da el mismo aminoácido)." }
                ]
              },
              {
                t: "Alteraciones estructurales",
                n: true,
                d: "Cambian la estructura del cromosoma.",
                c: [
                  { t: "Deleción", n: true, d: "Se pierde un fragmento. Ejemplos: síndromes de Williams, Prader-Willi y Angelman." },
                  { t: "Duplicación", n: true, d: "Se repiten uno o varios genes." },
                  { t: "Inversión", n: true, d: "Cambia el orden de los genes. Pericéntrica: incluye el centrómero. Paracéntrica: no lo incluye." },
                  { t: "Traslocación", n: true, d: "Un fragmento cambia de cromosoma. Recíproca: intercambio entre dos cromosomas. Robertsoniana: se unen los brazos largos de dos cromosomas y se pierden los cortos (de 46 a 45 cromosomas). Causa el Down familiar." }
                ]
              },
              {
                t: "Mutaciones genómicas",
                n: true,
                d: "Cambia el número de cromosomas.",
                c: [
                  { t: "Poliploidía", n: true, d: "Más de dos juegos completos (triploidía…). En humanos lleva a aborto." },
                  { t: "Monosomía: Turner (45,X)", n: true, d: "La única monosomía compatible con la vida. Baja estatura por el gen SHOX." },
                  { t: "Trisomías sexuales", n: true, d: "47,XXX: mujer con fenotipo normal y dos corpúsculos de Barr. 47,XXY (Klinefelter): hombre con problemas de fertilidad, ginecomastia e inhibición social, y con corpúsculo de Barr. 47,XYY: hombre más alto, con dificultades de aprendizaje verbal, hiperactividad e impulsividad, sin corpúsculo de Barr." },
                  { t: "Trisomía 21: Down", n: true, d: "47 cromosomas. Alrededor del 5 % tienen 46: Down por traslocación robertsoniana 14/21." },
                  { t: "Corpúsculo de Barr", n: true, d: "Uno de los dos X de la mujer se inactiva por condensación (gen XIST) para igualar la dosis génica con los hombres. Un 15 % escapa a la inactivación, donde está el gen SHOX, en la zona pseudoautosómica." }
                ]
              }
            ]
          },
          {
            t: "8. Excepciones aparentes a Mendel",
            d: "Las leyes se cumplen, pero no se ven a simple vista.",
            c: [
              { t: "Herencia intermedia", d: "Dominancia incompleta: el heterocigoto es intermedio. Dondiego de noche: roja × blanca → F1 toda rosa → F2 1 roja : 2 rosas : 1 blanca. El fenotipo depende de cuántos alelos con pigmento hay.", n: true },
              {
                t: "Codominancia",
                d: "Se expresan los dos alelos. Grupos sanguíneos: A y B son codominantes y 0 es recesivo.",
                c: [
                  { t: "Grupos AB0", n: true, d: "A (AA o A0) tiene antígeno A y anticuerpos anti-B. B (BB o B0) tiene antígeno B y anticuerpos anti-A. AB tiene ambos antígenos y ningún anticuerpo (receptor universal). 0 (00) no tiene antígenos (donante universal)." },
                  { t: "Ejercicio tipo", n: true, d: "Madre A0 × padre B0 → 25 % AB, 25 % A, 25 % B y 25 % 0. En la tabla de las diapositivas sale 3 A : 3 B : 2 AB : 1 0." },
                  { t: "Rh", n: true, d: "Rh+ es dominante (++ o +−) y Rh− es recesivo (−−)." }
                ]
              },
              { t: "Pleiotropismo", n: true, d: "Un gen afecta a varios rasgos y puede ser dominante en unos y recesivo en otros. Ejemplo: el albinismo en ratas (falta de melanina y mayor sensibilidad)." },
              {
                t: "Epistasia",
                d: "Dos genes y un rasgo: un gen enmascara al otro; su expresión es requisito para que el otro se manifieste.",
                c: [
                  { t: "Fenotipo Bombay", n: true, d: "Una mujer aparentemente del grupo 0 (pero hh, sin sustancia H) tuvo hijos AB y B con un hombre A. Su verdadero grupo (B o AB) estaba oculto." }
                ]
              },
              { t: "Hemoglobina: depende del nivel", n: true, d: "Alelo HbβS (anemia falciforme). A nivel molecular hay codominancia (los dos tipos de globina). A nivel celular, con poco oxígeno, dominancia incompleta. Frente a la malaria, HbβS es dominante, así que el heterocigoto resiste la malaria sin tener anemia." }
            ]
          },
          {
            t: "9. Transmisión y pedigrís",
            n: true,
            d: "Herencia monogénica (un gen: rasgos mendelianos) o poligénica (varios genes: altura, inteligencia). En humanos no se pueden hacer cruces: se estudian genealogías o pedigrís.",
            c: [
              { t: "Autosómica dominante", n: true, d: "Enfermos AA o Aa; sanos aa. Si un hijo está enfermo, el padre o la madre tiene que estarlo. Ejemplos: FOXP2 y el lenguaje (familia KE), síndrome de fase adelantada del sueño e insomnio familiar fatal." },
              { t: "Autosómica recesiva", n: true, d: "Solo enferman los homocigotos (pp). Los heterocigotos son portadores. Importa la consanguinidad. Ejemplo: fenilcetonuria (PKU). Por defecto, el resto de enfermedades del tema, salvo que el enunciado diga otra cosa." },
              { t: "Ligada al sexo (X)", n: true, d: "Mujer enferma XaXa; portadora XAXa; hombre enfermo XaY. Los hombres enferman mucho más. Ejemplos: hemofilia A, daltonismo y X frágil." },
              { t: "X frágil", n: true, d: "Segunda causa de discapacidad intelectual tras el Down. Una repetición excesiva de nucleótidos hipermetila y bloquea el gen FMR-1. Más grave en hombres." },
              { t: "Trucos de examen", n: true, d: "Si un pedigrí está en blanco, descarta por orden: 1) ligada al sexo (si una hija está enferma, el padre también; si la madre está enferma, todos los hijos varones también); 2) dominante (cada hijo enfermo tiene un progenitor enfermo); 3) si no es ninguna, es recesiva." }
            ]
          },
          {
            t: "10. Genes y conducta humana",
            n: true,
            c: [
              {
                t: "Diferenciación sexual",
                n: true,
                c: [
                  { t: "Gen SRY (cromosoma Y)", n: true, d: "Gen regulador: codifica el factor determinante de testículos y activa a SOX9 (cromosoma 17). Un XY sin SRY tiene fenotipo femenino; un XX con SRY traslocado, masculino." },
                  { t: "Feminización testicular", n: true, d: "XY con testículos, pero el receptor de andrógenos está mutado (gen en el X): fenotipo femenino sin menarquia, sin órganos internos femeninos y sin vello. Demuestra que SRY y SOX9 son necesarios, pero no suficientes." },
                  { t: "Hiperplasia adrenal congénita", n: true, d: "Autosómica recesiva (gen CYP21): exceso de testosterona y poco cortisol. Mujeres XX con genitales externos masculinizados y comportamiento masculinizado." }
                ]
              },
              {
                t: "Sueño",
                n: true,
                c: [
                  { t: "Ritmo circadiano", n: true, d: "Reloj en el núcleo supraquiasmático del hipotálamo. En hámsteres, con alelos normales el ciclo es de 24 h; con un alelo TAU, de 22 h; con dos TAU, de 20 h." },
                  { t: "Fase adelantada (ASPS)", n: true, d: "Autosómica dominante. Mutación en CK1 que afecta a Per2. Se duermen entre las 18 y las 21 h y se despiertan entre las 2 y las 5 h." },
                  { t: "Fase demorada (DSPS)", n: true, d: "Afecta al 1 %. Variante de Per3. Se duermen hacia las 3 h y se despiertan entre las 10 y las 15 h." },
                  { t: "Insomnio familiar fatal", n: true, d: "Autosómica dominante. Gen PRNP (cromosoma 20), el mismo que en Creutzfeldt-Jakob: la mutación 178 con metionina en 129 da insomnio fatal; con valina en 129, Creutzfeldt-Jakob." },
                  { t: "Narcolepsia", n: true, d: "Recesiva. Somnolencia diurna, parálisis del sueño, alucinaciones y cataplejía. En perros falta el receptor de hipocretina; en humanos degeneran las neuronas que la producen." }
                ]
              },
              { t: "Hambre y obesidad", n: true, d: "Leptina: hormona de la saciedad que actúa en el hipotálamo. Coleman (1969): a los ratones ob/ob les falta la leptina y a los db/db, su receptor. También interviene el receptor de melanocortina MC4R." },
              { t: "Serotonina (5-HT)", n: true, d: "Núcleos del rafe. Niveles bajos se asocian a depresión y agresividad. Transportador SERT: con el alelo corto (S) y una infancia traumática hay más ansiedad o depresión (SS depresión severa, SL menor); LL protege. MAOA también regula los niveles de serotonina." },
              { t: "Dopamina", n: true, d: "Clave para la motivación. Poca: Parkinson. Mucha: esquizofrenia. El alelo largo del receptor D4 se asocia a la búsqueda de sensaciones, al TDAH (DRD4 en la corteza prefrontal; DAT1 en el estriado) y a las adicciones." },
              {
                t: "Impresión genómica",
                n: true,
                d: "Un gen se expresa o no según venga del padre o de la madre. Deleción en el brazo largo del cromosoma 15: si es la del padre, Prader-Willi (obesidad…); si es la de la madre, Angelman (risa nerviosa, discapacidad intelectual).",
                c: [
                  { t: "Síndrome de Williams", n: true, d: "Deleción en 7q11.2 (unos 20 genes). CI bajo y fallos espaciales y numéricos, pero un lenguaje muy bueno, mucha sociabilidad y talento musical. Apoya la teoría modular de la psicología evolucionista." },
                  { t: "Disomía uniparental", n: true, d: "Las dos copias de un cromosoma vienen del mismo progenitor. Hacen falta genes de ambos para formar embrión y placenta (si no, se forma una mola)." }
                ]
              }
            ]
          }
        ]
      },
      linea: [
        { y: 1842, t: "Nägeli descubre los cromosomas", d: "Carl Nägeli observa los cromosomas por primera vez.", g: "Genética" },
        { y: 1859, t: "Selección natural", d: "Darwin: la conducta es importante para la adaptación y heredable hasta cierto punto.", g: "Evolución" },
        { y: 1866, t: "Experimentos de Mendel", d: "Gregor Mendel publica «Experimentos sobre hibridación de plantas»: los genes no se mezclan y se heredan como unidades.", g: "Genética", n: true },
        { y: 1866.5, l: "1866", t: "Langdon Down describe el síndrome", d: "John Langdon Down lo llama «mongolismo». A finales de los 50 se vio que se debe a un cromosoma 21 extra.", g: "Conducta" },
        { y: 1869, t: "Hereditary Genius", d: "Francis Galton: la inteligencia tiene base genética. Fundador de la genética de la conducta. La fecha es una ampliación.", g: "Conducta", n: true, x: true },
        { y: 1869.5, l: "1869", t: "Miescher aísla el ADN", d: "El suizo Friedrich Miescher aísla por primera vez el ácido desoxirribonucleico.", g: "Molecular" },
        { y: 1900, t: "Redescubrimiento de Mendel", d: "Hugo de Vries, Carl Correns y Erich von Tschermak, por separado. La genética había perdido 34 años.", g: "Genética" },
        { y: 1901, t: "De Vries acuña «mutación»", d: "Cualquier cambio permanente del material genético que no se deba a la segregación ni a la recombinación.", g: "Molecular" },
        { y: 1902, t: "Teoría cromosómica de la herencia", d: "Sutton y Boveri, por separado: los genes están en los cromosomas y la meiosis explica a Mendel.", g: "Genética", n: true },
        { y: 1909, t: "Garrod: errores congénitos del metabolismo", d: "Archibald Garrod, «Inborn errors of metabolism»: el metabolismo es el nexo entre genes y fenotipo. Pasó desapercibido.", g: "Molecular" },
        { y: 1911, t: "Ligamiento y mapas genéticos", d: "Thomas H. Morgan, con moscas Drosophila: los genes cercanos se heredan juntos. Ampliación.", g: "Genética", x: true },
        { y: 1940, l: "1930–40", t: "Teoría sintética de la evolución", d: "Neodarwinismo: la evolución es un cambio en las frecuencias alélicas. Fecha aproximada.", g: "Evolución", x: true },
        { y: 1941, t: "Un gen, una enzima", d: "George Beadle y Edward Tatum.", g: "Molecular" },
        { y: 1953, t: "Doble hélice del ADN", d: "James Watson y Francis Crick describen la doble hélice del ADN en Nature.", g: "Molecular" },
        { y: 1958.5, l: "1958", t: "Replicación semiconservativa", d: "Meselson y Stahl demuestran que cada ADN hijo conserva una hebra antigua.", g: "Molecular" },
        { y: 1961, t: "Modelo del operón (Jacob y Monod)", d: "Regulación de los genes lac en bacterias: represor, operador e inductor (lactosa).", g: "Molecular", n: true },
        { y: 1961.5, l: "1961", t: "Hipótesis de Lyon", d: "Mary Lyon: el corpúsculo de Barr es un cromosoma X inactivado.", g: "Genética" },
        { y: 1962, l: "Inicios 60", t: "Perros narcolépticos", d: "Nacen camadas de perros con narcolepsia. Con cría selectiva se demuestra que la causa es un alelo recesivo (receptor de hipocretina).", g: "Conducta", n: true },
        { y: 1966, l: "1961–66", t: "Se descifra el código genético", d: "Nirenberg, Severo Ochoa y Khorana: codones de tres nucleótidos, 64 combinaciones.", g: "Molecular" },
        { y: 1969, t: "Ratones obesos ob y db", d: "Coleman: a los ob/ob les falta una hormona (la leptina) y a los db/db, su receptor.", g: "Conducta", n: true },
        { y: 1970, t: "Dogma central", d: "Francis Crick: ADN → ARN → proteína. Es la fecha del manual; Crick ya lo había esbozado en 1958.", g: "Molecular", n: true },
        { y: 2000, t: "Genoma humano secuenciado", d: "Terminado en 2000 según el manual (en realidad fue el borrador; se completó en 2003). Unos 20.000 genes y 3.100 millones de pares de bases.", g: "Molecular" },
        { y: 2001, t: "FOXP2 y la familia KE", d: "Mutación dominante de FOXP2 que causa dispraxia verbal y problemas de lenguaje.", g: "Conducta" },
        { y: 2006, t: "Nobel por el ARN de interferencia", d: "Craig Mello y Andrew Fire: el ARNi bloquea la expresión de genes con gran especificidad.", g: "Molecular" }
      ]
    },
    {
      n: 3,
      titulo: "Genética cuantitativa de la conducta",
      resumen: "Rasgos poligénicos y continuos, alelos aditivos, heredabilidad (amplia y estricta), cría selectiva, estudios de gemelos y familias (Falconer) y genética cuantitativa de la inteligencia y la psicopatología.",
      mapa: {
        t: "Genética cuantitativa de la conducta",
        d: "Estudia los rasgos continuos (casi siempre poligénicos) y trata de averiguar qué parte de las diferencias entre los individuos de una población se debe a diferencias genéticas y qué parte a diferencias ambientales.",
        c: [
          {
            t: "1. Rasgos cualitativos y cuantitativos",
            c: [
              { t: "Rasgos mendelianos (cualitativos)", d: "Monogénicos (un solo gen, que puede tener varios alelos), discretos (sin valores intermedios) y cualitativos (categorías). Mendel, guisantes de tallo largo × enano: F1 toda alta; F2 3:1 (787 altas y 277 enanas, 2,84:1).", n: true },
              { t: "Rasgos cuantitativos (continuos)", d: "Casi siempre poligénicos: varios genes, cada uno aporta una cantidad al fenotipo. Se distribuyen según la curva normal (campana de Gauss). Kolreuter, tabaco alto × enano: F1 de altura intermedia; F2 distribuida en campana.", n: true },
              { t: "Excepción: el dondiego de noche", d: "Rasgo monogénico con fenotipo intermedio: herencia intermedia o dominancia incompleta (roja × blanca → rosa).", n: true },
              { t: "Galton, fundador", d: "Primo de Darwin. No solo se heredan rasgos físicos, también la conducta. Pionero en estudiar la herencia de la inteligencia. La genética cuantitativa estudia causas próximas: factores ontogenéticos (diferencias entre individuos de la misma especie).", n: true },
              { t: "Plomin: tres enfoques", d: "La genética de la conducta puede centrarse en el gen, en la fisiología o partir de la conducta para averiguar sus influencias genéticas o ambientales (pregunta de examen, feb 2026).", x: true },
              { t: "Identificar los genes (QTL)", d: "Loci de rasgos cuantitativos estudiados con asociación genómica amplia (GWAS). Problema: cada alelo explica solo una pequeña parte de la variación. Color de la piel: al menos 3 genes, entre ellos MC1R (receptor de melanocortina 1) y MATP.", n: true }
            ],
            n: true
          },
          {
            t: "2. Alelos aditivos",
            c: [
              { t: "Nilsson-Ehle (1908)", d: "Trigo rojo (AABB) × blanco (aabb): F1 rosa; F2 1/16 blanco y 15/16 coloreado. El color dependía de 2 genes con 2 alelos: A y B aportan una unidad de pigmento, a y b no.", n: true },
              { t: "Alelos aditivos", d: "Alelos cuyo valor se suma al de otros para explicar el fenotipo.", n: true },
              { t: "Dosis génica", d: "Número de veces que está un alelo en el genotipo: 0, 1 (heterocigoto) o 2 (homocigoto).", n: true },
              { t: "Valor aditivo, genotípico y fenotípico", d: "Valor aditivo: lo que aporta cada alelo. Valor genotípico de un alelo = dosis × valor aditivo. Valor fenotípico (total) = suma de todos los alelos.", n: true },
              { t: "Cuántos fenotipos salen", d: "Cruce de heterocigotos: 1 gen → 3 fenotipos (1:2:1); 2 genes → 4 gametos, 16 combinaciones, 5 fenotipos (1:4:6:4:1); 3 genes → 8 gametos, 64 combinaciones, 7 fenotipos. Regla: 2n + 1 fenotipos.", n: true },
              { t: "Efecto de dominancia", d: "Si la dominancia es completa, basta una copia del alelo dominante para el efecto máximo: el heterocigoto vale lo mismo que el homocigoto dominante y los valores no siguen la dosis génica.", n: true }
            ],
            n: true
          },
          {
            t: "3. Heredabilidad",
            c: [
              { t: "Varianza fenotípica", d: "La varianza mide las diferencias. VT (varianza total o fenotípica) = VG (genética) + VA (ambiental). Galton: natura (genes) y nurtura (ambiente).", n: true },
              { t: "Definición", d: "Heredabilidad: proporción de la variabilidad fenotípica de una población atribuible a diferencias genéticas. Número entre 0 y 1. H² = VG / VT. Ambientalidad = VA / VT.", n: true },
              { t: "East (1920): Nicotiana longiflora", d: "Longitud de la corola. Las líneas puras (P) y la F1 son genéticamente homogéneas: su varianza (8,76) es solo ambiental. F2: VT = 40,96. VG = 40,96 − 8,76 = 32,2. H² = 32,2 / 40,96 = 0,79. No significa que el 79 % de la flor se deba a los genes.", n: true },
              { t: "Sentido amplio y estricto", d: "VG = VGa (aditiva) + VGd (dominancia) + VGi (epistasia). Amplio: H² = (VGa + VGd + VGi) / VT. Estricto: h² = VGa / VT, la que explica el éxito de la cría selectiva.", n: true },
              { t: "Intralocus e interloci", d: "Dominancia = interacción intralocus (alelos del mismo gen). Epistasia = interacción interloci (un gen afecta a la expresión de otro de distinto locus): ratón albino, fenotipo Bombay.", n: true },
              { t: "Qué estudio da qué heredabilidad", d: "Entre hermanos (MZ, DZ, hermanos completos) → sentido amplio. Entre padres e hijos, medio hermanos y cría selectiva → sentido estricto. La epistasia solo la comparten al 100 % los MZ; la dominancia no se comparte entre padres e hijos.", n: true }
            ],
            n: true
          },
          {
            t: "4. Cría selectiva",
            c: [
              { t: "Selección artificial", d: "Se eligen como reproductores los mejores ejemplares. Funciona con rasgos anatómicos, fisiológicos y conductuales. Requiere variabilidad genética y alta heredabilidad: sin variabilidad genética no hay heredabilidad.", n: true },
              { t: "Tolman y Tryon: ratas listas y torpes", d: "Cría selectiva por la eficacia para aprender un laberinto con comida como refuerzo: la capacidad de aprendizaje está muy influida por los genes.", n: true },
              { t: "Campo abierto", d: "Ratones seleccionados por su actividad en campo abierto, que mide la ansiedad: más actividad ambulatoria = menos ansiedad. Indica muchos genes aditivos.", n: true },
              { t: "Johannsen: alubias Phaseolus", d: "Peso de las semillas. M = 403,5; M' (seleccionadas) = 691,7; M'' (descendencia) = 609,1. S = M' − M = 288,2. R = M'' − M = 205,6. h² = R / S = 0,71.", n: true },
              { t: "Fórmulas", d: "Diferencial de selección S = M' − M. Respuesta a la selección R = M'' − M. h² = R / S, y por tanto R = h² × S. Es heredabilidad en sentido estricto.", n: true }
            ],
            n: true
          },
          {
            t: "5. Gemelos y familias",
            c: [
              { t: "Parentesco genético", d: "MZ 1; DZ, hermanos completos y padres-hijos 0,5; medio hermanos, abuelos-nietos y tíos-sobrinos 0,25; primos 0,125. h² = correlación / parentesco (entre MZ, h² = r; con 0,5, multiplica por 2; con 0,25, por 4).", n: true },
              { t: "Falconer (1996)", d: "Sin gemelos criados por separado: H² = 2 (rMZ − rDZ), que elimina el ambiente compartido. Ambiente compartido c² = 2 rDZ − rMZ. Ambiente no compartido e² = 1 − rMZ.", n: true },
              { t: "Cómo se interpreta", d: "rMZ > rDZ → los genes importan. rMZ = rDZ → importa el ambiente.", n: true },
              { t: "Supuestos", d: "El ambiente no correlaciona ni interactúa con los genes, y las correlaciones genes-ambiente son iguales en todos los parentescos (por ejemplo, que los MZ no se tratan de forma más parecida). Por eso los valores son aproximados.", n: true }
            ],
            n: true
          },
          {
            t: "6. Limitaciones",
            c: [
              { t: "Población y momento", d: "La heredabilidad solo vale para la población estudiada y en el momento estudiado.", n: true },
              { t: "Cooper y Zubek (1958)", d: "Ratas listas y torpes de Tryon criadas en ambiente normal, enriquecido o empobrecido. Las diferencias solo se mantuvieron en el normal: el enriquecido suple la desventaja de las torpes y el empobrecido anula la ventaja de las listas. Interacción genotipo-ambiente.", n: true },
              { t: "Conclusiones", d: "Una heredabilidad alta no significa que el ambiente no influya. Puede ser r = 0 con padres adoptivos y r = 1 con los biológicos y, aun así, la media del rasgo ser igual a la de los adoptivos.", n: true }
            ],
            n: true
          },
          {
            t: "7. Conducta humana",
            c: [
              { t: "Inteligencia", d: "El factor g correlaciona con casi todos los test cognitivos. El CI solo indica la posición en la población (percentil). Heredabilidad alta, sobre todo aditiva; ambiente compartido (c²) casi nulo. Capacidades específicas (verbal, espacial, memoria): h² ≈ 0,5.", n: true },
              { t: "Aumenta con la edad", d: "rMZ = 0,68 ≈ rDZ a los 3-6 meses; rMZ = 0,83 y rDZ = 0,54 a los 15 años. Sube la heredabilidad y baja el peso del ambiente: cada uno busca el ambiente que encaja con sus genes. También es mayor cuanto mayor es el estatus.", n: true },
              { t: "Esquizofrenia", d: "Alucinaciones, falsas creencias, no distingue lo real de lo imaginario; paranoia. Incidencia del 1 %. Concordancia gemelar. Cuatrillizas que la desarrollaron todas entre los 22 y 24 años.", n: true },
              { t: "Trastornos del humor", d: "Bipolar: 1 %. Depresión unipolar: 5 %, el doble en mujeres; el 15-20 % acaba en suicidio.", n: true },
              { t: "Ansiedad", d: "TOC, ataques de pánico y fobias (agorafobia) también tienen influencia genética.", n: true },
              { t: "Personalidad y otros rasgos", d: "Rasgos y trastornos de personalidad, orientación sexual, tendencias políticas y religiosidad: heredabilidad en torno al 40 %.", n: true },
              { t: "El más heredable: autismo", d: "En el examen de febrero de 2024 se preguntó qué trastorno tiene la heredabilidad de riesgo más alta: autismo, frente a depresión, TOC o pánico.", x: true }
            ],
            n: true
          }
        ]
      },
      linea: [
        { y: 1761, l: "1761-66", t: "Kolreuter: tabaco", d: "Josef Gottlieb Kolreuter cruza tabaco alto y enano: F1 intermedia y F2 en campana. Fecha: ampliación.", g: "Genética", x: true },
        { y: 1866, t: "Mendel", d: "Rasgos discretos del guisante: F2 3:1 (787 altas y 277 enanas).", g: "Genética", n: true },
        { y: 1869, t: "Galton: Hereditary Genius", d: "Fundador de la genética cuantitativa: también se hereda la conducta. Fecha: ampliación.", g: "Conducta", x: true },
        { y: 1903, t: "Johannsen: alubias", d: "Selección por el peso de las semillas de Phaseolus: h² = R / S = 0,71. Fecha: ampliación.", g: "Genética", x: true },
        { y: 1908, t: "Nilsson-Ehle: trigo", d: "Color del grano debido a 2 genes con alelos aditivos: F2 1/16 blanco.", g: "Genética", n: true },
        { y: 1920, t: "East: Nicotiana longiflora", d: "Varianzas de la corola: VA 8,76, VT 40,96, H² 0,79.", g: "Genética", n: true },
        { y: 1940, t: "Tolman y Tryon: ratas listas y torpes", d: "Cría selectiva por aprendizaje de laberintos. Tolman empezó en 1924 y Tryon lo completó. Fechas: ampliación.", g: "Conducta", x: true },
        { y: 1958, t: "Cooper y Zubek", d: "Ambiente enriquecido y empobrecido borran las diferencias: interacción genotipo-ambiente.", g: "Conducta", n: true },
        { y: 1996, t: "Fórmulas de Falconer", d: "H² = 2 (rMZ − rDZ), c² = 2 rDZ − rMZ, e² = 1 − rMZ.", g: "Genética", n: true }
      ]
    },
    {
      n: 4,
      titulo: "La evolución",
      resumen: "De Lamarck a Darwin y la teoría sintética; genética de poblaciones y Hardy-Weinberg; variabilidad, mutación, migración y deriva; eficacia biológica y tipos de selección; especiación, tipos de evolución y extinción.",
      mapa: {
        t: "La evolución",
        d: "Cambio en la diversidad y la adaptación de las poblaciones de organismos, o transformación de unas especies en otras. La teoría sintética es el único marco para comprender el comportamiento humano.",
        c: [
          {
            t: "1. Antecedentes",
            c: [
              { t: "Antes de Darwin", d: "Transformismo radical (generación espontánea) y creacionismo (diseño divino, concepción estática).", n: true },
              { t: "Pilares del siglo XIX", d: "Antigüedad de la Tierra (cientos de millones de años), fósiles (continuidad de la vida), las especies no son inmutables y presentan parecidos que permiten relacionarlas.", n: true },
              { t: "Lamarck (1809)", d: "«Philosophie Zoologique». Dos principios falsos: la función crea el órgano (uso y desuso, el cuello de la jirafa) y la herencia de los caracteres adquiridos. La evolución parte de la necesidad (besoin) del organismo, es determinista y busca la perfección.", n: true }
            ],
            n: true
          },
          {
            t: "2. Darwin",
            c: [
              { t: "El Beagle (1831-1836)", d: "Galápagos: 13 especies de pinzones con picos distintos (semillas o insectos) y tortugas con caparazón distinto en cada isla. Divergencia de una población colonizadora y aislamiento geográfico.", n: true },
              { t: "Wallace", d: "Llegó a la misma conclusión de forma independiente; Darwin lo documentó y explicó exhaustivamente.", n: true },
              { t: "Influencias", d: "Los naturalistas, la cría selectiva de agricultores y ganaderos, «Principios de Geología» de Lyell (cambios lentos y graduales por leyes constantes) y el «Ensayo sobre el principio de la población» de Malthus (las poblaciones crecen más que los recursos).", n: true },
              { t: "El origen de las especies (1859)", d: "Seis ideas: crecimiento exponencial de la población, límite de recursos, gran variabilidad, gran parte heredada, lucha por la existencia y selección natural con éxito reproductivo desigual.", n: true },
              { t: "Contra Lamarck", d: "Relación de parentesco entre especies; las diferencias se deben a la selección natural, no a la voluntad ni a la generación espontánea; la evolución no busca la perfección sino la adaptación.", n: true },
              { t: "Pilares", d: "Variabilidad, herencia y selección natural. Darwin no supo explicar la variabilidad ni la herencia: Mendel ya había publicado, pero no se conocía.", n: true }
            ],
            n: true
          },
          {
            t: "3. Teoría sintética (neodarwinismo)",
            c: [
              { t: "Genética", d: "La variabilidad viene de la recombinación y las mutaciones. La selección cambia las frecuencias alélicas y genotípicas. Destierra la herencia de los caracteres adquiridos y la tendencia a la perfección.", n: true },
              { t: "Sistemática: Mayr (1942)", d: "«Systematics and the origin of species»: concepto biológico de especie. La especie es un conjunto de variedades geográficas adaptadas a ambientes locales.", n: true },
              { t: "Paleontología", d: "El registro fósil muestra cambios pequeños que se extienden poco a poco: aparición gradual de especies.", n: true },
              { t: "Micro y macroevolución", d: "Microevolución: genética de poblaciones, variabilidad y selección (necesaria pero no suficiente). Macroevolución: especiación y extinción.", n: true }
            ],
            n: true
          },
          {
            t: "4. Genética de poblaciones",
            c: [
              { t: "Conceptos", d: "Población: individuos que se reproducen entre sí en el mismo espacio y tiempo. Acervo génico: todos los alelos de todos los genes de todos los individuos.", n: true },
              { t: "Frecuencias genotípicas", d: "D = d/N, H = h/N, R = r/N. D + H + R = 1.", n: true },
              { t: "Frecuencias alélicas", d: "p = D + H/2; q = R + H/2; p + q = 1. Ejemplo: 500 personas, 250 AA, 100 aa → 150 Aa; D 0,5, H 0,3, R 0,2; p 0,65, q 0,35.", n: true },
              { t: "Hardy-Weinberg (1908)", d: "Hardy y Weinberg, de forma independiente: las frecuencias se mantienen constantes si la población es grande, hay apareamiento al azar, no hay migración, todos los genotipos son igual de fértiles y viables y no hay mutación. p² + 2pq + q² = 1.", n: true },
              { t: "Qué permite", d: "En equilibrio, a unas frecuencias alélicas solo les corresponden unas genotípicas y viceversa. Fuera del equilibrio no se pueden calcular unas a partir de otras.", n: true }
            ],
            n: true
          },
          {
            t: "5. Variabilidad genética",
            c: [
              { t: "Fuentes", d: "Recombinación en la meiosis (origen de la variabilidad) y mutación (crea alelos nuevos, al azar). Sin variabilidad no hay evolución.", n: true },
              { t: "Datos", d: "Entre un 33 y un 50 % de los genes que codifican proteínas tienen más de un alelo; 4-15 % de loci en heterocigosis por individuo; unos 2^1330 gametos posibles por persona; una diferencia cada 1250 pb entre dos personas.", n: true },
              { t: "CCR5 Δ32 y el sida", d: "Deleción de 32 pb que da una proteína más corta e impide que el VIH se ancle a los linfocitos T. +/+ susceptibles; +/Δ32 progresión más lenta; Δ32/Δ32 bastante resistentes (no inmunes).", n: true },
              { t: "Polimorfismo", d: "Alelos con frecuencia > 1 % que persisten largo tiempo. SNP: polimorfismo de nucleótido simple, por mutación puntual. Seleccionistas frente a teoría neutralista de Kimura (se mantienen por azar).", n: true },
              { t: "Sesgo de codón", d: "Los codones sinónimos no se usan al azar: unos son más eficientes. Indica que la selección actúa también ahí.", n: true },
              { t: "Mutación preadaptativa", d: "La mutación ocurre antes y al margen de la necesidad; el ambiente decide si es buena o mala (técnica de la placa replicada). Lamarck la creía postadaptativa.", n: true }
            ],
            n: true
          },
          {
            t: "6. Migración y deriva",
            c: [
              { t: "Migración", d: "Flujo de genes hacia dentro o fuera de una población. Puede introducir alelos nuevos. Ejemplo: grupos sanguíneos AB0 y Rh.", n: true },
              { t: "Deriva genética", d: "Cambio de las frecuencias alélicas por azar, sobre todo en poblaciones pequeñas.", n: true },
              { t: "Efecto fundador (Mayr)", d: "De pocos a muchos: una población nueva fundada por muy pocos individuos (islas). Los cambios son más rápidos.", n: true },
              { t: "Cuello de botella", d: "De muchos a pocos: un cambio brusco reduce la población. Pierde variabilidad: más endogamia y homocigosis (riesgo de extinción) o cambio evolutivo por deriva.", n: true }
            ],
            n: true
          },
          {
            t: "7. Selección natural",
            c: [
              { t: "Eficacia biológica (w)", d: "Fitness o valor adaptativo: proporción de descendientes en la siguiente generación. w = n / N (descendientes del grupo / del grupo que más tiene). Acondroplasia: 0,25 / 1,27 = 0,2.", n: true },
              { t: "Coeficiente de selección (s)", d: "s = 1 − w. Relación inversa con w. Acondroplasia: s = 0,8.", n: true },
              { t: "Sobre alelos", d: "Negativa o depuradora: elimina alelos dañinos. Positiva o diversificadora: preserva los beneficiosos.", n: true },
              { t: "Sobre genotipos", d: "Codominante: elimina alelos recesivos dañinos. Sobredominancia: favorece al heterocigoto. Subdominancia: va contra el heterocigoto.", n: true },
              { t: "Direccional", d: "Elimina un extremo y la media se desplaza. Melanismo industrial de las mariposas.", n: true },
              { t: "Estabilizadora", d: "Elimina ambos extremos y favorece los intermedios. Peso al nacer.", n: true },
              { t: "Disruptiva", d: "Favorece ambos extremos y va contra los intermedios. Enzimas de Drosophila con temperaturas óptimas distintas.", n: true },
              { t: "Selección sexual", d: "Cualquier desviación del apareamiento al azar. Causa el dimorfismo sexual. Chimpancés: cuerpo y caninos grandes (competencia por la cópula), testículos y pene grandes (por la fecundación).", n: true },
              { t: "Polimorfismo equilibrado", d: "La selección mantiene la variabilidad. 1) Superioridad del heterocigoto: anemia falciforme (HbA HbS) y malaria. 2) Selección dependiente de frecuencia: complejo mayor de histocompatibilidad (cromosoma 6), Drosophila de ojos raros, depredador-presa.", n: true }
            ],
            n: true
          },
          {
            t: "8. Especiación",
            c: [
              { t: "Concepto biológico de especie", d: "Poblaciones naturales reproductivamente aisladas cuyos miembros se cruzan y tienen descendencia fértil. Requiere divergencia genética y aislamiento reproductor.", n: true },
              { t: "Anagénesis y cladogénesis", d: "Anagénesis (evolución filética): una especie se transforma poco a poco en otra (selección direccional). Cladogénesis: una población se divide en ramas (selección disruptiva).", n: true },
              { t: "Alopátrica (Mayr, 1942)", d: "La más común: barreras geográficas. Australia: marsupiales frente a placentarios.", n: true },
              { t: "Aislamiento postcigótico", d: "Inviabilidad del híbrido (cabra × oveja), esterilidad (mula) o menor viabilidad en la F2 (Drosophila pseudoobscura × persimilis). Derrocha recursos.", n: true },
              { t: "Aislamiento precigótico", d: "Etológico (cortejo, el más fuerte), estacional, mecánico, ecológico y gamético.", n: true },
              { t: "Simpátrica", d: "Sin separación física, más frecuente en plantas. Poliploidía: gametos 2n, autofecundación, individuo 4n aislado.", n: true }
            ],
            n: true
          },
          {
            t: "9. El hecho de la evolución",
            c: [
              { t: "Antecesor común", d: "Hace unos 3500 millones de años: todos usamos ácidos nucleicos y un código genético similar.", n: true },
              { t: "Cantidad de ADN", d: "Su aumento crea genes nuevos (poliploidía o duplicación). Genes homólogos: parálogos (duplicación y nueva función, hemoglobina) y ortólogos (especiación y misma función). No hay relación entre cantidad de ADN y tamaño o posición filogenética.", n: true },
              { t: "Homología y analogía", d: "Homología: parecido por antepasado común. Analogía: parecido funcional sin herencia común.", n: true },
              { t: "Evolución convergente", d: "Soluciones parecidas e independientes a problemas parecidos. Marsupiales y placentarios (también llamada evolución paralela).", n: true },
              { t: "Coevolución", d: "Presiones selectivas recíprocas entre especies: depredador-presa, flores e insectos polinizadores, mimetismo (Eristalis tenax).", n: true },
              { t: "Ritmo evolutivo", d: "Radiación adaptativa: diversificación rápida al ocupar nichos vacíos (pinzones, mamíferos tras los dinosaurios). Rápido para los paleontólogos, lento para los genetistas (cambios desde 200 generaciones).", n: true },
              { t: "Extinción", d: "El 99,9 % de las especies se ha extinguido; sin extinción no habría evolución. En 300 años los humanos han multiplicado la extinción por 1000.", n: true }
            ],
            n: true
          }
        ]
      },
      linea: [
        { y: 1798, t: "Malthus: Ensayo sobre la población", d: "Las poblaciones crecen más que los recursos. Fecha: ampliación.", g: "Evolución", x: true },
        { y: 1809, t: "Lamarck: Philosophie Zoologique", d: "Uso y desuso y herencia de los caracteres adquiridos.", g: "Evolución", n: true },
        { y: 1830, t: "Lyell: Principios de Geología", d: "Cambios lentos y graduales por leyes constantes. Fecha: ampliación.", g: "Evolución", x: true },
        { y: 1831, l: "1831-36", t: "Viaje del Beagle", d: "Darwin observa los pinzones y las tortugas de las Galápagos.", g: "Evolución", n: true },
        { y: 1859, t: "El origen de las especies", d: "Darwin: variabilidad, herencia y selección natural. Wallace llegó a lo mismo de forma independiente.", g: "Evolución", n: true },
        { y: 1908, t: "Equilibrio de Hardy-Weinberg", d: "Godfrey H. Hardy (Cambridge) y Wilhelm Weinberg (Stuttgart), de forma independiente.", g: "Genética", n: true },
        { y: 1942, t: "Mayr: Systematics and the origin of species", d: "Concepto biológico de especie y especiación alopátrica. Teoría sintética.", g: "Evolución", n: true },
        { y: 1968, t: "Teoría neutralista", d: "Motoo Kimura: los polimorfismos se mantienen por azar. Fecha: ampliación.", g: "Genética", x: true }
      ]
    },
    {
      n: 5,
      titulo: "Ecología del comportamiento",
      resumen: "Etología clásica y psicología comparada, pautas de acción fija y estímulos desencadenantes, las cuatro preguntas de Tinbergen, impronta, sociobiología y psicología evolucionista, optimización y teoría de juegos, sistemas de apareamiento, altruismo y conflictos familiares.",
      mapa: {
        t: "Ecología del comportamiento",
        d: "Estrategia evolucionista para estudiar la conducta: establece hasta qué punto la conducta de los organismos maximiza su aptitud inclusiva y sigue estrategias óptimas.",
        c: [
          {
            t: "1. Historia",
            c: [
              { t: "Del funcionalismo a la ecología", d: "Tras Darwin, William James propuso estudiar mente y conducta como procesos adaptativos. La psicología comparada (Bitterman) y la etología confluyeron en la ecología del comportamiento.", n: true },
              { t: "Etología clásica", d: "Europa, formación zoológica (Lorenz y Tinbergen). Pájaros, peces e insectos. Énfasis en el instinto (innato). Observación en el medio natural y experimentos de campo.", n: true },
              { t: "Psicología comparada", d: "Estados Unidos, formación psicológica (Bitterman). Ratas y palomas. Énfasis en el aprendizaje. Laboratorio, control de variables y estadística.", n: true }
            ],
            n: true
          },
          {
            t: "2. El instinto",
            c: [
              { t: "Origen de la etología (1930)", d: "Los etólogos ven en el medio natural conductas innatas y sofisticadas (nidos, cortejo, comunicación) que no dependen de la experiencia.", n: true },
              { t: "Lorenz", d: "La conducta instintiva es un despliegue coordinado de reflejos ordenados en secuencia y provocados por estímulos biológicamente significativos. Detrás hay mecanismos neurales específicos. Los patrones típicos de especie sirven, como la anatomía, para trazar la filogenia.", n: true },
              { t: "Disciplinas afines", d: "La etología comparte campo con la endocrinología conductual. Neuroetología = etología + neurociencia.", n: true },
              { t: "Instinto y aprendizaje", d: "Los patrones innatos pueden cambiar con la experiencia y el aprendizaje no es generalista. La impronta es un aprendizaje biológicamente preparado.", n: true }
            ],
            n: true
          },
          {
            t: "3. Las cuatro preguntas de Tinbergen",
            c: [
              { t: "On the aims and methods of ethology (1963)", d: "Tinbergen, Nobel en 1973. Para explicar del todo una conducta hay que responder cuatro preguntas.", n: true },
              { t: "Causación", d: "¿Qué mecanismos la explican? Causa próxima.", n: true },
              { t: "Ontogenia", d: "¿Cómo se desarrolla en el individuo? Causa próxima.", n: true },
              { t: "Función", d: "¿Cómo favorece la supervivencia y la reproducción? Causa última.", n: true },
              { t: "Evolución", d: "¿Cuál es su historia filogenética? Causa última.", n: true },
              { t: "Quién estudia qué", d: "Causas últimas (por qué): sociobiología y psicología evolucionista. Causas próximas (cómo): etología, neuroetología, conductismo, psicobiología del desarrollo, neuroendocrinología, neuropsicología y psicología fisiológica.", n: true }
            ],
            n: true
          },
          {
            t: "4. Pautas de acción fija (PAF)",
            c: [
              { t: "Definición", d: "Patrones conductuales típicos de especie: conductas complejas que se ejecutan sin retroalimentación sensorial.", n: true },
              { t: "Características", d: "Estereotipadas, complejas (secuencia ordenada de reflejos), típicas de la especie, provocadas por un estímulo muy específico (EDI), autoinhibidas, autorreguladas, independientes de la experiencia, con carácter consumatorio y base genética.", n: true },
              { t: "Ganso y el huevo", d: "El ganso recupera el huevo que rueda fuera del nido con el pico; si el huevo se escapa, sigue el movimiento hasta el nido (autorregulada). Un huevo más grande (supernormal) provoca más respuesta.", n: true },
              { t: "Dónde aparecen", d: "Sobre todo en interacciones sociales: comunicación, cortejo, apareamiento, crianza y agresión.", n: true }
            ],
            n: true
          },
          {
            t: "5. Causas próximas",
            c: [
              { t: "Estímulo desencadenador innato (EDI)", d: "Estímulo-signo muy específico que dispara una PAF. Petirrojo: el pecho rojo. Pez espinoso: vientre rojo (territorio) o rojo e hinchado (cortejo). Gaviota arenquera: pico largo y fino, amarillo con mancha roja, contraste y movimiento hacia abajo.", n: true },
              { t: "Estímulos supernormales", d: "Exagerados: provocan respuestas más intensas y frecuentes que los reales. Prueba de los EDI, pero no son adaptativos. Cuco: pico muy abierto. Bebés de 2 meses sonríen a una máscara con dos puntos.", n: true },
              { t: "Mecanismo desencadenador innato (MDI)", d: "Lorenz y Tinbergen: circuito neural que procesa el EDI y coordina la PAF (EDI → MDI → PAF). Lo estudia la neuroetología.", n: true },
              { t: "Lordosis de la rata", d: "PAF de la hembra receptiva. Necesita estrógenos (estro cada 4-5 días o estrógenos y progesterona) y estimulación táctil de flancos, base de la cola y perineo (EDI). Integra el hipotálamo (medial anterior y ventromedial); en el área preóptica los estrógenos inhiben.", n: true },
              { t: "Motivación y emoción", d: "Cambios del medio interno. Temporales y reversibles: motivacionales (hambre, sed, sueño); favorecen unas respuestas, inhiben otras y cambian la sensibilidad. Poco reversibles: genéticos, ontogenéticos o de aprendizaje. Las emociones facilitan conductas biológicamente significativas.", n: true }
            ],
            n: true
          },
          {
            t: "6. Ontogenia: la impronta",
            c: [
              { t: "Natura-nurtura", d: "La etología mostró que toda conducta resulta de la interacción entre herencia y ambiente.", n: true },
              { t: "Impronta o troquelado", d: "Lorenz (Prägung): un individuo adquiere preferencia por interactuar social o sexualmente con un tipo de individuos por la experiencia.", n: true },
              { t: "Impronta filial", d: "Los gansos siguieron a Lorenz. Ocurre en un periodo crítico tras nacer y es irreversible. Su función es adaptativa.", n: true },
              { t: "Impronta sexual", d: "Temprana, antes de la madurez; se expresa en la madurez; quien actúa de estímulo no es el objeto sexual; mecanismo de aislamiento reproductivo (los machos dependen más); apareamiento selectivo.", n: true },
              { t: "Canto de las aves", d: "Desde innato (cuco) hasta muy aprendido (loro). Pinzón: aprende en la pubertad y a los 10 meses ya no puede aprender más. Gorrión de corona blanca: cristaliza antes de la pubertad; necesita oír a otros y oírse; ya cristalizado no cambia aunque quede sordo.", n: true },
              { t: "Efectos de la testosterona", d: "Organizacional: en el periodo crítico temprano organiza el cerebro. Activacional: en el adulto activa la conducta (monta). Sin organización masculina, la testosterona adulta no provoca monta y aparece lordosis.", n: true }
            ],
            n: true
          },
          {
            t: "7. Sociobiología y psicología evolucionista",
            c: [
              { t: "Adaptacionismo", d: "La conducta es fruto de la selección natural y forma parte de las adaptaciones de la especie. Adaptación como aptitud inclusiva (sociobiología) o como órgano diseñado para una función (psicología evolucionista).", n: true },
              { t: "Sociobiología", d: "Teoría sintética + sociología. Crawford: «estudio sistemático de las bases biológicas de todas las conductas sociales». Los organismos son máquinas que maximizan su aptitud.", n: true },
              { t: "Hamilton (1964)", d: "El altruismo reproductivo solo se explica por parentesco. Aptitud inclusiva = directa (hijos) + indirecta (ayudando a parientes). Selección por parentesco.", n: true },
              { t: "Altruismo recíproco", d: "El que no se basa en el parentesco (Trivers).", n: true },
              { t: "Psicología evolucionista", d: "Los organismos ejecutan adaptaciones. Teoría modular: la mente son módulos (algoritmos darwinianos) independientes y específicos. Ejemplo: autistas superdotados (módulo de teoría de la mente débil).", n: true },
              { t: "Ambiente de adaptación evolutiva (AAE)", d: "Explica conductas universales hoy no adaptativas (fobias a arañas o alturas): fueron útiles en el ambiente original, que ha cambiado más rápido que los módulos. La tolerancia a la lactosa en adultos (ganadería, menos de 7000 años) muestra que la evolución puede ser rápida.", n: true }
            ],
            n: true
          },
          {
            t: "8. Optimización y forrajeo",
            c: [
              { t: "Optimización", d: "Estrategias para obtener el máximo beneficio con el mínimo coste. Teoría de optimización: un individuo frente al mundo. Teoría de juegos: un individuo frente a otro.", n: true },
              { t: "Forrajeo óptimo", d: "Se valora el beneficio neto (energía obtenida − gastada) según la calidad de la comida, el tiempo de búsqueda y el de preparación, y las limitaciones de la especie.", n: true },
              { t: "Estorninos", d: "Hasta 400 viajes al nido. Tasa = energía / (tiempo de viaje + manipulación). Teorema de los rendimientos decrecientes: cuanto más largo el viaje, más larvas por viaje.", n: true },
              { t: "Mosca del estiércol", d: "Scathophaga stercoraria: copula más tiempo con la hembra cuanto más le costó encontrarla.", n: true },
              { t: "La dieta del alce", d: "Necesita sodio (plantas acuáticas, poco calóricas) y energía (plantas terrestres). Come plantas acuáticas solo lo imprescindible para el sodio.", n: true }
            ],
            n: true
          },
          {
            t: "9. Teoría de juegos",
            c: [
              { t: "Jugadores", d: "Egoístas racionales que siguen la estrategia que les da más utilidad. La aptitud depende de lo que hagan los demás. Si la conducta real no coincide con la óptima: factores olvidados o un AAE distinto.", n: true },
              { t: "Estrategia evolutivamente estable (EEE)", d: "Si la adopta la mayoría, ninguna otra puede invadirla. E(K1,K1) > E(K2,K1); o bien, si son iguales, E(K1,K2) > E(K2,K2).", n: true },
              { t: "Halcones y palomas", d: "H contra P: V y 0. P contra P: V/2. H contra H: (V − C)/2. Si V > C, halcón es EEE. Paloma nunca lo es. Si C > V, población mixta con V/C de halcones (V = 2, C = 10 → 20 %).", n: true },
              { t: "Dilema del prisionero", d: "Callar los dos: 1 año cada uno; confesar los dos: 5; uno confiesa: libre y 20 el otro. Confesar (defraudar) es la EEE aunque cooperar sería mejor para ambos.", n: true },
              { t: "Tragedia de los comunes", d: "Sobreexplotar un recurso común: restringirse voluntariamente no es evolutivamente estable.", n: true },
              { t: "Conducir por la izquierda", d: "Una estrategia no es mejor que otra; una vez implantada por la mayoría, no puede ser desplazada.", n: true }
            ],
            n: true
          },
          {
            t: "10. Reproducción",
            c: [
              { t: "Historia vital", d: "Esfuerzo somático (crecimiento, desarrollo, mantenimiento: selección natural) y esfuerzo reproductivo (apareamiento: selección sexual; conducta parental y nepotismo: selección por parentesco).", n: true },
              { t: "¿Por qué sexo?", d: "Teoría de la reparación genética: una mutación dañina tiene un 50 % de no pasar a cada hijo. Teoría de la reina roja: nuevas combinaciones de alelos del sistema inmune frente a parásitos que cambian rápido.", n: true },
              { t: "Ley de Bateman", d: "Anisogamia: óvulos grandes, caros y escasos; espermatozoides pequeños, baratos y abundantes. La aptitud del macho depende de cuántas hembras fecunda; la de la hembra, de cuántas crías cría. La variabilidad del éxito es mucho mayor en machos.", n: true },
              { t: "Fecundación y desarrollo", d: "Fecundación externa en territorio del macho: cuida el macho (peces). Gestación (mamíferos): cuidado monoparental. Incubación (aves): cuidado biparental.", n: true },
              { t: "Poliginia", d: "Un macho y varias hembras. 95 % de los mamíferos. Dimorfismo máximo. Crían las hembras. Elefante marino (acapara); pavo real (selección desenfrenada de Fisher). Hipótesis del hijo sexy y umbral de poliginia.", n: true },
              { t: "Promiscuidad y poliginandria", d: "Varios machos y varias hembras. Chimpancés. Competencia por la fecundación. Acentor común (promiscuidad condicionada por los recursos). Leones: grupo de machos (poliginandria) e infanticidio al conquistar el grupo.", n: true },
              { t: "Poliandria", d: "Una hembra y varios machos. Aves (jacana): la hembra es mayor, compite e incluso comete infanticidio; el macho cría solo.", n: true },
              { t: "Monogamia", d: "Un macho y una hembra; la genética es un mito. Hasta el 90 % de las aves es socialmente monógamo, sobre todo con crías altriciales. Poco dimorfismo. Crían ambos. Anula la ley de Bateman.", n: true }
            ],
            n: true
          },
          {
            t: "11. Altruismo y conflictos",
            c: [
              { t: "Regla de Hamilton", d: "B × r > C: el beneficio para el receptor por el parentesco debe superar el coste para el altruista. Haldane: daría su vida por dos hijos u ocho primos.", n: true },
              { t: "Himenópteros", d: "Haplodiploidía: machos haploides y hembras diploides. Las hermanas comparten un 75 %, más que con sus hijas (50 %): a las obreras les compensa criar hermanas.", n: true },
              { t: "Rata topo lampiña", d: "Mamífero diploide eusocial: colonias de 10 a 290 con una sola hembra reproductora. La endogamia sube el parentesco hasta 0,8.", n: true },
              { t: "Conflicto padres-hijos (Trivers)", d: "Cada uno tiene parentesco 1 consigo y 0,5 con padres y hermanos: los hijos piden el doble y los padres dan la mitad. Favoritismo parental (pico rojo de las golondrinas). Hipótesis de Trivers-Willard: hembras en buena condición crían más machos en especies poligínicas.", n: true },
              { t: "Conflicto prenatal", d: "Diabetes gestacional (la placenta degrada la insulina), preeclampsia (más presión, más peso del bebé), impresión genómica de IGF2 (se expresa el paterno), aborto espontáneo (80 % de embarazos, 62 % por anomalías genéticas; el feto libera gonadotropina coriónica).", n: true },
              { t: "Infanticidio y valor reproductivo", d: "Lo cometen sobre todo los padres biológicos, más la madre; disminuye con la edad de la madre y es más probable cuanto más pequeña es la cría. Valor reproductivo: probabilidad de que una cría llegue a dar nietos a sus padres; aumenta con la edad de la cría.", n: true }
            ],
            n: true
          }
        ]
      },
      linea: [
        { y: 1930, t: "Nace la etología clásica", d: "Redescubrimiento del instinto: Lorenz y Tinbergen en Europa.", g: "Conducta", n: true },
        { y: 1935, t: "Lorenz y la impronta", d: "Los gansos recién nacidos le siguen como a su madre. Fecha: ampliación.", g: "Conducta", x: true },
        { y: 1959, t: "Phoenix y colaboradores", d: "Testosterona prenatal en cobayas hembra: efecto organizacional sobre la conducta sexual adulta.", g: "Fisiología", x: true },
        { y: 1963, t: "Las cuatro preguntas", d: "Tinbergen, «On the aims and methods of ethology»: causación, ontogenia, función y evolución.", g: "Conducta", n: true },
        { y: 1964, t: "Regla de Hamilton", d: "El altruismo reproductivo se explica por el parentesco: aptitud inclusiva.", g: "Evolución", n: true },
        { y: 1971, t: "Trivers: altruismo recíproco", d: "Altruismo sin parentesco; en 1974, el conflicto padres-hijos. Fechas: ampliación.", g: "Evolución", x: true },
        { y: 1973, t: "Nobel para Tinbergen", d: "Compartido con Lorenz y von Frisch.", g: "Conducta", n: true },
        { y: 1975, t: "Sociobiología: la nueva síntesis", d: "Edward O. Wilson. Fecha: ampliación.", g: "Evolución", x: true }
      ]
    },
    {
      n: 6,
      titulo: "Organización general del sistema nervioso",
      resumen: "Golgi y Cajal, la neurona y sus partes, el transporte axónico, tipos de neuronas y de glía, SNC y SNP, ejes, planos y cortes, divisiones del encéfalo, nervios craneales y espinales, meninges, ventrículos y LCR, circulación cerebral y barrera hematoencefálica.",
      mapa: {
        t: "Organización general del sistema nervioso",
        d: "El SN capta información del medio, la analiza, almacena e integra, y organiza respuestas adecuadas. Está formado por neuronas y células gliales y se divide en SNC y SNP.",
        c: [
          {
            t: "1. Golgi y Cajal",
            c: [
              { t: "Camillo Golgi (1843-1926)", d: "Método de tinción (dicromato y nitrato de plata) que permitió ver el axón y las dendritas, sin explicar su función. Teoría reticular: las neuronas forman una red continua. Descubrió el aparato de Golgi.", n: true },
              { t: "Santiago Ramón y Cajal (1852-1934)", d: "Con los tintes de Golgi: cada neurona es independiente (teoría neuronal) y se comunica por sinapsis, con una hendidura entre ellas. La información va en una dirección: de axón a dendritas o soma (polarización dinámica).", n: true },
              { t: "Confirmación", d: "Ambos recibieron el Nobel; Golgi nunca aceptó la individualidad de la neurona. El microscopio electrónico (mediados del siglo XX) dio la razón a Cajal.", n: true },
              { t: "Plasticidad neural", d: "Capacidad del SN (neuronas y glía) de cambiar continuamente con la experiencia: el desarrollo no lo dictan solo los genes. Máxima en las primeras etapas, pero sigue en el adulto (aprendizaje, memoria, lesiones). Hipótesis de Cajal.", n: true },
              { t: "Neurogénesis adulta", d: "Nacen neuronas nuevas (sobre todo interneuronas) en el hipocampo, implicado en aprendizaje y memoria.", n: true }
            ],
            n: true
          },
          {
            t: "2. La neurona",
            c: [
              { t: "Función", d: "Recibir, procesar y transmitir información (transmisión sináptica), a otras neuronas y a otras células. El encéfalo tiene unos cien mil millones.", n: true },
              { t: "Membrana", d: "Doble capa de fosfolípidos con proteínas insertadas que regulan el paso de sustancias. Na+, K+ y Cl- repartidos de forma desigual a ambos lados.", n: true },
              { t: "Soma", d: "Centro metabólico. Lisosomas, mitocondrias (energía, ATP), retículo endoplasmático liso y rugoso (síntesis de proteínas; muy grande; se ve con la tinción de Nissl), aparato de Golgi (empaqueta proteínas) y citoesqueleto.", n: true },
              { t: "Citoesqueleto", d: "Neurofilamentos (los más abundantes; implicados en el Alzheimer) y microtúbulos (los más grandes; transporte interno).", n: true },
              { t: "Dendritas", d: "Prolongaciones en forma de árbol: principal zona receptora (membrana postsináptica con receptores). Ramificarse aumenta la superficie. Espinas dendríticas: protuberancias donde hay sinapsis; cambian con el ambiente.", n: true },
              { t: "Axón", d: "Una sola por neurona, más delgado y largo. Cono axónico (segmento inicial, integra la información), cuerpo del axón (colaterales, se ramifica al final) y botones terminales (elemento presináptico con vesículas de neurotransmisor).", n: true },
              { t: "Transporte axónico rápido", d: "Unos 400 mm/día, en ambos sentidos. Anterógrado (soma → terminal): mitocondrias y vesículas. Retrógrado (terminal → soma): material para degradar o reutilizar y factores de crecimiento nervioso.", n: true },
              { t: "Transporte axónico lento", d: "Unos 14 mm/día, solo anterógrado: componentes del citoesqueleto y proteínas solubles. Clave en el crecimiento y la regeneración (alrededor de 1 mm/día).", n: true }
            ],
            n: true
          },
          {
            t: "3. Tipos de neuronas",
            c: [
              { t: "Multipolar", d: "Un axón y varias dendritas. La más común. Piramidales de la corteza (motoras) y de Purkinje del cerebelo.", n: true },
              { t: "Bipolar", d: "Un axón y una dendrita en polos opuestos. Sistemas sensoriales: bipolares de la retina.", n: true },
              { t: "Unipolar y pseudounipolar", d: "Una sola prolongación. Las pseudounipolares la dividen en una parte receptora y otra conductora: somatosensoriales (tacto, temperatura, dolor).", n: true },
              { t: "Según su función", d: "Sensoriales (de los sentidos al SNC), motoras o motoneuronas (del SNC a los músculos), interneuronas o de circuito local (no salen de su estructura) y de proyección (comunican estructuras lejanas del SNC).", n: true }
            ],
            n: true
          },
          {
            t: "4. La glía",
            c: [
              { t: "Qué es", d: "Glía significa pegamento. Casi el 90 % del tejido nervioso. Descrita por Virchow; Pío del Río Hortega distinguió sus tipos. SNC: astrocitos, oligodendrocitos y microglía. SNP: células de Schwann.", n: true },
              {
                t: "Astrocitos (SNC)",
                d: "Los más abundantes, en estrella. Fibrosos (sustancia blanca, con GFAP) y protoplasmáticos (sustancia gris). Soporte; modulan la sinapsis (la aíslan, recaptan neurotransmisores, regulan el K+ extracelular, liberan glutamato: sinapsis tripartita); reparan (fagocitosis, gliosis reactiva, factores de crecimiento); recubren los vasos y la barrera hematoencefálica; nutren a las neuronas y aumentan el flujo sanguíneo local.",
                n: true
              },
              { t: "Oligodendrocitos (SNC)", d: "Forman la mielina del SNC. Uno solo mieliniza segmentos de varios axones. La mielina se interrumpe en los nódulos de Ranvier (cada milímetro, de una micra).", n: true },
              { t: "Células de Schwann (SNP)", d: "Las únicas gliales del SNP. Fagocitan, ayudan a la regeneración con factores neurotróficos y guía, y forman mielina: cada una mieliniza un solo segmento de un solo axón. También rodean axones amielínicos.", n: true },
              { t: "Microglía (SNC)", d: "Pequeña y escasa en reposo. Ante una lesión o infección se activa, se vuelve ameboide, fagocita y repara. Defensa inmunitaria (citocinas). Implicada en el Alzheimer.", n: true },
              { t: "Mielinización", d: "Desde el segundo trimestre fetal hasta la pubertad. Esclerosis múltiple: pérdida de mielina del SNC, posiblemente autoinmune contra una proteína de los oligodendrocitos.", n: true }
            ],
            n: true
          },
          {
            t: "5. SNC y SNP",
            c: [
              { t: "SNC", d: "Encéfalo (dentro del cráneo: hemisferios, diencéfalo, mesencéfalo, puente, bulbo y cerebelo) y médula espinal (dentro de la columna). Toma las decisiones.", n: true },
              { t: "SNP", d: "Ganglios (somas fuera del SNC) y nervios (haces de axones): 12 pares craneales y 31 espinales. Comunica el SNC con el resto del cuerpo.", n: true },
              { t: "Somático", d: "Interacción con el mundo. Aferentes: de piel, músculos esqueléticos y sentidos al SNC; sus somas están en ganglios. Eferentes: del SNC a la musculatura esquelética (estriada); sus somas están en el SNC.", n: true },
              { t: "Autónomo (visceral)", d: "Regula el medio interno: glándulas, musculatura lisa y cardíaca. Aferentes y eferentes. Simpático y parasimpático. Está bajo control del SNC.", n: true },
              { t: "Sistemas funcionales", d: "Sensoriales, motores y de asociación (funciones complejas: pensar, sentir, hablar, memoria).", n: true }
            ],
            n: true
          },
          {
            t: "6. Ejes, planos y términos",
            c: [
              { t: "Ejes", d: "Rostro-caudal (neuroeje) y dorso-ventral. En la rata el neuroeje es recto. En humanos forma un ángulo de unos 60° entre tronco-médula y encéfalo anterior.", n: true },
              { t: "Humanos", d: "En médula y tronco: dorsal = posterior, ventral = anterior, caudal = inferior. En el encéfalo anterior: dorsal = superior, ventral = inferior, rostral = anterior, caudal = posterior (igual que en la rata).", n: true },
              { t: "Medial y lateral", d: "Medial: hacia la línea media. Lateral: hacia fuera.", n: true },
              { t: "Cortes", d: "Sagital (vertical; el mediosagital divide en mitades simétricas; parasagitales los paralelos), horizontal (paralelo al suelo: superior e inferior) y coronal o frontal (plano de la cara; también llamado transversal).", n: true },
              { t: "Aferente y eferente", d: "Aferente: hacia el SNC (sensorial). Eferente: desde el SNC (motor).", n: true },
              { t: "Ipsi, contra y bilateral", d: "Ipsilateral: mismo lado. Contralateral: lado opuesto. Bilateral: en ambos hemisferios. Principio de simetría bilateral.", n: true }
            ],
            n: true
          },
          {
            t: "7. Encéfalo anterior",
            c: [
              { t: "Sustancia gris y blanca", d: "Gris: somas y dendritas. Blanca: vías de axones, blanca por la mielina.", n: true },
              { t: "Hemisferios cerebrales", d: "La corteza está tan plegada que casi 2/3 quedan ocultos. Giros o circunvoluciones y cisuras o surcos. La cisura longitudinal separa los hemisferios.", n: true },
              { t: "Lóbulos visibles", d: "Frontal (delante de la cisura central o de Rolando), parietal (detrás), occipital (tras la parietooccipital) y temporal (bajo la cisura lateral o de Silvio).", n: true },
              { t: "Lóbulos ocultos", d: "Ínsula (en la profundidad de la cisura lateral) y límbico (cara medial, rodea el cuerpo calloso; giro del cíngulo). En la cara medial del temporal: giro del hipocampo y giro dentado.", n: true },
              { t: "Comisuras", d: "Unen los hemisferios. La mayor es el cuerpo calloso. En la cara ventral, bulbos olfatorios.", n: true },
              { t: "Diencéfalo", d: "Bajo los ventrículos laterales y alrededor del III ventrículo. Tálamo (dorsal, dos ovoides unidos por la masa intermedia), hipotálamo (ventral; tuber cinereum, eminencia media, tallo hipofisario e hipófisis; quiasma óptico), epitálamo (glándula pineal) y subtálamo.", n: true }
            ],
            n: true
          },
          {
            t: "8. Tronco y cerebelo",
            c: [
              { t: "Tronco del encéfalo", d: "Funciones vitales (ritmo respiratorio) y centro de comunicación. Visible solo en la cara ventral. Tres partes: mesencéfalo, puente y bulbo raquídeo.", n: true },
              { t: "Mesencéfalo", d: "La división más pequeña. Ventral: pedúnculos cerebrales. Dorsal: colículos superiores e inferiores (tubérculos cuadrigéminos).", n: true },
              { t: "Puente o protuberancia", d: "Abultamiento transversal en la cara ventral. Dorsal: bajo el IV ventrículo. Unido al cerebelo por los pedúnculos cerebelosos.", n: true },
              { t: "Bulbo raquídeo", d: "Ventral: dos pirámides (sustancia blanca; decusación piramidal) y dos olivas (sustancia gris). Dorsal: columnas dorsales (fascículos delgado y cuneiforme) y sus núcleos.", n: true },
              { t: "Cerebelo", d: "Un 10 % del volumen del encéfalo. Dos hemisferios, folia y tres pedúnculos (superior, medio e inferior). Tres lóbulos: anterior, posterior y floculonodular. Zonas: vermis (medial), intermedia y lateral.", n: true }
            ],
            n: true
          },
          {
            t: "9. Nervios",
            c: [
              { t: "Nervios craneales", d: "12 pares que salen del encéfalo, casi todos del tronco. Sensoriales, motores o mixtos; somáticos o con componente autónomo. El I llega al bulbo olfatorio y el II al diencéfalo (tálamo, tras el quiasma óptico).", n: true },
              { t: "I a VI", d: "I olfatorio (sensorial), II óptico (sensorial), III oculomotor (motor), IV troclear (motor), V trigémino (mixto: sensibilidad de la cara y masticación), VI abducens (motor).", n: true },
              { t: "VII a XII", d: "VII facial (mixto: músculos de la cara, gusto y glándulas), VIII vestibulococlear (sensorial: oído y equilibrio), IX glosofaríngeo (mixto), X vago (mixto: vísceras, deglución y secreción gástrica), XI accesorio (motor: cuello y hombros), XII hipogloso (motor: lengua).", n: true },
              { t: "Médula espinal", d: "Del grosor de un lápiz, con ensanchamientos cervical y lumbar. Llega hasta la segunda vértebra lumbar. 31 segmentos. Integra reflejos sin el encéfalo.", n: true },
              { t: "Nervios espinales", d: "31 pares: 8 cervicales, 12 torácicos, 5 lumbares, 5 sacros y 1 coccígeo. Salen por los agujeros intervertebrales. Todos mixtos.", n: true },
              { t: "Raíces", d: "Dorsal (posterior): aferente o sensorial, de músculos, piel y vísceras; sus somas están en el ganglio de la raíz dorsal. Ventral (anterior): eferente o motora, hacia músculos esqueléticos (somática) y musculatura lisa y glándulas (autónoma).", n: true }
            ],
            n: true
          },
          {
            t: "10. Protección y riego",
            c: [
              { t: "Meninges", d: "Duramadre (externa, dura; senos durales; espacio epidural en las vértebras), aracnoides (trabéculas, tela de araña) y piamadre (pegada al tejido). Espacio subaracnoideo con LCR y grandes vasos.", n: true },
              { t: "Ventrículos", d: "Dos laterales (en los hemisferios), III (entre los tálamos) y IV (dorsal al puente y bulbo, delante del cerebelo). Agujeros interventriculares de Monro (laterales → III) y acueducto de Silvio (III → IV).", n: true },
              { t: "Líquido cefalorraquídeo", d: "Lo secretan sobre todo los plexos coroideos (red de capilares en los ventrículos laterales). Sale del IV al espacio subaracnoideo y pasa a la sangre por las granulaciones aracnoideas. Se renueva 6-7 veces al día. Amortigua y elimina desechos. Hidrocefalia.", n: true },
              { t: "Consumo", d: "El encéfalo es el 2 % de la masa y consume el 20 % del oxígeno. Sin riego 1 segundo se agota el oxígeno; 5 segundos, pérdida de consciencia; minutos, daño permanente.", n: true },
              { t: "Circulación", d: "Anterior: carótidas internas → cerebral anterior (frontal y parte del parietal) y cerebral media (cara lateral). Posterior: vertebrales → basilar → cerebrales posteriores; irrigan bulbo, puente, cerebelo y diencéfalo caudal.", n: true },
              { t: "Polígono de Willis", d: "Las comunicantes posteriores unen la circulación vertebrobasilar y la carotídea; la comunicante anterior une las dos cerebrales anteriores. Protege frente a obstrucciones. Ictus.", n: true },
              {
                t: "Barrera hematoencefálica",
                d: "Uniones estrechas de las células endoteliales de los capilares del encéfalo y la médula, más los pies de los astrocitos. Pasan gases y moléculas pequeñas liposolubles (alcohol, nicotina, éxtasis). Glucosa, aminoácidos y vitaminas, por transportadores. Bombas exportadoras. Falta en los órganos circunventriculares (neurohipófisis, eminencia media, pineal).",
                n: true
              }
            ],
            n: true
          }
        ]
      },
      linea: [
        { y: 1858, t: "Virchow describe la glía", d: "Rudolf Virchow. Fecha: ampliación.", g: "Sistema nervioso", x: true },
        { y: 1873, t: "Tinción de Golgi", d: "Camillo Golgi ve el axón y las dendritas; defiende la teoría reticular. Fecha: ampliación.", g: "Sistema nervioso", x: true },
        { y: 1888, t: "Teoría neuronal", d: "Ramón y Cajal: neuronas independientes que se comunican por sinapsis.", g: "Sistema nervioso", n: true },
        { y: 1906, t: "Nobel para Golgi y Cajal", d: "Compartido. Golgi nunca aceptó la individualidad de la neurona. Fecha: ampliación.", g: "Sistema nervioso", x: true },
        { y: 1920, t: "Río Hortega: tipos de glía", d: "Pío del Río Hortega distingue microglía y oligodendroglía. Fecha: ampliación.", g: "Sistema nervioso", x: true },
        { y: 1955, l: "Mitad del s. XX", t: "Microscopio electrónico", d: "Confirma la hendidura sináptica y la teoría de Cajal.", g: "Sistema nervioso", n: true },
        { y: 1998, t: "Neurogénesis adulta en humanos", d: "Nacen neuronas nuevas en el hipocampo adulto. Fecha: ampliación.", g: "Sistema nervioso", x: true }
      ]
    },
    {
      n: 7,
      titulo: "Bases de la comunicación neuronal",
      resumen: "Potencial de membrana y de reposo, bomba de sodio-potasio, potencial de acción y periodos refractarios, conducción saltatoria, sinapsis eléctricas y químicas, potenciales postsinápticos e integración, receptores y segundos mensajeros, neurotransmisores y farmacología de la sinapsis.",
      mapa: {
        t: "Bases de la comunicación neuronal",
        d: "Las neuronas traducen toda la información a un código de dos tipos de señales: eléctricas (por las propiedades de su membrana) y químicas (neurotransmisores que median la transmisión a otras células).",
        c: [
          {
            t: "1. Señales y excitabilidad",
            c: [
              { t: "Excitabilidad", d: "Capacidad de responder con señales eléctricas. La tienen neuronas, células cardíacas y musculares, pero solo las neuronas la usan para comunicarse.", n: true },
              { t: "Señales eléctricas", d: "Se originan sobre todo en dendritas y soma; la del axón viaja hasta los botones terminales y provoca la liberación química.", n: true },
              { t: "Señales químicas", d: "Median la transmisión a otras células. Cada neurona hace entre mil y diez mil contactos; las de Purkinje reciben hasta 150.000.", n: true }
            ],
            n: true
          },
          {
            t: "2. Potencial de membrana",
            c: [
              { t: "Distribución de iones", d: "Dentro predominan K+ y aniones orgánicos (A-: aspartato, acetato, piruvato). Fuera predominan Na+ y Cl-.", n: true },
              { t: "Potencial de membrana (Vm)", d: "Diferencia de potencial entre dentro y fuera por la distribución desigual de cargas. Se mide en milivoltios con microelectrodo y osciloscopio.", n: true },
              { t: "Fuerzas", d: "Química o de difusión: de más a menos concentración, sin mirar la carga. Eléctrica o electrostática: atrae cargas opuestas. Juntas forman el gradiente electroquímico.", n: true },
              { t: "Permeabilidad", d: "La bicapa lipídica es hidrofóbica y no deja pasar iones. Los mueven proteínas: canales iónicos (poros, a favor de gradiente) y bombas iónicas (contra gradiente, con ATP).", n: true },
              { t: "Capacitancia", d: "Propiedad de la membrana de acumular cargas opuestas a cada lado.", n: true }
            ],
            n: true
          },
          {
            t: "3. Potencial de reposo",
            c: [
              { t: "Valor", d: "Entre -60 y -70 mV: exceso de cargas negativas dentro y positivas fuera. Según el tipo celular, de -7 a -100 mV.", n: true },
              { t: "Permeabilidad en reposo", d: "La membrana es 30-40 veces más permeable al K+ que al Na+; al Cl-, intermedia; a los aniones orgánicos (A-), impermeable.", n: true },
              { t: "Causa", d: "Sobre todo el K+: sale a favor de su gradiente de concentración y deja cargas negativas dentro, hasta que la fuerza eléctrica lo frena y no hay flujo neto.", n: true },
              { t: "Bomba de sodio-potasio", d: "ATPasa Na+/K+: saca 3 Na+ y mete 2 K+ contra gradiente gastando ATP (consume el 70 % del ATP del encéfalo). Es electrogénica: deja una carga negativa más dentro. Mantiene el reposo y restablece las concentraciones tras los potenciales de acción.", n: true }
            ],
            n: true
          },
          {
            t: "4. Potencial de acción",
            c: [
              { t: "Hiperpolarización y despolarización", d: "Hiperpolarizar: más negativo (-80, -90 mV); la neurona responde peor. Despolarizar: menos negativo (-50, -20 mV); más probable que responda.", n: true },
              { t: "Hodgkin y Huxley (1940-1950)", d: "Con el axón gigante del calamar formularon las ecuaciones del potencial de acción: base de la electrofisiología.", n: true },
              { t: "Umbral y todo o nada", d: "Se origina en el cono axónico. Hace falta despolarizar unos 15 mV, de -70 al umbral de -55 mV. Si se alcanza, se dispara completo (+50 mV); si no, no se dispara.", n: true },
              { t: "Fase ascendente", d: "Despolarización: se abren los canales de Na+ dependientes de voltaje; entra Na+, lo que despolariza más (retroalimentación positiva) hasta +50 mV.", n: true },
              { t: "Fase descendente", d: "Repolarización: los canales de Na+ se inactivan y los de K+ (que se abren más tarde y necesitan más despolarización) siguen abiertos; sale K+. Hiperpolarización hasta unos -90 mV y vuelta a -70 mV.", n: true },
              { t: "Secuencia de canales", d: "Reposo: Na+ y K+ cerrados. Umbral: se abren los de Na+. Después, los de K+. En el pico, Na+ inactivos y K+ abiertos. Hiperpolarización. Reposo: se cierran los de K+.", n: true },
              { t: "Periodo refractario absoluto", d: "Al inicio de la fase descendente: los canales de Na+ están inactivados y no puede haber otro potencial.", n: true },
              { t: "Periodo refractario relativo", d: "Durante la hiperpolarización: puede haber otro potencial, pero hace falta despolarizar unos 35 mV (de -90 a -55).", n: true },
              { t: "Vuelta al reposo", d: "La hiperpolarización se debe a la mayor salida de K+; los astrocitos captan ese K+ y la membrana vuelve a -70 mV.", n: true }
            ],
            n: true
          },
          {
            t: "5. Propagación",
            c: [
              { t: "Propiedades", d: "Del cono axónico a los botones terminales. Sin cambiar de valor (+50 mV, todo o nada). Se regenera punto a punto (forma activa), con un retraso. Solo hacia delante por el periodo refractario (1,5 ms).", n: true },
              { t: "Axones amielínicos", d: "Toda la membrana toca el fluido extracelular: el potencial se regenera punto por punto.", n: true },
              { t: "Axones mielínicos", d: "El potencial solo se dispara en los nódulos de Ranvier (allí están los canales de Na+), separados en promedio 1 mm (0,2-2 mm; más separados en axones gruesos).", n: true },
              { t: "Potenciales locales", d: "En los segmentos con mielina: no se regeneran, se propagan de forma pasiva y decrecen con la distancia, pero llegan con fuerza suficiente al siguiente nódulo.", n: true },
              { t: "Conducción saltatoria", d: "Ventajas: más velocidad; ahorro de energía (menos canales y menos trabajo de bombas); axones más finos. Gracias a la mielina el cerebro es diez veces más pequeño y gasta diez veces menos.", n: true }
            ],
            n: true
          },
          {
            t: "6. Sinapsis",
            c: [
              { t: "Sinapsis eléctricas", d: "Uniones hendidas: canales de ambas membranas se juntan y pasan iones. Sin retraso; sincronizan neuronas; a menudo bidireccionales. Hay hendidura, pero las proteínas de los canales mantienen la unión.", n: true },
              { t: "Sinapsis químicas", d: "Las más habituales. La neurona presináptica libera un neurotransmisor desde sus botones terminales a la hendidura sináptica; actúa sobre receptores de la membrana postsináptica.", n: true },
              { t: "Síntesis y almacenamiento", d: "En el soma o en los botones terminales; se guarda en vesículas sinápticas, agrupadas en zonas activas.", n: true },
              { t: "Liberación", d: "El potencial de acción despolariza el terminal y abre canales de Ca2+ dependientes de voltaje (tipo L, de inactivación lenta; tipos N y P, que se inactivan rápido y son los más importantes). Entra Ca2+, que hace que las vesículas se fusionen con la membrana y viertan su contenido (exocitosis).", n: true },
              { t: "Receptores postsinápticos", d: "Específicos para cada neurotransmisor. Su activación abre canales iónicos y cambia la permeabilidad.", n: true },
              { t: "Inactivación", d: "Degradación enzimática o recaptación por proteínas transportadoras del propio botón terminal (necesita Na+); lo recaptado se reutiliza.", n: true }
            ],
            n: true
          },
          {
            t: "7. Potenciales postsinápticos",
            c: [
              { t: "PEP (excitador)", d: "Despolariza. Abre canales de Na+ o Ca2+. Facilita el potencial de acción, pero no lo garantiza.", n: true },
              { t: "PIP (inhibidor)", d: "Hiperpolariza. Abre canales de K+ o Cl-. Dificulta el potencial de acción, pero no lo impide.", n: true },
              { t: "Un mismo neurotransmisor, efectos distintos", d: "Depende del receptor y del canal: la acetilcolina excita en la unión neuromuscular (Na+) e inhibe el músculo cardíaco (K+).", n: true },
              { t: "Potenciales locales", d: "Graduados y decrecientes, se propagan de forma pasiva: no siguen la ley del todo o nada.", n: true },
              { t: "Integración neural", d: "En el cono axónico se suman todos los potenciales locales, excitadores e inhibidores: sumación espacial y temporal.", n: true }
            ],
            n: true
          },
          {
            t: "8. Receptores y segundos mensajeros",
            c: [
              { t: "Ionotrópicos", d: "Son el propio canal iónico: apertura directa y rápida. Cinco subunidades.", n: true },
              { t: "Metabotrópicos", d: "Acoplados a proteínas G: abren canales de forma indirecta mediante segundos mensajeros (el neurotransmisor es el primero).", n: true },
              { t: "Autorreceptores", d: "Presinápticos, acoplados a proteínas G. El neurotransmisor se une a ellos después de actuar y frena su propia síntesis: autorregulación.", n: true },
              { t: "Adenilato ciclasa", d: "Proteína G + adenilato ciclasa: ATP → AMPc, que activa quinasas (fosforilan) en núcleo (transcripción), citoplasma (síntesis de proteínas) y membrana (iones).", n: true },
              { t: "Fosfolipasa C", d: "Separa el fosfatidilinositol en diacilglicerol (activa la proteína quinasa C) e inositol trifosfato (IP3, libera Ca2+, que activa la calmodulina). El litio actúa aquí.", n: true },
              { t: "Fosfolipasa A2", d: "Libera ácido araquidónico, que se transforma en eicosanoides (ciclooxigenasas, citocromo P450, lipooxigenasas): mensajeros retrógrados transcelulares.", n: true }
            ],
            n: true
          },
          {
            t: "9. Neurotransmisores",
            c: [
              { t: "Acetilcolina", d: "El primero identificado. Suele excitar. Se sintetiza en núcleos del encéfalo anterior: septales y basal de Meynert. Unión neuromuscular, ganglios autónomos y todo el parasimpático. Receptores nicotínicos y muscarínicos (estructura conocida por el pez torpedo).", n: true },
              { t: "Catecolaminas", d: "Dopamina (área tegmental ventral y sustancia negra; poca: Parkinson; mucha: esquizofrenia), noradrenalina (locus coeruleus) y adrenalina (a partir de la noradrenalina; también en la médula adrenal).", n: true },
              { t: "Serotonina (5-HT)", d: "Núcleos del rafe del tronco del encéfalo.", n: true },
              { t: "Receptores de aminas", d: "Casi todos metabotrópicos: 5 dopaminérgicos (D1-D5), 5 noradrenérgicos (α1, α2, β1, β2, β3) y 7 serotoninérgicos (5-HT1 a 5-HT7). Rafe y locus coeruleus: sistema activador ascendente (vigilia).", n: true },
              { t: "Aminoácidos", d: "Los más abundantes. Excitadores: glutamato (más del 50 % de las sinapsis) y aspartato. Inhibidores: GABA (más del 25 %; el único que solo es neurotransmisor) y glicina. Receptores ionotrópicos: NMDA y AMPA (glutamato; aprendizaje, memoria, muerte neuronal) y GABA-A y GABA-B.", n: true },
              { t: "Neuropéptidos", d: "Cadenas de 3 a 40 aminoácidos; muchos son hormonas; receptores metabotrópicos; coexisten con otros transmisores. Opioides endógenos (encefalinas, β-endorfinas, dinorfinas, endomorfinas) sobre receptores mu, delta y kappa.", n: true },
              { t: "Gases solubles", d: "Óxido nítrico y monóxido de carbono: atraviesan membranas sin receptores (mensajeros transcelulares) y estimulan el GMPc. El NO dilata vasos, interviene en la erección y la plasticidad.", n: true },
              { t: "Endocannabinoides", d: "Receptores CB1 (el más numeroso; SNC, SNP, corazón, testículos) y CB2 (sistema inmune, poco en el SNC). Ligando endógeno: anandamida. THC de la marihuana.", n: true }
            ],
            n: true
          },
          {
            t: "10. Farmacología de la sinapsis",
            c: [
              { t: "Síntesis y almacenamiento", d: "L-DOPA (precursor de la dopamina en el Parkinson), AMPT (bloquea la tirosina hidroxilasa y la síntesis de catecolaminas) y reserpina (impide guardar las aminas en vesículas; las degrada la MAO).", n: true },
              { t: "Liberación", d: "Magnesio o cobalto compiten con el Ca2+. Veneno de la viuda negra: libera toda la acetilcolina (convulsiones y luego parálisis).", n: true },
              { t: "Receptores", d: "Antagonistas (bloquean): atropina (muscarínicos), haloperidol (dopamina). Agonistas (imitan): muscarina y nicotina.", n: true },
              { t: "Inactivación", d: "Inhibidores de la acetilcolinesterasa: irreversibles (insecticidas organofosforados, gases nerviosos) y reversibles (eserina). Cocaína: bloquea la recaptación de DA, NA y 5-HT. Anfetamina: bloquea la recaptación y expulsa DA de las vesículas.", n: true },
              { t: "Adicciones", d: "DA y 5-HT median los efectos agradables; la NA, el malestar. El consumo crónico baja la dopamina. Cannabinoides: más transportadores de DA en el estriado. MDMA: libera 5-HT y DA; crónica, degenera los terminales.", n: true },
              { t: "Autoadministración de cocaína", d: "Las ratas que se la autoadministran tienen más transportadores de dopamina en el estriado que las que la reciben de forma pasiva, incluso tras 10 días de abstinencia (autorradiografía).", n: true }
            ],
            n: true
          }
        ]
      },
      linea: [
        { y: 1914, t: "Acetilcolina", d: "Primer neurotransmisor identificado. Henry Dale (1914) y Otto Loewi (1921). Fechas: ampliación.", g: "Molecular", x: true },
        { y: 1945, l: "1940-1950", t: "Hodgkin y Huxley", d: "Axón gigante de calamar: ecuaciones del potencial de acción.", g: "Fisiología", n: true },
        { y: 1952, t: "Modelo de Hodgkin-Huxley publicado", d: "Nobel en 1963. Fechas: ampliación.", g: "Fisiología", x: true },
        { y: 1951, l: "Mitad del s. XX", t: "Sinapsis químicas", d: "Hasta la primera mitad del siglo XX se pensaba que la comunicación era solo eléctrica.", g: "Sistema nervioso", n: true },
        { y: 1975, l: "Años 70", t: "Opioides endógenos", d: "Encefalinas y endorfinas. Fecha: ampliación.", g: "Molecular", x: true },
        { y: 1992, l: "Años 90", t: "Sistema cannabinoide endógeno", d: "Receptores CB1 y CB2 y anandamida.", g: "Molecular", n: true }
      ]
    }
  ]
});
