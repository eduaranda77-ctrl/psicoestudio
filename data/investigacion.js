// Fundamentos de Investigación: contenido por temas (mapa mental y línea de tiempo).
// Fuentes: manual «Fundamentos de investigación en Psicología» (Quintanilla, García Gallego, Rodríguez Fernández,
// Fontes de Gracia y Sarriá, 2.ª ed., UNED, 2020), apuntes de Nessa T. (2021/22) y preguntas de exámenes oficiales (2017-2026).
// Nodo del mapa: { t: título, d: detalle, n: true si es pregunta frecuente de examen, x: true si es ampliación (no viene en el manual), c: [hijos] }
// Evento de la línea: { y: año para ordenar, l: etiqueta, t, d, g: grupo, n, x }
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "investigacion",
  nombre: "Fundamentos de Investigación",
  corto: "Investigación",
  color: "#0f8f6e",
  fuente: "del manual",
  marca: "Examen",
  marcaLarga: "pregunta frecuente de examen",
  nota: "Resumen redactado a partir del manual (Quintanilla et al., 2020), los apuntes de Nessa T. y las preguntas de exámenes oficiales. El examen tiene 30 preguntas de 3 opciones: unas 10 sobre un estudio que hay que leer (el «diseño»), unas 17 teóricas en el orden de los 11 temas, 2 de la PEC y 1 de reserva.",
  temas: [
    // ------------------------------------------------------------------ TEMA 1
    {
      n: 1,
      titulo: "El método científico y las estrategias de investigación",
      resumen: "Qué caracteriza al método científico, qué es una teoría (funciones y cualidades), modelos, perspectivas, constructos y variables, métodos, diseños y técnicas, investigación cuantitativa frente a cualitativa, estrategias manipulativas y no manipulativas, y la aproximación multimétodo.",
      mapa: {
        t: "El método científico y las estrategias de investigación",
        d: "Tema 1 del manual. En cada examen caen 1 o 2 preguntas teóricas, y además las preguntas del «diseño» piden casi siempre decir si un estudio es experimental, cuasiexperimental o ex post facto.",
        c: [
          { t: "El método científico", n: true, c: [
            { t: "Inicio de la ciencia moderna", d: "Muchos filósofos la sitúan en la 2.ª mitad del siglo XV y principios del XVI (la revolución científica). Nueva forma de mirar el mundo, funcional y mecanicista, con interés pragmático por controlar la naturaleza (Mardones, 2001)." },
            { t: "Tres claves (Shadish et al., 2002)", d: "1) La observación sistemática como rasgo central, para explicar la naturaleza y también para corregirse a sí misma (Galileo y la Inquisición). 2) Controlar las influencias extrañas: nacen los laboratorios y los instrumentos de medida. 3) Pasar de la observación pasiva a la observación activa de los cambios deliberados: la experimentación." },
            { t: "Figuras", d: "Leonardo da Vinci, Copérnico, Kepler, Galileo, Newton y Gilbert. En la transición del siglo XVII al XVIII ya está fijado el método científico; la ciencia se consagra como actividad intelectual de primer orden (Mazuecos, 1992)." },
            { t: "Definición", n: true, d: "«Procedimiento general, empírico, sistemático, controlado y crítico, para la obtención de conocimiento». General: claves adaptables a cada disciplina. Empírico: se basa en la observación de los hechos. Sistemático y controlado: planificación y aplicación rigurosa, registro ordenado y controlado para obtener datos fiables. Crítico: revisable, sometido a juicio externo y capaz de corregirse." },
            { t: "Conocimiento público y replicación", n: true, d: "La exposición pública permite a la ciencia auto-corregirse, sobre todo mediante la replicación. La ciencia es un desarrollo social, una colaboración a gran escala en el espacio y en el tiempo (Stanovich, 2010). Repetir el estudio igual o variando condiciones = replicarlo." },
            { t: "Ciclo investigador (Fig. 1.1)", d: "Pregunta de investigación → planificación del estudio empírico → realización / recogida de datos → análisis de datos y conclusiones → conocimiento / teoría. Proceso sistemático y dinámico, de pasos ordenados pero global e integrado; circular, porque las conclusiones generan nuevas preguntas. Los primeros pasos determinan los siguientes." },
            { t: "Método inductivo", n: true, d: "De la observación repetida de hechos particulares se extraen conclusiones generales para todos los objetos o eventos de esa naturaleza." },
            { t: "Método hipotético-deductivo", n: true, d: "Usa inducción y deducción. De la teoría se deducen hipótesis (afirmaciones, predicciones o respuestas a la pregunta de estudio); el estudio empírico las pone a prueba. Es el de la investigación cuantitativa y el predominante en Psicología." },
            { t: "Inducción y deducción", n: true, d: "Inducción: conclusiones generales a partir de datos particulares. Deducción: la conclusión se infiere necesariamente de los axiomas o premisas aplicando las reglas de la lógica." },
            { t: "Fortalece o debilita, no demuestra", n: true, d: "Si los datos apoyan la hipótesis, la teoría se fortalece; si no, se debilita. Nunca se prueba como cierta ni como falsa: las conclusiones son parciales y provisionales y puede haber errores de procedimiento. Solo la acumulación de resultados contrarios cambia o hace abandonar una teoría." }
          ]},
          { t: "La teoría científica", n: true, c: [
            { t: "Qué es", d: "Una elaboración conceptual, un entramado lógico de ideas que pretende explicar cómo y por qué ocurre un fenómeno. Fenómeno: manifestación de una actividad de la naturaleza que se percibe por los sentidos." },
            { t: "Kerlinger (1985)", n: true, d: "«Un conjunto de constructos (conceptos), definiciones y proposiciones relacionadas entre sí, que presenta un punto de vista sistemático de fenómenos mediante la especificación de relaciones entre variables, con el objeto de explicar y predecir los fenómenos»." },
            { t: "Funciones", n: true, d: "1) Sistematizar el conocimiento. 2) Explicar cómo y por qué ocurre un fenómeno (la fundamental). 3) Predecir si se producirá y de qué manera. 4) Orientar la investigación (ligada al método hipotético-deductivo). Hernández et al. (2007)." },
            { t: "Cualidades", n: true, c: [
              { t: "Ser susceptible de prueba y modificación", d: "De ella se derivan hipótesis contrastables empíricamente." },
              { t: "Coherencia lógica", n: true, d: "Elementos y relaciones formulados de forma clara y precisa, afirmaciones interrelacionadas y sin contradicciones." },
              { t: "Capacidad de descripción, explicación y predicción", d: "Cuanto más completa y más evidencia empírica, mayor capacidad predictiva." },
              { t: "Alcance", d: "Mayor amplitud o alcance explicativo cuantos más fenómenos y más diversos explique." },
              { t: "Simplicidad (parsimonia)", n: true, d: "Usa el menor número de proposiciones y componentes necesarios. NO es un requisito, sino una cualidad deseable. Navaja de Ockham (Guillermo de Ockham, 1280-1349)." },
              { t: "Fertilidad", d: "Capacidad de generar nuevas preguntas, observaciones y descubrimientos." }
            ]},
            { t: "Ejemplo: disonancia cognitiva", d: "Festinger (1957). Cogniciones incoherentes producen un estado incómodo (disonancia) que la persona intenta reducir; es un factor motivacional. Experimento de Festinger y Carlsmith (1959): quien mintió por 1 dólar valoró mejor la tarea aburrida que quien cobró 20. Teoría sencilla, coherente, contrastable, fértil y de gran alcance." }
          ]},
          { t: "Modelos, perspectivas, constructos y variables", n: true, c: [
            { t: "Modelo", d: "Alcance explicativo menor que una teoría: fenómenos específicos y ámbito acotado. Se expresa en ecuaciones o estructuras funcionales y a veces usa analogías (modelo modularista de las funciones superiores). En la Psicología actual abundan los modelos más que las grandes teorías." },
            { t: "Perspectiva", n: true, d: "Aproximación general más amplia que una teoría. Ej.: perspectiva innatista frente a perspectiva bio-psico-social del desarrollo (Gutiérrez et al., 2017). Orden de generalidad: perspectiva > teoría > modelo." },
            { t: "Constructo", n: true, d: "Concepto abstracto, no directamente observable (inteligencia, creatividad, ansiedad), que se infiere de ciertos datos. Se define por otros constructos o con una definición operacional (TTCT de Torrance, 1966)." },
            { t: "Variable", n: true, d: "Característica que podemos observar o medir en objetos o fenómenos y que puede presentar al menos dos valores. Operativizar un constructo lo convierte en variables." }
          ]},
          { t: "Métodos, diseños y técnicas", n: true, c: [
            { t: "Métodos", n: true, d: "«Expresiones concretas del procedimiento general que constituye el método científico» (Moreno, 1983). Se refieren a todo el proceso de investigación, con una estrategia general que condiciona cada etapa." },
            { t: "Técnicas", n: true, d: "Procedimientos específicos para etapas particulares (documentación, muestreo, control, recogida y análisis de datos). Relación parte-todo con los métodos; una técnica sirve para métodos distintos." },
            { t: "Diseño", n: true, d: "Punto intermedio entre métodos y técnicas: elección y especificación del procedimiento de obtención de datos. «Un plan estructurado de acción que, en función de unos objetivos básicos, está orientado a la obtención de información o datos relevantes a los problemas planteados» (Arnau, 1990, p. 27)." },
            { t: "Polisemia del diseño", d: "Como verbo: decisiones de planificación antes de recoger los datos. Función denominativa: etiquetas convencionales que nombran el procedimiento (diseño experimental de dos grupos aleatorios)." },
            { t: "Método ≠ metodología", d: "Metodología (del griego) = tratado o estudio del método." }
          ]},
          { t: "Cuantitativa frente a cualitativa", n: true, c: [
            { t: "Origen", d: "La psicología científica nace bajo el positivismo de principios del siglo XX. Positivismo: Comte, hacia 1830 (Sternberg, 1996); post-positivismo: la verdad es solo probablemente cierta." },
            { t: "Controversia", d: "Explicación frente a comprensión; lo nomotético (general) frente a lo ideográfico (particular). Hoy se defiende su combinación: método mixto (León y Montero, 2015; López et al., 2010)." },
            { t: "Cuantitativa", n: true, d: "Contrastar hipótesis con datos; método hipotético-deductivo; raíces en el positivismo (solo lo observable y medible); realidad única; investigador imparcial y objetivo; estadística; su estrategia idónea es el experimento, con diseño muy estructurado." },
            { t: "Cualitativa", n: true, d: "Raíces en el constructivismo y la fenomenología; realidad múltiple, verdad histórica y social; procede de modo inductivo; el investigador es la herramienta; diseño poco estructurado y emergente; investigación interpretativa; enfoque ideográfico." },
            { t: "Postulados y paradigmas", n: true, d: "La diferencia entre ambas parte de postulados distintos. Postulados: verdades auto-evidentes en periodos de ciencia normal; fundamentan paradigmas y métodos. Kuhn (1962/1971) acuñó «paradigma»: ciencia normal y ciencia revolucionaria. Cuadro 1.1 (Maykut y Morehouse, 1994)." }
          ]},
          { t: "Estrategias manipulativas", n: true, c: [
            { t: "Experimentación", n: true, d: "La estrategia más potente de la investigación cuantitativa; estudia relaciones causales." },
            { t: "Condiciones de causalidad (Mill)", n: true, d: "John Stuart Mill (1843/1912): a) la causa precede al efecto; b) el efecto está relacionado con la causa; c) se pueden desechar otras explicaciones distintas de la causa." },
            { t: "Qué se hace en un experimento", n: true, d: "Manipular la VI (la causa), observar cómo covaría la VD (el efecto) y controlar las variables extrañas (explicaciones alternativas)." },
            { t: "Ejemplo del alcohol", d: "VI: alcoholemia (0; 0,25; 0,50 mg/l); VD: tiempo de reacción al frenar en un simulador. Intergrupos (un grupo por condición) o intragrupo (todos pasan por todas). Asignación aleatoria → equivalencia inicial. Velocidad fija a 100 km/h = técnica de constancia." },
            { t: "Asignación aleatoria", n: true, d: "Su objetivo es la equivalencia inicial de los grupos (previa a la intervención), no la representatividad de la muestra." },
            { t: "Cuasiexperimentos", n: true, d: "Problemas reales no trasladables al laboratorio. Manipulan la VI y tienen grupos de control, pero sin asignación aleatoria: no se garantiza la equivalencia inicial. Grado de control intermedio. Campbell y Stanley (1963), Cook y Campbell (1976, 1979), Shadish et al. (2002)." }
          ]},
          { t: "Estrategias no manipulativas", n: true, c: [
            { t: "Variables de selección de valores", n: true, d: "Cuando no se puede manipular por razones éticas, por ser organísmicas (edad, sexo) o de historia vital (tamaño de la familia, experiencia laboral, lugar de nacimiento): se seleccionan participantes que ya tienen el valor." },
            { t: "Predictora y criterio", n: true, d: "En estos estudios la VI se llama variable predictora y la VD variable criterio o pronóstico. Ejemplo: hijo con discapacidad sensorial (predictora) y estrés parental (criterio)." },
            { t: "Limitación principal", n: true, d: "No se asegura la equivalencia de los grupos ni la relación antecedente-consecuente: solo se concluye que las variables están relacionadas (covariación), no causalidad." },
            { t: "Método correlacional", d: "Nombre histórico. Galton (1822-1911), fundador de la corriente psicométrica; Pearson (1857-1936), correlación y regresión simple; Psicología Correlacional (Cronbach, 1979). Elementos críticos: naturaleza de las variables y recogida de datos sin manipulación." },
            { t: "Ex post facto", n: true, d: "Objetivos analíticos o relacionales: relaciones funcionales entre variables tal como se dan (Kerlinger, 1985; León y Montero, 2015). Tema 7." },
            { t: "Encuesta", n: true, d: "Describir fielmente características, opiniones, creencias o actitudes de una población a partir de una muestra representativa. Tema 8." },
            { t: "Observacional", n: true, d: "Conducta espontánea en situación natural, con el máximo realismo y naturalidad. Tema 9." }
          ]},
          { t: "Aproximación multimétodo", c: [
            { t: "Multimétodo", d: "Combinar estudios con distintas estrategias (experimentales y no manipulativos) sobre un problema común aprovecha sus aportaciones y compensa sus limitaciones." },
            { t: "Método mixto", d: "Complementariedad de lo cuantitativo y lo cualitativo; diseños cuali-cuantitativos (Delgado, 2006; Montero, 2006; Mertens, 2005; Tashakkori y Teddlie, 2003)." }
          ]}
        ]
      },
      escalaDesde: 1300,
      linea: [
        { y: 1320, l: "1280-1349", g: "Filosofía", n: true, t: "Guillermo de Ockham", d: "Principio de parsimonia o navaja de Ockham: entre dos teorías con las mismas consecuencias, preferir la que postula menos entidades." },
        { y: 1500, l: "S. XV-XVI", g: "Ciencia", t: "Revolución científica", d: "Muchos filósofos de la ciencia sitúan aquí el inicio de la ciencia moderna: observación sistemática, control de influencias extrañas y experimentación." },
        { y: 1610, l: "S. XVI-XVII", g: "Ciencia", t: "Galileo y la Inquisición", d: "Ejemplo del poder de la observación para corregir la teoría: afirma que la Tierra gira alrededor del Sol." },
        { y: 1700, l: "S. XVII-XVIII", g: "Ciencia", n: true, t: "El método científico queda fijado", d: "Tras Leonardo, Copérnico, Kepler, Galileo, Newton y Gilbert, la observación sistemática, reiterada y controlada es la base del conocimiento científico." },
        { y: 1830, l: "1830", g: "Filosofía", t: "Comte acuña «positivismo»", d: "Ciencia basada en hechos observables y positivos (Sternberg, 1996). Raíz de la investigación cuantitativa." },
        { y: 1843, l: "1843", g: "Filosofía", n: true, t: "Mill: condiciones de causalidad", d: "La causa precede al efecto, el efecto está relacionado con la causa y se pueden descartar otras explicaciones." },
        { y: 1880, l: "Finales s. XIX", g: "Psicología", t: "Galton y Pearson: Psicología Correlacional", d: "Galton (1822-1911) funda la corriente psicométrica; Pearson (1857-1936) desarrolla la correlación y la regresión simple." },
        { y: 1900, l: "Principios s. XX", g: "Psicología", t: "Nace la psicología científica", d: "Bajo la corriente positivista: psicología como ciencia natural y metodología cuantitativa." },
        { y: 1957, l: "1957", g: "Psicología", t: "Festinger: disonancia cognitiva", d: "Ejemplo del manual de teoría sencilla, coherente, contrastable, fértil y de gran alcance." },
        { y: 1959, l: "1959", g: "Investigación", t: "Festinger y Carlsmith", d: "Experimento de las clavijas: quienes mintieron por 1 dólar valoraron mejor la tarea que quienes cobraron 20." },
        { y: 1962, l: "1962/1971", g: "Filosofía", n: true, t: "Kuhn: paradigma", d: "La estructura de las revoluciones científicas: ciencia normal y ciencia revolucionaria." },
        { y: 1963, l: "1963-1979", g: "Investigación", t: "Campbell, Stanley y Cook: cuasiexperimentos", d: "Campbell y Stanley (1963) y Cook y Campbell (1976, 1979) sistematizan los cuasiexperimentos." },
        { y: 1966, l: "1966", g: "Investigación", t: "Torrance: TTCT", d: "Batería de pensamiento creativo: ejemplo de definición operacional de un constructo." },
        { y: 1983, l: "1983", g: "Definición", t: "Moreno: métodos particulares", d: "«Expresiones concretas del procedimiento general que constituye el método científico»." },
        { y: 1985, l: "1985", g: "Definición", n: true, t: "Kerlinger: definición de teoría", d: "Conjunto de constructos, definiciones y proposiciones relacionadas que explica y predice los fenómenos." },
        { y: 1990, l: "1990", g: "Definición", n: true, t: "Arnau: definición de diseño", d: "«Un plan estructurado de acción que, en función de unos objetivos básicos, está orientado a la obtención de información o datos relevantes a los problemas planteados»." },
        { y: 1994, l: "1994", g: "Investigación", t: "Maykut y Morehouse", d: "Origen del Cuadro 1.1: postulados del positivismo frente a los constructivistas y fenomenológicos." },
        { y: 2002, l: "2002", g: "Ciencia", t: "Shadish et al.", d: "Tres claves de la ciencia moderna; también sistematizan los cuasiexperimentos." },
        { y: 2010, l: "2010", g: "Ciencia", t: "Stanovich: la ciencia como desarrollo social", d: "Colaboración a gran escala en el espacio y en el tiempo; importancia de la replicación." },
        { y: 2015, l: "2015", g: "Investigación", t: "León y Montero: método mixto", d: "Defienden la compatibilidad de lo cuantitativo y lo cualitativo." },
        { y: 2020, l: "2020", g: "Investigación", t: "Manual de la asignatura (2.ª ed.)", d: "Quintanilla, García Gallego, Rodríguez Fernández, Fontes de Gracia y Sarriá; adaptado a la 7.ª edición de las normas APA." }
      ]
    }
  ]
});
