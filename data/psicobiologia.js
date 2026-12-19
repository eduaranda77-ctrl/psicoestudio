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
          { t: "1. Introducción", c: [
            { t: "Objeto de estudio", d: "La conducta y los procesos mentales (fenómenos cerebrales).", c: [
              { t: "Conducta", n: true, d: "Manifestaciones públicamente observables, reguladas por el SN, con las que el organismo, como un todo, responde a un estímulo y se relaciona activamente con el medio (no somos seres pasivos). La determinan la filogenia (diferencias entre especies) y la ontogenia (diferencias individuales)." },
              { t: "Procesos mentales", n: true, d: "Objetivos: identificar los sistemas neurales cuya actividad es mental (afectiva, perceptiva, intelectual o volitiva) y explicar esa actividad." }
            ]},
            { t: "Naturaleza humana", d: "Es consecuencia de la filogenia (historia evolutiva) y de la actividad de nuestro sistema nervioso." },
            { t: "Sustrato biológico", d: "El sistema nervioso: lo que hace posibles el comportamiento y los procesos mentales." },
            { t: "Aproximación histórica", d: "De la filosofía a la psicobiología. El orden y las fechas están en la línea de tiempo.", c: [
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
              { t: "Hebb", n: true, d: "«La organización de la conducta»: los constructos mentales (ideas, imágenes, recuerdos) tienen base neurofisiológica. Teoría de la asamblea celular. Impulsó la psicología fisiológica." }
            ]}
          ]},
          { t: "2. Explicación de la conducta", c: [
            { t: "Complejo adaptativo", d: "La conducta y los procesos mentales son una propiedad biológica moldeada por la selección natural. Junto con el estímulo y el organismo forman el complejo adaptativo E-O-R, que varía entre especies y, en menor medida, entre individuos." },
            { t: "Factor filogenético", d: "Historia evolutiva de la especie, representada por su acervo genético.", c: [
              { t: "Acervo genético", d: "Recoge los logros adaptativos de los predecesores. Se plasma en los órganos receptores, los sistemas que integran la señal y los sistemas efectores que emiten la respuesta." },
              { t: "Patrón general de la especie", d: "Capacita a cualquier miembro para recibir cierto espectro de estímulos, procesarlos y responder." },
              { t: "Causas lejanas", d: "Explican las diferencias ENTRE especies.", c: [
                { t: "Ejemplos", n: true, d: "Las abejas reaccionan a la luz ultravioleta, nuestra especie se comunica con lenguaje y las aves vuelan ante un depredador." }
              ]}
            ]},
            { t: "Factor ontogenético", d: "Circunstancias de la vida del individuo desde su concepción. Explica las diferencias dentro de una MISMA especie y aporta la diversidad que la especie necesita para sobrevivir y evolucionar.", c: [
              { t: "Dotación genética única", d: "Cada individuo tiene una combinación única del genoma." },
              { t: "Factores epigenéticos", d: "Factores ambientales (externos e internos) que modulan la expresión génica: interacción genotipo-ambiente." },
              { t: "Efectos del ambiente sobre el SN", c: [
                { t: "Periodo crítico", d: "Periodo de máxima susceptibilidad del SN. Efectos MENOS reversibles." },
                { t: "Plasticidad neuronal", d: "Capacidad de las neuronas de cambiar su morfología y fisiología según el ambiente (aprendizaje, memoria). Efectos MÁS reversibles." }
              ]},
              { t: "Causas próximas", d: "Factores responsables de la conducta singular de cada individuo. Hacen que los rasgos de la especie se expresen de forma particular en cada uno." }
            ]},
            { t: "Causación inmediata", d: "Mecanismos del momento presente.", c: [
              { t: "Sensación y percepción", d: "Cómo los receptores captan los estímulos y estos se integran en el SNC." },
              { t: "Motivación, emoción y aprendizaje", d: "Cómo esa representación cambia el estado interno del organismo." },
              { t: "Medio interno", d: "Cómo los cambios fisiológicos internos influyen en la forma de interactuar con el ambiente." }
            ]},
            { t: "Definición de conducta", d: "Conjunto de manifestaciones públicamente observables, reguladas por el sistema nervioso, mediante las cuales el organismo, como un todo, en respuesta a un estímulo interno o externo, se relaciona activamente con el medio de la forma que determine su devenir filogenético y ontogenético." }
          ]},
          { t: "3. Disciplinas", d: "Los apuntes las ordenan según el tipo de causa que estudian: lejanas (especie), próximas (genes e individuo) o inmediatas.", c: [
            { t: "Causas lejanas", n: true, c: [
              { t: "Psicología evolucionista", d: "Explica la conducta por la historia evolutiva, con análisis comparado entre especies. Herramientas: etología, ecología y genética de poblaciones." },
              { t: "Etología", d: "Conducta en el medio natural (o lo más parecido posible)." },
              { t: "Neuroetología", d: "Dentro de la etología: control neuronal de esa conducta." },
              { t: "Ecología del comportamiento", d: "Estrategias conductuales de los animales y sus implicaciones ecológicas y evolutivas." },
              { t: "Sociobiología", d: "Bases biológicas del comportamiento social y la convivencia." }
            ]},
            { t: "Causas próximas", n: true, c: [
              { t: "Genética de la conducta", d: "Origen: Galton. Tres enfoques.", c: [
                { t: "Centrado en el gen", d: "Parte de un efecto genético sencillo y estudia su influencia en la conducta." },
                { t: "Centrado en la fisiología", d: "Estudia los intermediarios fisiológicos entre gen y conducta." },
                { t: "Centrado en la conducta", d: "Mide cuánto influyen los genes y cuánto el ambiente." }
              ]},
              { t: "Psicobiología del desarrollo", d: "Factores epigenéticos: periodo crítico y plasticidad neuronal." }
            ]},
            { t: "Causas inmediatas", n: true, c: [
              { t: "Psicología fisiológica", d: "Estudia la conducta INTERVINIENDO sobre el SN." },
              { t: "Psicofisiología", d: "Cambios fisiológicos en humanos SIN intervenir sobre el SN." },
              { t: "Psicofarmacología", d: "Efectos de fármacos y drogas de abuso." },
              { t: "Psiconeuroendocrinología", d: "Cómo las hormonas afectan al SN y a los procesos psicológicos, y viceversa." },
              { t: "Neuropsicología", d: "En humanos: efectos de las lesiones del SNC, comparando con personas sanas." },
              { t: "Neurociencia cognitiva", n: true, d: "En humanos: mecanismos biológicos de la cognición." }
            ]}
          ]},
          { t: "4. Estrategias de investigación", c: [
            { t: "Ciencia empírica", d: "Explica la conducta como resultado de la actividad del SN, usando el método científico." },
            { t: "Método hipotético-deductivo", d: "Lo que se investiga debe ser replicable y refutable.", c: [
              { t: "1. Observación", d: "Información que aporta la experiencia. Planteamiento general del problema." },
              { t: "2. Hipótesis", d: "Conjetura que explica lo observado. Debe ser verosímil, estar relacionada con conocimientos previos y ser contrastable." },
              { t: "3. Contrastación empírica", d: "No se contrasta la hipótesis en sí, sino casos concretos deducidos de ella (ejemplo del cloro y las bacterias)." },
              { t: "4. Ley científica", d: "Relaciona los datos de la observación o la experimentación con la hipótesis." },
              { t: "5. Teoría", d: "Agrupa leyes que explican fenómenos diversos de forma unificada." }
            ]},
            { t: "Falsacionismo (Popper)", d: "No hay dogmas: el conocimiento es provisional. Se intenta refutar las hipótesis con contraejemplos; si resisten, se aceptan provisionalmente." },
            { t: "VI y VD", d: "VI: lo que se manipula (el fertilizante). VD: lo que se mide (el crecimiento de la planta)." },
            { t: "¿Qué método se usa?", n: true, d: "Truco de los apuntes. ¿Intervengo? NO → observación. SÍ → ¿intervengo directamente sobre el organismo? SÍ → intervención somática. NO → intervención conductual." },
            { t: "Experimentación", c: [
              { t: "Intervención somática", d: "Se altera el organismo (lesiones, fármacos, hormonas). VI: organismo → VD: conducta.", c: [
                { t: "Ejemplo", n: true, d: "Hormonas sexuales: se manipula la testosterona en el núcleo del área preóptica (VI) y se mide el comportamiento (VD)." }
              ]},
              { t: "Intervención conductual", d: "Se manipula el ambiente o la conducta (temperatura, luz, sonidos, tests…). VI: conducta → VD: organismo.", c: [
                { t: "Ejemplo", n: true, d: "Hipótesis de Hebb: los tests comportamentales y el ambiente enriquecido (VI) aumentan la enzima AChE en el cerebro (VD)." }
              ]}
            ]},
            { t: "Observación (correlacional)", d: "Cuando no se puede experimentar: el investigador no interviene. Ejemplos: traumatismos, accidentes cerebrovasculares, cuestionarios, neuroimagen.", c: [
              { t: "Phineas Gage", n: true, d: "Uno de los primeros casos documentados de daño cerebral. A. Damasio no intervino en la lesión: observó y estudió sus consecuencias." }
            ]},
            { t: "Técnicas", c: [
              { t: "Anatómicas", n: true, d: "Muestran la estructura (una foto).", c: [
                { t: "TAC", n: true, d: "Tomografía axial computarizada. Rayos X. Menor resolución espacial." },
                { t: "RMN", n: true, d: "Resonancia magnética nuclear. Imágenes en tres planos. Mayor resolución espacial." }
              ]},
              { t: "Funcionales: eléctricas", n: true, c: [
                { t: "EEG y PE", d: "Electroencefalograma y potenciales evocados. Mucha precisión temporal y poca resolución espacial. Según los apuntes, no es neuroimagen propiamente dicha." },
                { t: "MEG", d: "Magnetoencefalografía: mide campos electromagnéticos. Localiza con precisión qué zonas generan actividad ante un estímulo." }
              ]},
              { t: "Funcionales: metabólicas", n: true, c: [
                { t: "TEP (PET)", d: "Tomografía por emisión de positrones, con 2-desoxiglucosa radiactiva. Muy invasiva: se usa en ocasiones puntuales." },
                { t: "RMf", d: "Resonancia magnética funcional: mide el oxígeno en sangre. No invasiva e inocua, con mayor resolución espacial." }
              ]}
            ]},
            { t: "Estrategias combinadas", n: true, d: "No se excluyen entre sí. Ejemplo de la UNED con la autoadministración de morfina en ratas: en la parte conductual, el condicionamiento en la caja de Skinner (VI) cambia los receptores cerebrales (VD, medidos por autorradiografía). En la parte somática, la droga (VI) produce la conducta de autoadministración (VD)." }
          ]}
        ]
      },
      linea: [
        { y: 1859, t: "El origen de las especies", d: "Charles Darwin publica su teoría de la evolución por selección natural.", g: "Evolución" },
        { y: 1871, t: "El origen del hombre", d: "Darwin: las diferencias de capacidad mental entre el ser humano y otros animales son de grado, no de clase.", g: "Evolución" },
        { y: 1872, t: "La expresión de las emociones", d: "Darwin: el comportamiento es una característica biológica sujeta a la selección natural.", g: "Evolución" },
        { y: 1874, t: "Principios de Psicología Fisiológica", d: "Wilhelm Wundt: primer intento de hacer de la psicología una ciencia. Aparece en los apuntes sin fecha.", g: "Psicología", n: true, x: true },
        { y: 1888, t: "Teoría neuronal", d: "Santiago Ramón y Cajal: neuronas conectadas por contigüidad. Teoría de la polarización dinámica.", g: "Sistema nervioso" },
        { y: 1890, t: "The Principles of Psychology", d: "William James une a Darwin con los avances sobre el sistema nervioso: cimientos de la psicología científica.", g: "Psicología" },
        { y: 1897, t: "Ley del reflejo condicional", d: "Iván Pavlov: base del condicionamiento clásico.", g: "Aprendizaje" },
        { y: 1903, t: "Ley del efecto", d: "Edward Thorndike. Más tarde dará lugar al condicionamiento operante de Skinner.", g: "Aprendizaje" },
        { y: 1913, t: "Conductismo", d: "John B. Watson: paradigma E-R. Ojo: los apuntes ponen «Behaviorism (1890)», pero el manifiesto conductista es de 1913.", g: "Psicología", n: true, x: true },
        { y: 1914, t: "An Outline of Psychobiology", d: "Knight Dunlap acuña el término «psicobiología».", g: "Psicobiología" },
        { y: 1917, t: "Revista Psychobiology", d: "Se funda para publicar investigaciones sobre la conexión entre funciones mentales y fisiológicas.", g: "Psicobiología" },
        { y: 1930, l: "Años 30", t: "Neoconductismo y caja de Skinner", d: "Esquema E-O-R. Skinner diseña su caja para estudiar el condicionamiento instrumental. Fecha aproximada.", g: "Aprendizaje", x: true },
        { y: 1949, t: "La organización de la conducta", d: "Donald O. Hebb: base neurofisiológica de los constructos mentales; teoría de la asamblea celular. Aparece en los apuntes sin fecha.", g: "Psicobiología", n: true, x: true },
        { y: 1960, l: "Años 50–60", t: "Cognitivismo", d: "Procesos mentales con un modelo cibernético, sin importar el soporte físico. Hoy lo corrige la neurociencia cognitiva. Fecha aproximada.", g: "Psicología", n: true, x: true }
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
          { t: "1. Introducción", c: [
            { t: "Mendel", d: "La herencia de cada progenitor se transmite a los hijos mediante un juego completo de genes." },
            { t: "Darwin", d: "La conducta es importante para la adaptación y es heredable hasta cierto punto." },
            { t: "Teoría sintética (neodarwinismo)", d: "La evolución por selección natural es un cambio en las frecuencias alélicas de la población." },
            { t: "Galton", d: "Primo de Darwin y fundador de la genética de la conducta: la inteligencia y los rasgos conductuales tienen base genética. También fundó la eugenesia, en la que se apoyaron el racismo y la esterilización forzosa durante el siglo XX." },
            { t: "Vocabulario básico", n: true, c: [
              { t: "Gen", n: true, d: "Unidad mínima de información: un carácter o rasgo (por ejemplo, el color de ojos). Mendel lo llamaba «factor»." },
              { t: "Alelo", n: true, d: "Cada forma que puede tomar un gen (ojos azules, verdes…). Tenemos dos: uno de la madre y otro del padre." },
              { t: "Genotipo y fenotipo", n: true, d: "Genotipo: los alelos que tienes. Fenotipo: lo que se ve (la apariencia, incluida la conducta)." },
              { t: "Homocigoto y heterocigoto", n: true, d: "Homocigoto: dos alelos iguales (AA, aa). Heterocigoto: dos distintos (Aa)." },
              { t: "Dominante y recesivo", n: true, d: "Dominante (A mayúscula): se expresa con una sola copia. Recesivo (a minúscula): solo se expresa con otro igual." },
              { t: "Locus, loci y cariotipo", n: true, d: "Locus: sitio fijo de un gen en el cromosoma (loci en plural). Cariotipo: el conjunto de todos los cromosomas." }
            ]}
          ]},
          { t: "2. Leyes de Mendel", n: true, d: "Mendel (1822–1884), monje, publicó «Experimentos sobre hibridación de plantas» en 1866. Descubrió que los genes no se mezclan: se conservan íntegros de una generación a otra.", c: [
            { t: "Método", n: true, d: "Usó 7 caracteres discretos o cualitativos del guisante (sin puntos intermedios: alto o bajo). Obtuvo líneas puras por autofecundación y luego hizo fecundación cruzada entre ellas." },
            { t: "1. Requisito de uniformidad", n: true, d: "Al cruzar dos líneas puras (P: AA × aa), toda la F1 es igual (Aa, amarilla), sea cual sea el sentido del cruce." },
            { t: "2. Ley de la segregación", n: true, d: "Los dos alelos se separan al formar los gametos. F1 × F1 → F2: ¾ dominante y ¼ recesivo (3:1). El rasgo recesivo reaparece: no se había perdido." },
            { t: "3. Combinación independiente", n: true, d: "Con dos rasgos (amarilla-lisa × verde-rugosa), la F1 es toda amarilla y lisa y la F2 da 9:3:3:1. Cada pareja de alelos se combina de forma independiente al formar gametos." },
            { t: "Tablero de Punnett", n: true, d: "Cuadro para calcular los genotipos posibles de la descendencia de un cruce." },
            { t: "Cruzamiento prueba", n: true, d: "Se cruza con un homocigoto recesivo (aa) para saber qué genotipo hay detrás de un fenotipo dominante. Si toda la descendencia es dominante, era AA; si sale 50 % y 50 %, era Aa." },
            { t: "Se cumplen siempre", n: true, d: "Las excepciones (herencia intermedia, codominancia, pleiotropismo, epistasia) solo lo son en apariencia: ver la rama 8." }
          ]},
          { t: "3. Reproducción sexual", d: "La meiosis explica por qué se cumplen las leyes de Mendel. Teoría cromosómica de la herencia (Boveri y Sutton): los genes están en lugares concretos de los cromosomas.", c: [
            { t: "Diploide y haploide", c: [
              { t: "Células somáticas: 2n = 46", d: "23 parejas: 22 de autosomas (44 cromosomas) y 1 de cromosomas sexuales. Cada célula guarda toda la información del organismo." },
              { t: "Gametos: n = 23", d: "22 autosomas y 1 cromosoma sexual. Cada gameto recibe una copia, y solo una, de cada cromosoma." },
              { t: "Cromosomas sexuales", n: true, d: "Mujer: XX (homogamética, sus gametos siempre llevan X). Hombre: XY (heterogamético o hemicigótico), por lo que determina el sexo de la descendencia. Siempre tiene que haber al menos un X." }
            ]},
            { t: "Mitosis", d: "Reproducción de las células somáticas: de una célula diploide salen dos idénticas.", c: [
              { t: "Fases", n: true, d: "Interfase (se duplica el ADN) → profase → metafase (los cromosomas se alinean y se enganchan al huso por el centrómero) → anafase (se separan las CROMÁTIDAS) → telofase y citocinesis (dos células 2n)." }
            ]},
            { t: "Meiosis", d: "Una célula diploide da cuatro células haploides (gametos).", c: [
              { t: "Meiosis I (reduccional)", d: "Profase I: sobrecruzamiento. Metafase I: las parejas de homólogos se alinean. Anafase I: se separan los HOMÓLOGOS. Telofase I: dos células n." },
              { t: "Meiosis II", d: "Sin duplicar el ADN. Anafase II: se separan las CROMÁTIDAS (que ya no son idénticas). Resultado: cuatro células hijas con la mitad de cromosomas." },
              { t: "Analogía", n: true, d: "Fotocopiar dos dibujos de flores (azul y amarilla), cortarlos, mezclarlos y pegarlos: salen cuatro flores con combinaciones distintas." }
            ]},
            { t: "Sobrecruzamiento", d: "En la profase I, los homólogos se aparean (sinapsis) formando bivalentes o tétradas e intercambian trozos de ADN (crossing over).", c: [
              { t: "Quiasma", d: "Punto de cruce en forma de X donde ocurre el intercambio." },
              { t: "Recombinación génica", d: "Aparecen en un mismo cromosoma alelos del padre y de la madre. Nº de gametos distintos = 2 elevado al nº de loci heterocigotos." },
              { t: "Ligamiento", d: "Cuanto más juntos están dos loci, menos probable es el sobrecruzamiento entre ellos. Si la recombinación es casi nula, están ligados y no se combinan de forma independiente. El % de recombinación refleja la distancia física." }
            ]}
          ]},
          { t: "4. Cromosoma y ADN", c: [
            { t: "Requisitos del material genético", n: true, d: "Guardar la información, copiarse fielmente y tener capacidad de cambio." },
            { t: "ADN", d: "Doble cadena ANTIPARALELA de nucleótidos. El esqueleto es ácido fosfórico y desoxirribosa; los escalones son las bases nitrogenadas.", c: [
              { t: "Bases", d: "Púricas: adenina (A) y guanina (G). Pirimidínicas: citosina (C) y timina (T); en el ARN, uracilo (U) en lugar de timina." },
              { t: "Complementariedad", d: "A siempre con T y G con C, por puentes de hidrógeno. Así hay una relación 1:1 entre púricas y pirimidínicas.", c: [
                { t: "Ejercicio tipo", n: true, d: "Si la T es el 17 %, la A también es el 17 %. El 66 % restante se reparte entre C y G: 33 % cada una." }
              ]},
              { t: "Doble hélice", d: "Las dos cadenas se enrollan en espiral. Estructura descrita por Watson y Crick." }
            ]},
            { t: "ARN", n: true, d: "Una sola cadena. Esqueleto de ácido fosfórico y ribosa. Bases A, G, C y U (A con U, G con C). Tipos: mensajero (ARNm), ribosómico (ARNr, forma los ribosomas) y de transferencia (ARNt)." },
            { t: "Replicación del ADN", n: true, d: "Semiconservativa: de una molécula salen dos, y cada una conserva una hebra antigua y una nueva. Las dos serán las cromátidas del cromosoma metafásico.", c: [
              { t: "Helicasa", n: true, d: "Desenrolla el ADN y separa las cadenas: horquilla de replicación." },
              { t: "ADN polimerasa", n: true, d: "Lee en sentido 3'→5' y crea en sentido 5'→3', siguiendo la complementariedad (si lee A, pone T). Cadena adelantada." },
              { t: "Primasa y fragmentos de Okazaki", n: true, d: "En la cadena retrasada, la primasa pone cebadores sobre los que trabaja la polimerasa. Así se forman trocitos llamados fragmentos de Okazaki." }
            ]},
            { t: "Empaquetamiento", d: "Cada cromosoma es una molécula de ADN unida a proteínas, sobre todo histonas, que lo condensan de forma ordenada. Para expresarse, el ADN debe estar poco condensado; para transmitirse, totalmente empaquetado.", c: [
              { t: "Nucleosomas", d: "Las histonas forman su núcleo: «collar de cuentas»." },
              { t: "Fibra de 30 nm", d: "Los nucleosomas se pliegan." },
              { t: "Cromatina", d: "Eucromatina (más dispersa) y heterocromatina (más densa)." },
              { t: "Cromosoma metafásico", d: "Máxima condensación: dos cromátidas unidas por el centrómero, con un brazo corto (p) y uno largo (q)." }
            ]}
          ]},
          { t: "5. La información genética", c: [
            { t: "Garrod", d: "El metabolismo es el nexo entre genes y fenotipo." },
            { t: "Beadle y Tatum", d: "«Un gen, una enzima». Después se amplió: un gen codifica un polipéptido. Son los genes estructurales." },
            { t: "Glosario", n: true, d: "Aminoácidos: piezas de las proteínas (hay 20). Péptido o polipéptido: cadena de aminoácidos. Proteína: uno o varios polipéptidos. Enzima: proteína que acelera reacciones químicas. Ribosoma: fábrica de proteínas, situada en el citoplasma." },
            { t: "Dogma central (Crick)", d: "ADN → transcripción → ARN → traducción → proteína. El ADN también puede duplicarse. Ojo: los apuntes lo fechan en 1970, pero Crick lo formuló en 1958 y lo reformuló en 1970.", c: [
              { t: "Transcripción (núcleo)", d: "La ARN polimerasa se une al promotor (secuencia de inicio) y copia hasta la secuencia de fin siguiendo la complementariedad (A-U, G-C). Resultado: el transcrito primario (ARNm con intrones y exones)." },
              { t: "Maduración del ARNm", d: "Se eliminan los intrones (sin información) y quedan los exones. El ARNm maduro sale del núcleo. Ojo: las diapositivas dicen que madura en el citoplasma; los apuntes y el libro, que en el núcleo, que es lo correcto." },
              { t: "Traducción (citoplasma)", d: "El ribosoma lee el ARNm. Cada ARNt lleva un aminoácido y un anticodón complementario del codón del ARNm. Se forma el polipéptido.", c: [
                { t: "Triplete, codón y anticodón", n: true, d: "ADN: triplete (con T), por ejemplo ATC. ARNm: codón (con U), UAG. ARNt: anticodón (con U), AUC." },
                { t: "ARNt", n: true, d: "Unos 80 nucleótidos en forma de hoja de trébol: el anticodón en un bucle y el aminoácido en el extremo 3'." }
              ]}
            ]},
            { t: "Código genético", d: "Pasa de 4 nucleótidos a 20 aminoácidos. Cada 3 nucleótidos codifican 1 aminoácido: 4³ = 64 combinaciones.", c: [
              { t: "Redundante o degenerado", d: "Varios codones dan el mismo aminoácido." },
              { t: "Sin superposición", d: "Cada base pertenece a un solo codón." },
              { t: "Lectura lineal, sin comas", d: "Una vez empieza, el ribosoma no para hasta el STOP." },
              { t: "Universal", d: "Lo usan todos los seres vivos." }
            ]}
          ]},
          { t: "6. Regulación de la expresión génica", d: "Todas las células tienen la misma información; la regulación decide qué genes se activan y convierte una célula en neurona, glóbulo rojo o fibra muscular.", c: [
            { t: "A corto plazo", d: "Transitoria y ligada al metabolismo (depende, por ejemplo, de lo que comas).", c: [
              { t: "Gen regulador", d: "Codifica la proteína reguladora (factor de transcripción o represor). Esta se une a la secuencia reguladora (operador), al inicio del gen estructural, y impide o facilita que se una la ARN polimerasa. Encajan como piezas de un puzle." },
              { t: "Correpresores", n: true, d: "Dan a la proteína reguladora la forma adecuada para unirse al ADN y BLOQUEAR la expresión." },
              { t: "Inductores", n: true, d: "Separan del ADN a la proteína reguladora, de modo que la ARN polimerasa puede trabajar y el gen se EXPRESA." },
              { t: "Operón lac (1961)", n: true, d: "En bacterias. Sin lactosa, el represor bloquea el operador. Cuando llega lactosa (inductor), se une al represor, este se suelta y se fabrican las tres enzimas que la degradan (genes lacZ, lacY y lacA). Al acabarse la lactosa, se vuelve a bloquear." }
            ]},
            { t: "A largo plazo", d: "Ligada al desarrollo y a la diferenciación celular. Bloqueo permanente, aunque no irreversible. Ocurre al principio del desarrollo y se hereda en la mitosis.", c: [
              { t: "Homeobox", d: "Homeogenes que comparten 180 bases (60 aminoácidos). Clave para la diferenciación celular." },
              { t: "Metilación", d: "Se añade un grupo metilo (CH₃) al ADN, lo que impide la transcripción." },
              { t: "Condensación", d: "Grandes regiones o cromosomas enteros se condensan y la ARN polimerasa no llega a los promotores. Ejemplo: la inactivación del cromosoma X." }
            ]},
            { t: "¿Es ADN o no?", n: true, d: "SÍ es ADN: cebador, fragmentos de Okazaki, promotor, secuencia de fin, intrón, exón, gen estructural, gen regulador y operador. NO lo es: helicasa, ADN polimerasa, primasa, ARN polimerasa, factor de transcripción, correpresor e inductor." }
          ]},
          { t: "7. Mutaciones", d: "Cambios permanentes en el ADN que se producen al azar. No hay que confundirlos con la segregación ni con la recombinación.", c: [
            { t: "Clasificación", c: [
              { t: "Por su causa", d: "Espontáneas o inducidas por mutágenos." },
              { t: "Por la célula", d: "Somáticas: pasan a las células hijas, pero NO a la descendencia. Germinales: SÍ pasan a la descendencia." },
              { t: "Por el cromosoma", d: "Autosómicas o ligadas a X o Y." },
              { t: "Por el cambio molecular", d: "Puntuales: se sustituye un nucleótido. De marco (frameshift): se insertan o eliminan nucleótidos y se desplaza la lectura de todos los tripletes." },
              { t: "Por sus efectos", d: "Pérdida de función: dominantes (la proteína nueva estorba a la normal) o recesivas (la normal basta). Ganancia de función: suelen ser dominantes. Letales: interrumpen un proceso vital, por ejemplo con esterilidad. Neutras: en intrones o silenciosas (el codón cambia, pero da el mismo aminoácido)." }
            ]},
            { t: "Alteraciones estructurales", n: true, d: "Cambian la estructura del cromosoma.", c: [
              { t: "Deleción", n: true, d: "Se pierde un fragmento. Ejemplos: síndromes de Williams, Prader-Willi y Angelman." },
              { t: "Duplicación", n: true, d: "Se repiten uno o varios genes." },
              { t: "Inversión", n: true, d: "Cambia el orden de los genes. Pericéntrica: incluye el centrómero. Paracéntrica: no lo incluye." },
              { t: "Traslocación", n: true, d: "Un fragmento cambia de cromosoma. Recíproca: intercambio entre dos cromosomas. Robertsoniana: se unen los brazos largos de dos cromosomas y se pierden los cortos (de 46 a 45 cromosomas). Causa el Down familiar." }
            ]},
            { t: "Mutaciones genómicas", n: true, d: "Cambia el número de cromosomas.", c: [
              { t: "Poliploidía", n: true, d: "Más de dos juegos completos (triploidía…). En humanos lleva a aborto." },
              { t: "Monosomía: Turner (45,X)", n: true, d: "La única monosomía compatible con la vida. Baja estatura por el gen SHOX." },
              { t: "Trisomías sexuales", n: true, d: "47,XXX: mujer con fenotipo normal y dos corpúsculos de Barr. 47,XXY (Klinefelter): hombre con problemas de fertilidad, ginecomastia e inhibición social, y con corpúsculo de Barr. 47,XYY: hombre más alto, con dificultades de aprendizaje verbal, hiperactividad e impulsividad, sin corpúsculo de Barr." },
              { t: "Trisomía 21: Down", n: true, d: "47 cromosomas. Alrededor del 5 % tienen 46: Down por traslocación robertsoniana 14/21." },
              { t: "Corpúsculo de Barr", n: true, d: "Uno de los dos X de la mujer se inactiva por condensación (gen XIST) para igualar la dosis génica con los hombres. Un 15 % escapa a la inactivación, donde está el gen SHOX, en la zona pseudoautosómica." }
            ]}
          ]},
          { t: "8. Excepciones aparentes a Mendel", d: "Las leyes se cumplen, pero no se ven a simple vista.", c: [
            { t: "Herencia intermedia", d: "Dominancia incompleta: el heterocigoto es intermedio. Dondiego de noche: roja × blanca → F1 toda rosa → F2 1 roja : 2 rosas : 1 blanca. El fenotipo depende de cuántos alelos con pigmento hay.", n: true },
            { t: "Codominancia", d: "Se expresan los dos alelos. Grupos sanguíneos: A y B son codominantes y 0 es recesivo.", c: [
              { t: "Grupos AB0", n: true, d: "A (AA o A0) tiene antígeno A y anticuerpos anti-B. B (BB o B0) tiene antígeno B y anticuerpos anti-A. AB tiene ambos antígenos y ningún anticuerpo (receptor universal). 0 (00) no tiene antígenos (donante universal)." },
              { t: "Ejercicio tipo", n: true, d: "Madre A0 × padre B0 → 25 % AB, 25 % A, 25 % B y 25 % 0. En la tabla de las diapositivas sale 3 A : 3 B : 2 AB : 1 0." },
              { t: "Rh", n: true, d: "Rh+ es dominante (++ o +−) y Rh− es recesivo (−−)." }
            ]},
            { t: "Pleiotropismo", n: true, d: "Un gen afecta a varios rasgos y puede ser dominante en unos y recesivo en otros. Ejemplo: el albinismo en ratas (falta de melanina y mayor sensibilidad)." },
            { t: "Epistasia", d: "Dos genes y un rasgo: un gen enmascara al otro; su expresión es requisito para que el otro se manifieste.", c: [
              { t: "Fenotipo Bombay", n: true, d: "Una mujer aparentemente del grupo 0 (pero hh, sin sustancia H) tuvo hijos AB y B con un hombre A. Su verdadero grupo (B o AB) estaba oculto." }
            ]},
            { t: "Hemoglobina: depende del nivel", n: true, d: "Alelo HbβS (anemia falciforme). A nivel molecular hay codominancia (los dos tipos de globina). A nivel celular, con poco oxígeno, dominancia incompleta. Frente a la malaria, HbβS es dominante, así que el heterocigoto resiste la malaria sin tener anemia." }
          ]},
          { t: "9. Transmisión y pedigrís", n: true, d: "Herencia monogénica (un gen: rasgos mendelianos) o poligénica (varios genes: altura, inteligencia). En humanos no se pueden hacer cruces: se estudian genealogías o pedigrís.", c: [
            { t: "Autosómica dominante", n: true, d: "Enfermos AA o Aa; sanos aa. Si un hijo está enfermo, el padre o la madre tiene que estarlo. Ejemplos: FOXP2 y el lenguaje (familia KE), síndrome de fase adelantada del sueño e insomnio familiar fatal." },
            { t: "Autosómica recesiva", n: true, d: "Solo enferman los homocigotos (pp). Los heterocigotos son portadores. Importa la consanguinidad. Ejemplo: fenilcetonuria (PKU). Por defecto, el resto de enfermedades del tema, salvo que el enunciado diga otra cosa." },
            { t: "Ligada al sexo (X)", n: true, d: "Mujer enferma XaXa; portadora XAXa; hombre enfermo XaY. Los hombres enferman mucho más. Ejemplos: hemofilia A, daltonismo y X frágil." },
            { t: "X frágil", n: true, d: "Segunda causa de discapacidad intelectual tras el Down. Una repetición excesiva de nucleótidos hipermetila y bloquea el gen FMR-1. Más grave en hombres." },
            { t: "Trucos de examen", n: true, d: "Si un pedigrí está en blanco, descarta por orden: 1) ligada al sexo (si una hija está enferma, el padre también; si la madre está enferma, todos los hijos varones también); 2) dominante (cada hijo enfermo tiene un progenitor enfermo); 3) si no es ninguna, es recesiva." }
          ]},
          { t: "10. Genes y conducta humana", n: true, c: [
            { t: "Diferenciación sexual", n: true, c: [
              { t: "Gen SRY (cromosoma Y)", n: true, d: "Gen regulador: codifica el factor determinante de testículos y activa a SOX9 (cromosoma 17). Un XY sin SRY tiene fenotipo femenino; un XX con SRY traslocado, masculino." },
              { t: "Feminización testicular", n: true, d: "XY con testículos, pero el receptor de andrógenos está mutado (gen en el X): fenotipo femenino sin menarquia, sin órganos internos femeninos y sin vello. Demuestra que SRY y SOX9 son necesarios, pero no suficientes." },
              { t: "Hiperplasia adrenal congénita", n: true, d: "Autosómica recesiva (gen CYP21): exceso de testosterona y poco cortisol. Mujeres XX con genitales externos masculinizados y comportamiento masculinizado." }
            ]},
            { t: "Sueño", n: true, c: [
              { t: "Ritmo circadiano", n: true, d: "Reloj en el núcleo supraquiasmático del hipotálamo. En hámsteres, con alelos normales el ciclo es de 24 h; con un alelo TAU, de 22 h; con dos TAU, de 20 h." },
              { t: "Fase adelantada (ASPS)", n: true, d: "Autosómica dominante. Mutación en CK1 que afecta a Per2. Se duermen entre las 18 y las 21 h y se despiertan entre las 2 y las 5 h." },
              { t: "Fase demorada (DSPS)", n: true, d: "Afecta al 1 %. Variante de Per3. Se duermen hacia las 3 h y se despiertan entre las 10 y las 15 h." },
              { t: "Insomnio familiar fatal", n: true, d: "Autosómica dominante. Gen PRNP (cromosoma 20), el mismo que en Creutzfeldt-Jakob: la mutación 178 con metionina en 129 da insomnio fatal; con valina en 129, Creutzfeldt-Jakob." },
              { t: "Narcolepsia", n: true, d: "Recesiva. Somnolencia diurna, parálisis del sueño, alucinaciones y cataplejía. En perros falta el receptor de hipocretina; en humanos degeneran las neuronas que la producen." }
            ]},
            { t: "Hambre y obesidad", n: true, d: "Leptina: hormona de la saciedad que actúa en el hipotálamo. Coleman (1969): a los ratones ob/ob les falta la leptina y a los db/db, su receptor. También interviene el receptor de melanocortina MC4R." },
            { t: "Serotonina (5-HT)", n: true, d: "Núcleos del rafe. Niveles bajos se asocian a depresión y agresividad. Transportador SERT: con el alelo corto (S) y una infancia traumática hay más ansiedad o depresión (SS depresión severa, SL menor); LL protege. MAOA también regula los niveles de serotonina." },
            { t: "Dopamina", n: true, d: "Clave para la motivación. Poca: Parkinson. Mucha: esquizofrenia. El alelo largo del receptor D4 se asocia a la búsqueda de sensaciones, al TDAH (DRD4 en la corteza prefrontal; DAT1 en el estriado) y a las adicciones." },
            { t: "Impresión genómica", n: true, d: "Un gen se expresa o no según venga del padre o de la madre. Deleción en el brazo largo del cromosoma 15: si es la del padre, Prader-Willi (obesidad…); si es la de la madre, Angelman (risa nerviosa, discapacidad intelectual).", c: [
              { t: "Síndrome de Williams", n: true, d: "Deleción en 7q11.2 (unos 20 genes). CI bajo y fallos espaciales y numéricos, pero un lenguaje muy bueno, mucha sociabilidad y talento musical. Apoya la teoría modular de la psicología evolucionista." },
              { t: "Disomía uniparental", n: true, d: "Las dos copias de un cromosoma vienen del mismo progenitor. Hacen falta genes de ambos para formar embrión y placenta (si no, se forma una mola)." }
            ]}
          ]}
        ]
      },
      linea: [
        { y: 1859, t: "Selección natural", d: "Darwin: la conducta es importante para la adaptación y heredable hasta cierto punto.", g: "Evolución" },
        { y: 1866, t: "Experimentos de Mendel", d: "Gregor Mendel publica «Experimentos sobre hibridación de plantas»: los genes no se mezclan y se heredan como unidades.", g: "Genética", n: true },
        { y: 1869, t: "Hereditary Genius", d: "Francis Galton: la inteligencia tiene base genética. Fundador de la genética de la conducta. La fecha es una ampliación.", g: "Conducta", n: true, x: true },
        { y: 1902, t: "Garrod: genes y metabolismo", d: "Archibald Garrod propone el metabolismo como nexo entre genes y fenotipo. La fecha es una ampliación.", g: "Molecular", x: true },
        { y: 1903, t: "Teoría cromosómica de la herencia", d: "Sutton y Boveri: los genes están en los cromosomas y la meiosis explica a Mendel. Fecha: ampliación.", g: "Genética", n: true, x: true },
        { y: 1911, t: "Ligamiento y mapas genéticos", d: "Thomas H. Morgan, con moscas Drosophila: los genes cercanos se heredan juntos. Ampliación.", g: "Genética", x: true },
        { y: 1940, l: "1930–40", t: "Teoría sintética de la evolución", d: "Neodarwinismo: la evolución es un cambio en las frecuencias alélicas. Fecha aproximada.", g: "Evolución", x: true },
        { y: 1941, t: "Un gen, una enzima", d: "George Beadle y Edward Tatum. La fecha es una ampliación.", g: "Molecular", x: true },
        { y: 1953, t: "Doble hélice del ADN", d: "James Watson y Francis Crick describen la estructura del ADN. La fecha es una ampliación.", g: "Molecular", x: true },
        { y: 1958, t: "Dogma central", d: "Francis Crick: ADN → ARN → proteína. Los apuntes ponen 1970, el año en que Crick lo reformuló.", g: "Molecular", n: true, x: true },
        { y: 1961, t: "Modelo del operón", d: "Regulación de los genes lac en bacterias: represor, operador e inductor (lactosa).", g: "Molecular", n: true },
        { y: 1962, l: "Inicios 60", t: "Perros narcolépticos", d: "Nacen camadas de perros con narcolepsia. Con cría selectiva se demuestra que la causa es un alelo recesivo (receptor de hipocretina).", g: "Conducta", n: true },
        { y: 1966, l: "1961–66", t: "Se descifra el código genético", d: "Nirenberg, Khorana y otros: codones de tres nucleótidos, 64 combinaciones. Ampliación.", g: "Molecular", x: true },
        { y: 1969, t: "Ratones obesos ob y db", d: "Coleman: a los ob/ob les falta una hormona (la leptina) y a los db/db, su receptor.", g: "Conducta", n: true }
      ]
    }
  ]
});
