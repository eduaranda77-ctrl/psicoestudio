// Fundamentos de Investigación: contenido de los temas 1 a 5 (mapa mental y línea de tiempo).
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
    {
      n: 1,
      titulo: "El método científico y las estrategias de investigación",
      resumen: "Qué caracteriza al método científico, qué es una teoría (funciones y cualidades), modelos, perspectivas, constructos y variables, métodos, diseños y técnicas, investigación cuantitativa frente a cualitativa, estrategias manipulativas y no manipulativas, y la aproximación multimétodo.",
      mapa: {
        t: "El método científico y las estrategias de investigación",
        d: "Tema 1 del manual. En cada examen caen 1 o 2 preguntas teóricas, y además las preguntas del «diseño» piden casi siempre decir si un estudio es experimental, cuasiexperimental o ex post facto.",
        c: [
          {
            t: "El método científico",
            n: true,
            c: [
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
            ]
          },
          {
            t: "La teoría científica",
            n: true,
            c: [
              { t: "Qué es", d: "Una elaboración conceptual, un entramado lógico de ideas que pretende explicar cómo y por qué ocurre un fenómeno. Fenómeno: manifestación de una actividad de la naturaleza que se percibe por los sentidos." },
              { t: "Kerlinger (1985)", n: true, d: "«Un conjunto de constructos (conceptos), definiciones y proposiciones relacionadas entre sí, que presenta un punto de vista sistemático de fenómenos mediante la especificación de relaciones entre variables, con el objeto de explicar y predecir los fenómenos»." },
              { t: "Funciones", n: true, d: "1) Sistematizar el conocimiento. 2) Explicar cómo y por qué ocurre un fenómeno (la fundamental). 3) Predecir si se producirá y de qué manera. 4) Orientar la investigación (ligada al método hipotético-deductivo). Hernández et al. (2007)." },
              {
                t: "Cualidades",
                n: true,
                c: [
                  { t: "Ser susceptible de prueba y modificación", d: "De ella se derivan hipótesis contrastables empíricamente." },
                  { t: "Coherencia lógica", n: true, d: "Elementos y relaciones formulados de forma clara y precisa, afirmaciones interrelacionadas y sin contradicciones." },
                  { t: "Capacidad de descripción, explicación y predicción", d: "Cuanto más completa y más evidencia empírica, mayor capacidad predictiva." },
                  { t: "Alcance", d: "Mayor amplitud o alcance explicativo cuantos más fenómenos y más diversos explique." },
                  { t: "Simplicidad (parsimonia)", n: true, d: "Usa el menor número de proposiciones y componentes necesarios. NO es un requisito, sino una cualidad deseable. Navaja de Ockham (Guillermo de Ockham, 1280-1349)." },
                  { t: "Fertilidad", d: "Capacidad de generar nuevas preguntas, observaciones y descubrimientos." }
                ]
              },
              { t: "Ejemplo: disonancia cognitiva", d: "Festinger (1957). Cogniciones incoherentes producen un estado incómodo (disonancia) que la persona intenta reducir; es un factor motivacional. Experimento de Festinger y Carlsmith (1959): quien mintió por 1 dólar valoró mejor la tarea aburrida que quien cobró 20. Teoría sencilla, coherente, contrastable, fértil y de gran alcance." }
            ]
          },
          {
            t: "Modelos, perspectivas, constructos y variables",
            n: true,
            c: [
              { t: "Modelo", d: "Alcance explicativo menor que una teoría: fenómenos específicos y ámbito acotado. Se expresa en ecuaciones o estructuras funcionales y a veces usa analogías (modelo modularista de las funciones superiores). En la Psicología actual abundan los modelos más que las grandes teorías." },
              { t: "Perspectiva", n: true, d: "Aproximación general más amplia que una teoría. Ej.: perspectiva innatista frente a perspectiva bio-psico-social del desarrollo (Gutiérrez et al., 2017). Orden de generalidad: perspectiva > teoría > modelo." },
              { t: "Constructo", n: true, d: "Concepto abstracto, no directamente observable (inteligencia, creatividad, ansiedad), que se infiere de ciertos datos. Se define por otros constructos o con una definición operacional (TTCT de Torrance, 1966)." },
              { t: "Variable", n: true, d: "Característica que podemos observar o medir en objetos o fenómenos y que puede presentar al menos dos valores. Operativizar un constructo lo convierte en variables." }
            ]
          },
          {
            t: "Métodos, diseños y técnicas",
            n: true,
            c: [
              { t: "Métodos", n: true, d: "«Expresiones concretas del procedimiento general que constituye el método científico» (Moreno, 1983). Se refieren a todo el proceso de investigación, con una estrategia general que condiciona cada etapa." },
              { t: "Técnicas", n: true, d: "Procedimientos específicos para etapas particulares (documentación, muestreo, control, recogida y análisis de datos). Relación parte-todo con los métodos; una técnica sirve para métodos distintos." },
              { t: "Diseño", n: true, d: "Punto intermedio entre métodos y técnicas: elección y especificación del procedimiento de obtención de datos. «Un plan estructurado de acción que, en función de unos objetivos básicos, está orientado a la obtención de información o datos relevantes a los problemas planteados» (Arnau, 1990, p. 27)." },
              { t: "Polisemia del diseño", d: "Como verbo: decisiones de planificación antes de recoger los datos. Función denominativa: etiquetas convencionales que nombran el procedimiento (diseño experimental de dos grupos aleatorios)." },
              { t: "Método ≠ metodología", d: "Metodología (del griego) = tratado o estudio del método." }
            ]
          },
          {
            t: "Cuantitativa frente a cualitativa",
            n: true,
            c: [
              { t: "Origen", d: "La psicología científica nace bajo el positivismo de principios del siglo XX. Positivismo: Comte, hacia 1830 (Sternberg, 1996); post-positivismo: la verdad es solo probablemente cierta." },
              { t: "Controversia", d: "Explicación frente a comprensión; lo nomotético (general) frente a lo ideográfico (particular). Hoy se defiende su combinación: método mixto (León y Montero, 2015; López et al., 2010)." },
              { t: "Cuantitativa", n: true, d: "Contrastar hipótesis con datos; método hipotético-deductivo; raíces en el positivismo (solo lo observable y medible); realidad única; investigador imparcial y objetivo; estadística; su estrategia idónea es el experimento, con diseño muy estructurado." },
              { t: "Cualitativa", n: true, d: "Raíces en el constructivismo y la fenomenología; realidad múltiple, verdad histórica y social; procede de modo inductivo; el investigador es la herramienta; diseño poco estructurado y emergente; investigación interpretativa; enfoque ideográfico." },
              { t: "Postulados y paradigmas", n: true, d: "La diferencia entre ambas parte de postulados distintos. Postulados: verdades auto-evidentes en periodos de ciencia normal; fundamentan paradigmas y métodos. Kuhn (1962/1971) acuñó «paradigma»: ciencia normal y ciencia revolucionaria. Cuadro 1.1 (Maykut y Morehouse, 1994)." }
            ]
          },
          {
            t: "Estrategias manipulativas",
            n: true,
            c: [
              { t: "Experimentación", n: true, d: "La estrategia más potente de la investigación cuantitativa; estudia relaciones causales." },
              { t: "Condiciones de causalidad (Mill)", n: true, d: "John Stuart Mill (1843/1912): a) la causa precede al efecto; b) el efecto está relacionado con la causa; c) se pueden desechar otras explicaciones distintas de la causa." },
              { t: "Qué se hace en un experimento", n: true, d: "Manipular la VI (la causa), observar cómo covaría la VD (el efecto) y controlar las variables extrañas (explicaciones alternativas)." },
              { t: "Ejemplo del alcohol", d: "VI: alcoholemia (0; 0,25; 0,50 mg/l); VD: tiempo de reacción al frenar en un simulador. Intergrupos (un grupo por condición) o intragrupo (todos pasan por todas). Asignación aleatoria → equivalencia inicial. Velocidad fija a 100 km/h = técnica de constancia." },
              { t: "Asignación aleatoria", n: true, d: "Su objetivo es la equivalencia inicial de los grupos (previa a la intervención), no la representatividad de la muestra." },
              { t: "Cuasiexperimentos", n: true, d: "Problemas reales no trasladables al laboratorio. Manipulan la VI y tienen grupos de control, pero sin asignación aleatoria: no se garantiza la equivalencia inicial. Grado de control intermedio. Campbell y Stanley (1963), Cook y Campbell (1976, 1979), Shadish et al. (2002)." }
            ]
          },
          {
            t: "Estrategias no manipulativas",
            n: true,
            c: [
              { t: "Variables de selección de valores", n: true, d: "Cuando no se puede manipular por razones éticas, por ser organísmicas (edad, sexo) o de historia vital (tamaño de la familia, experiencia laboral, lugar de nacimiento): se seleccionan participantes que ya tienen el valor." },
              { t: "Predictora y criterio", n: true, d: "En estos estudios la VI se llama variable predictora y la VD variable criterio o pronóstico. Ejemplo: hijo con discapacidad sensorial (predictora) y estrés parental (criterio)." },
              { t: "Limitación principal", n: true, d: "No se asegura la equivalencia de los grupos ni la relación antecedente-consecuente: solo se concluye que las variables están relacionadas (covariación), no causalidad." },
              { t: "Método correlacional", d: "Nombre histórico. Galton (1822-1911), fundador de la corriente psicométrica; Pearson (1857-1936), correlación y regresión simple; Psicología Correlacional (Cronbach, 1979). Elementos críticos: naturaleza de las variables y recogida de datos sin manipulación." },
              { t: "Ex post facto", n: true, d: "Objetivos analíticos o relacionales: relaciones funcionales entre variables tal como se dan (Kerlinger, 1985; León y Montero, 2015). Tema 7." },
              { t: "Encuesta", n: true, d: "Describir fielmente características, opiniones, creencias o actitudes de una población a partir de una muestra representativa. Tema 8." },
              { t: "Observacional", n: true, d: "Conducta espontánea en situación natural, con el máximo realismo y naturalidad. Tema 9." }
            ]
          },
          {
            t: "Aproximación multimétodo",
            c: [
              { t: "Multimétodo", d: "Combinar estudios con distintas estrategias (experimentales y no manipulativos) sobre un problema común aprovecha sus aportaciones y compensa sus limitaciones." },
              { t: "Método mixto", d: "Complementariedad de lo cuantitativo y lo cualitativo; diseños cuali-cuantitativos (Delgado, 2006; Montero, 2006; Mertens, 2005; Tashakkori y Teddlie, 2003)." }
            ]
          }
        ]
      },
      escalaDesde: 1300,
      linea: [
        { y: 1320, l: "Siglo XIV", g: "Filosofía", n: true, t: "Guillermo de Ockham", d: "Principio de parsimonia o navaja de Ockham: entre dos teorías con las mismas consecuencias, preferir la que postula menos entidades." },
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
    },
    {
      n: 2,
      titulo: "Fases de la investigación y ética",
      resumen: "Las siete fases del método hipotético-deductivo: problema, objetivos e hipótesis (nula y alternativa), variables (escalas, tipos, papel en la investigación, mediadoras y moderadoras), método (diseño, muestreo, instrumentos), análisis de datos, interpretación y comunicación; y la ética con personas, con animales y en la publicación.",
      mapa: {
        t: "Fases de la investigación y ética",
        d: "Tema 2 del manual. Caen unas 2 preguntas por examen: tipos de muestreo (sobre todo estratificado y cuotas), papel de las variables (extraña, moderadora, mediadora), hipótesis nula y consentimiento informado.",
        c: [
          {
            t: "Las siete fases",
            n: true,
            c: [
              { t: "Secuencia", n: true, d: "1) Constatar un problema; 2) plantear la hipótesis; 3) definir operativamente las variables; 4) elegir la estrategia metodológica; 5) analizar los datos; 6) interpretar y concluir; 7) difundir con el informe. Fases interrelacionadas: cada decisión condiciona las siguientes." },
              { t: "Riesgo/beneficio", d: "Las normas éticas se basan en el equilibrio entre los pros y los contras de la investigación." }
            ]
          },
          {
            t: "Fase 1: el problema",
            n: true,
            c: [
              { t: "Origen", n: true, d: "Cualquier pregunta sobre un tema; primera fase de toda investigación. Fuentes: investigaciones previas y experiencia. Paso previo y primordial: la revisión bibliográfica." },
              { t: "Tipos de preguntas", d: "De existencia, de descripción y clasificación, de composición, de relación, descriptivo-comparativas y de causalidad." },
              { t: "Covariación y causalidad", n: true, d: "Covariación: solo se constata cómo se relacionan (positiva o negativa) → metodología no manipulativa. Causalidad: una variable causa los cambios de otra → metodología manipulativa. Covariación = solo relación." },
              { t: "Criterios para elegir", d: "Relevante para la disciplina, viable (acceso a la muestra, medios) y prolífico (genera nuevos interrogantes)." }
            ]
          },
          {
            t: "Fase 2: objetivos e hipótesis",
            n: true,
            c: [
              { t: "Objetivo descriptivo o exploratorio", d: "Conocer cómo es y cómo se manifiesta el fenómeno; estadística descriptiva. Suele no tener hipótesis." },
              { t: "Objetivo explicativo o confirmatorio", d: "Qué variables contribuyen al fenómeno; relaciones causales o de covariación; siempre hay hipótesis; estadística inferencial." },
              { t: "Hipótesis", n: true, d: "Predicción de los resultados, respuesta posible a la pregunta, que expresa la relación esperada entre variables. Determina el procedimiento, el instrumento y el análisis. Puede ser causal o no. Pueden faltar en los estudios exploratorios." },
              { t: "Hipótesis nula (H₀)", n: true, d: "No existe relación entre las variables o, si existe, se debe solo al azar. Se asume verdadera hasta que los datos digan lo contrario." },
              { t: "Hipótesis alternativa (H₁)", n: true, d: "Se identifica con la hipótesis de investigación: existe relación significativa. H₀ y H₁ son mutuamente excluyentes." }
            ]
          },
          {
            t: "Fase 3: las variables",
            n: true,
            c: [
              { t: "Variable y operativizar", n: true, d: "Característica medible susceptible de cambiar, con al menos dos valores (lo opuesto a constante). Operativizar = definir cómo se medirá; clave con constructos." },
              { t: "Escalas de Stevens (1946)", n: true, d: "Nominal (igualdad-desigualdad), ordinal (orden sin distancias), de intervalo (unidad constante, cero arbitrario) y de razón (cero absoluto)." },
              { t: "Tipos por nivel de medida", n: true, d: "Cualitativas (nominales: dicotómicas o politómicas), cuasicuantitativas (ordinales) y cuantitativas (intervalo y razón: discretas o continuas)." },
              { t: "Variable dependiente", n: true, d: "La que se mide para ver si cambia por la VI. En estrategias manipulativas: consecuente, efecto o resultado; en no manipulativas: criterio o pronóstico." },
              { t: "Variable independiente", n: true, d: "Causa de los cambios. Activa o manipulada (antecedente, causa o factor) o asignada / de selección de valores / predictora (organísmicas, nivel educativo, nacionalidad)." },
              { t: "Variable extraña", n: true, d: "No es objeto de estudio pero puede afectar a la VD; hay que controlarla. Más extrañas sin controlar = resultados menos concluyentes. Cualquier variable puede tener cualquier papel." },
              { t: "Efecto espurio o de confusión", n: true, d: "Una tercera variable produce la relación VI-VD: si al controlarla desaparece, espurio total; si se debilita, parcial. Ej.: soledad - salud mental - edad de fallecimiento." },
              { t: "Variable mediadora", n: true, d: "Explica el mecanismo: el efecto de la VI sobre la VD es indirecto, a través de ella. Ej.: conflicto familiar → autoestima → consumo de drogas." },
              { t: "Variable moderadora", n: true, d: "Según su valor altera la magnitud o el signo de la relación VI-VD (efecto de interacción). Ej.: el CI modula el efecto de las horas de estudio en la nota." }
            ]
          },
          {
            t: "Fase 4: método",
            n: true,
            c: [
              { t: "Diseño", d: "Estructura formal o plan: depende del número de variables, de sus niveles y de los grupos." },
              { t: "Población, muestra y unidad muestral", n: true, d: "Población: todos los elementos que comparten una característica. Muestra: subconjunto que la representa. Unidad muestral: cada elemento seleccionado (persona, familia, colegio, ciudad). Primero se decide la población y luego se selecciona la muestra." },
              { t: "Condiciones de la muestra", d: "Representativa (si no, sesgada), tamaño suficiente (más aún si hay abandonos) y aleatoria." },
              { t: "Muestreo probabilístico", n: true, d: "Todos los elementos tienen una probabilidad conocida de ser seleccionados. Aleatorio simple, estratificado y por conglomerados (monoetápicos) y polietápico." },
              { t: "Estratificado", n: true, d: "Estratos homogéneos, exhaustivos y mutuamente excluyentes; m.a.s. en cada uno. Afijación simple (mismo número por estrato), proporcional (según el peso del estrato) u óptima (peso y además heterogeneidad del estrato)." },
              { t: "Conglomerados", d: "La unidad muestral son grupos ya formados (clases, equipos)." },
              { t: "Muestreo no probabilístico", n: true, d: "Se desconoce la probabilidad de cada elemento; no se puede generalizar. Por cuotas (como el estratificado pero sin aleatoriedad), intencional u opinático (juicio experto), incidental o de conveniencia (los disponibles, voluntarios) y bola de nieve (poblaciones difíciles)." },
              { t: "Instrumentos y procedimiento", d: "Instrumentos válidos y fiables, estandarizados o ad hoc (Hernández et al., 2007). Procedimiento: condiciones, momento y lugar." }
            ]
          },
          {
            t: "Fases 5-7: análisis, interpretación y comunicación",
            c: [
              { t: "Propósitos del análisis", d: "Resumir (descriptiva) y generalizar o predecir (inferencial, para el contraste de hipótesis)." },
              { t: "Elección de la prueba", n: true, d: "Depende del nivel de medida de las variables, del diseño y de las características de los datos (paramétrica o no paramétrica)." },
              { t: "Contraste de hipótesis", n: true, d: "Se obtiene el estadístico y su p. Nivel de significación α = 0,05 o 0,01 (confianza 95 % o 99 %). Si p > α se mantiene H₀; si p ≤ α se rechaza H₀ (hay relación)." },
              { t: "Tamaño del efecto", d: "Magnitud o fuerza de la relación; complementa la significación estadística." },
              { t: "Interpretación y conclusiones", d: "Discusión con las hipótesis y la teoría; conclusiones sujetas a cambio. La comunicación se hace con el informe, paralelo al método hipotético-deductivo." }
            ]
          },
          {
            t: "Ética",
            n: true,
            c: [
              { t: "Códigos", n: true, d: "Normas éticas y deontológicas no son leyes (Wadeley y Blasco, 1995). Código de Núremberg (1947), Declaración de Helsinki (1964). BPS y APA." },
              { t: "Cinco principios generales APA (2017)", n: true, d: "A) Beneficencia y no maleficencia; B) fidelidad y responsabilidad; C) integridad; D) justicia; E) respeto por los derechos y la dignidad. Los estándares (sección 8) sí permiten sancionar." },
              { t: "Aprobación institucional", d: "Antes de investigar, visto bueno del comité de ética (p. ej., de la UNED)." },
              { t: "Consentimiento informado", n: true, d: "Aceptación expresa e individual. Su contenido depende de si es una investigación general o de un nuevo tratamiento. Menores e incapacitados: sus representantes legales." },
              { t: "Privacidad, anonimato y confidencialidad", n: true, d: "Si no se puede garantizar el anonimato, se garantiza la confidencialidad." },
              { t: "Grabaciones", n: true, d: "Observación natural en lugares públicos sin riesgo de daño: no hace falta consentimiento. Si se manipula el ambiente (Doob y Gross, 1968, el coche en el semáforo), consentimiento después." },
              { t: "Engaño", n: true, d: "Solo si está justificado y no hay alternativa; nunca si se espera dolor o angustia grave (Milgram, 1963). Explicarlo lo antes posible y dejar retirar los datos." },
              { t: "Entrevista de salida (debriefing)", n: true, d: "Eliminar los efectos negativos, informar lo antes posible y minimizar los daños." },
              { t: "Animales", d: "Supervisión por psicólogos formados; minimizar el dolor; procedimientos dolorosos solo sin alternativa; cirugía con anestesia; muerte rápida y sin dolor." },
              { t: "Publicación", n: true, d: "No fabricar datos; corregir errores publicados; compartir datos para verificación; evitar el plagio (citar autor y fecha, entrecomillar) y el autoplagio; fomentar la replicación contra el sesgo de publicación. Prácticas cuestionables: aumentar la muestra o eliminar participantes hasta lograr significación." }
            ]
          }
        ]
      },
      escalaDesde: 1940,
      linea: [
        { y: 1946, l: "1946", g: "Ciencia", n: true, t: "Stevens: escalas de medida", d: "Nominal, ordinal, de intervalo y de razón; cada una soporta un tipo de transformación." },
        { y: 1947, l: "1947", g: "Definición", n: true, t: "Código de Núremberg", d: "Primer documento de protección de los participantes, tras los juicios del final de la II Guerra Mundial. Base de los códigos posteriores." },
        { y: 1963, l: "1963", g: "Investigación", n: true, t: "Milgram: obediencia a la autoridad", d: "Falsas descargas eléctricas: hoy no obtendría la aprobación ética por la angustia que causa." },
        { y: 1964, l: "1964", g: "Definición", t: "Declaración de Helsinki", d: "Basada en el Código de Núremberg; su última versión es de 2013." },
        { y: 1968, l: "1968", g: "Investigación", t: "Doob y Gross: el coche en el semáforo", d: "Observación con manipulación del ambiente: el consentimiento se pide después." },
        { y: 1992, l: "1992", g: "Investigación", t: "BPS: «participante» en vez de «sujeto»", d: "Sus principios éticos introducen el término participante e «investigar con» y no «investigar en» las personas." },
        { y: 1995, l: "1995", g: "Definición", t: "Wadeley y Blasco", d: "Las normas éticas y deontológicas no son leyes y pueden contradecirlas." },
        { y: 2000, l: "2000", g: "Investigación", t: "Meltzoff: tipos de preguntas", d: "«Distintos tipos de preguntas requieren aproximaciones distintas para buscar respuestas». También: dos aspectos de los estándares éticos (trato a los seres vivos y honestidad científica)." },
        { y: 2004, l: "2004", g: "Ciencia", t: "Linda Buck se retracta", d: "La Nobel de Medicina de 2004 se retractó de un estudio publicado en Nature en 2001: ante un error publicado, lo correcto es rectificar." },
        { y: 2007, l: "2007", g: "Investigación", t: "Hernández et al.", d: "Instrumentos válidos y fiables; el análisis depende del propósito y de las hipótesis." },
        { y: 2010, l: "2010", g: "Filosofía", t: "Chalmers", d: "La hipótesis no surge de la nada: presupone un conocimiento apropiado del entramado conceptual del área." },
        { y: 2015, l: "2015", g: "Investigación", t: "Código Deontológico del COP", d: "Código Deontológico del Psicólogo del Consejo General de Colegios Oficiales de Psicólogos (2015)." },
        { y: 2017, l: "2017", g: "Definición", n: true, t: "APA: principios éticos y código de conducta", d: "Cinco principios generales y estándares exigibles (sección 8: investigación y publicación)." },
        { y: 2018, l: "2018", g: "Investigación", t: "Valero", d: "La presión por publicar lleva a falsificar o exagerar; nunca justifica inventar datos." },
        { y: 2018, l: "2018", g: "Investigación", t: "Ley Orgánica 3/2018 de protección de datos", d: "El investigador custodia los datos de los participantes según esta ley (confidencialidad)." }
      ]
    },
    {
      n: 3,
      titulo: "La validez de las conclusiones",
      resumen: "Los cuatro componentes de la validez (Cook y Campbell, 1979; Shadish, Cook y Campbell, 2002): de constructo, interna, de conclusión estadística y externa, con sus amenazas y cómo controlarlas, y la relación entre validez y método.",
      mapa: {
        t: "La validez de las conclusiones",
        d: "Tema 3 del manual. Caen 1 o 2 preguntas por examen y además en el «diseño» suelen preguntar qué amenaza tiene el estudio. Lo más preguntado: regresión a la media, selección diferencial, historia, maduración, mortalidad, efecto techo/suelo y qué validez responde a cada pregunta.",
        c: [
          {
            t: "Qué es la validez",
            n: true,
            c: [
              { t: "Definición", d: "Grado de certeza de una afirmación: juicio sobre la seguridad con la que una inferencia se considera cierta por estar basada en evidencias. Es cuestión de grados, no de todo o nada." },
              { t: "Amenazas", d: "Errores de procedimiento o limitaciones de la estrategia que pueden llevar a conclusiones equivocadas. Su análisis sirve para anticiparlas y para leer críticamente." },
              { t: "Cuatro componentes", n: true, d: "Cook y Campbell (1979) y Shadish, Cook y Campbell (2002). ¿Covarían? → conclusión estadística. ¿Es causal? → interna. ¿Qué dice de los constructos? → de constructo. ¿Se generaliza? → externa. Están relacionados entre sí." }
            ]
          },
          {
            t: "Validez de constructo",
            n: true,
            c: [
              { t: "Definición", n: true, d: "Posibilidad de extraer conclusiones sobre los constructos teóricos a partir de las situaciones concretas elegidas. Grado de correspondencia entre las variables observadas (manipuladas y medidas) y el constructo. Pilares: comprender bien el constructo y evaluarlo adecuadamente." },
              { t: "Ejemplo TTCT", d: "Torrance (1966) operativiza la creatividad en capacidades concretas; los resultados valen en la medida en que el constructo esté bien operativizado." },
              { t: "Amenazas", n: true, d: "1) Inadecuada comprensión y definición del constructo; 2) inadecuación de su evaluación (un fallo al operativizar la VD); 3) reactividad de los participantes." },
              { t: "Reactividad", n: true, d: "Saberse observado cambia la conducta: adivinar la hipótesis, características de la demanda, deseabilidad social y expectativas del experimentador. Afecta también a la validez interna." },
              { t: "Control de la reactividad", n: true, d: "Planificar la información y el contacto, reducir interacciones, evitar evaluaciones pre innecesarias, grupo de control con placebo, ciego (el participante no conoce objetivos ni condición) y doble ciego (tampoco el experimentador)." }
            ]
          },
          {
            t: "Validez interna",
            n: true,
            c: [
              { t: "Definición", n: true, d: "Grado de seguridad para concluir que la relación detectada es causal. Solo tiene sentido en experimentos y cuasiexperimentos. Más control = más validez interna; la experimental es la que más tiene." },
              { t: "Ambigüedad antecedente-consecuente", n: true, d: "No se sabe qué variable va primero. Típica de los estudios ex post facto (autoestima y rendimiento)." },
              { t: "Selección diferencial", n: true, d: "Diferencias previas entre los grupos que se confunden con el tratamiento. Principal amenaza cuando los grupos no se forman al azar (cuasiexperimentos con grupo de control no equivalente). Ej.: fútbol (niños) frente a otras actividades (niñas)." },
              { t: "Pérdida de participantes (mortalidad)", n: true, d: "Si afecta de forma selectiva a unos grupos, rompe la equivalencia inicial. Muy relacionada con la selección diferencial." },
              { t: "Regresión a la media", n: true, d: "Si se selecciona por puntuaciones extremas, en la siguiente medida tienden a acercarse a la media y se confunde con el tratamiento. Control: varias medidas y usar su media. Ej.: el examen del viernes a última hora." },
              { t: "Instrumentación", n: true, d: "Fallos de aplicación o medida que afectan de forma distinta a las condiciones (los dos modelos de examen). Si son aleatorios, son errores de medida (conclusión estadística)." },
              { t: "Historia", n: true, d: "Acontecimientos externos simultáneos al tratamiento. Historia local (selección × historia): afectan de forma distinta a los grupos; riesgo típico de los cuasiexperimentos." },
              { t: "Maduración", n: true, d: "Cambios psicobiológicos naturales con el paso del tiempo (también fatiga). Probable en estudios largos y con niños. Control: grupo de control." },
              { t: "Repetición de pruebas", n: true, d: "Medir varias veces sensibiliza o familiariza (medida pre; diseños intragrupo → controlar el orden)." },
              { t: "Efectos combinados", d: "Las amenazas pueden sumarse o interactuar." }
            ]
          },
          {
            t: "Validez de conclusión estadística",
            n: true,
            c: [
              { t: "Definición", n: true, d: "Seguridad de las inferencias estadísticas sobre si las variables covarían y con qué fuerza. Depende de la calidad de las medidas y de la adecuación y potencia de las pruebas." },
              { t: "Errores", n: true, d: "Error tipo I: concluir que covarían cuando no lo hacen. Error tipo II: concluir que no covarían cuando sí. También sobre- o infraestimar la fuerza." },
              { t: "Errores de medida", d: "Instrumentos de mala calidad o mal aplicados: «ruido» aleatorio que dificulta encontrar resultados significativos." },
              { t: "Restricción del rango", n: true, d: "Efecto suelo (todos puntúan muy bajo) y efecto techo (todos muy alto): bajan la potencia. Se detectan con estudios piloto." },
              { t: "Pruebas inadecuadas", n: true, d: "La prueba debe ajustarse al nivel de medida, a los supuestos y a si las medidas son independientes (intergrupos) o relacionadas (intragrupo)." },
              { t: "Baja potencia", n: true, d: "Capacidad de detectar la covariación. Depende del tamaño de la muestra, la variabilidad, la prueba, el tamaño del efecto y el nivel de significación (Cohen, 1988; Lipsey, 1990). Baja potencia → más error tipo II." }
            ]
          },
          {
            t: "Validez externa",
            n: true,
            c: [
              { t: "Definición", n: true, d: "¿En qué medida se puede generalizar la relación a otras personas, situaciones o medidas? Poblacional (otras personas), ecológica (otros contextos) e histórica (otros momentos)." },
              { t: "Muestreo", n: true, d: "La selección aleatoria (probabilística) es la mejor para generalizar; frecuente en encuestas y rara en experimentos. En estudios manipulativos es habitual el muestreo de juicio experto; el incidental limita más." },
              { t: "Interacción tratamiento × composición de la muestra", n: true, d: "Selección × tratamiento: el resultado depende de las características particulares de la muestra (un colegio muy inclusivo, voluntarios muy motivados). Amenaza a la validez externa poblacional." },
              { t: "Interacción tratamiento × situación", n: true, d: "La artificialidad del estudio limita la validez externa ecológica; más probable en experimentos." }
            ]
          },
          {
            t: "Validez y método",
            n: true,
            c: [
              { t: "Experimental", n: true, d: "Máxima validez interna, pero la artificialidad puede limitar la validez externa ecológica." },
              { t: "Cuasiexperimental", d: "Menos validez interna (sin asignación aleatoria), más validez externa ecológica (entorno natural)." },
              { t: "Encuesta", d: "Lejos de la causalidad, pero muy alta validez externa poblacional por la representatividad." },
              { t: "Shadish et al. (2002)", n: true, d: "«La validez es una cualidad de las inferencias. No es una cualidad de los diseños o los métodos… Ningún método garantiza por sí mismo la validez de una inferencia». Validez interna y externa hay que equilibrarlas al diseñar." }
            ]
          }
        ]
      },
      escalaDesde: 1960,
      linea: [
        { y: 1966, l: "1966", g: "Investigación", t: "Torrance: TTCT", d: "Ejemplo de operativización de un constructo (creatividad) y de validez de constructo." },
        { y: 1979, l: "1979", g: "Ciencia", n: true, t: "Cook y Campbell: componentes de la validez", d: "Sistematización original de la validez y sus amenazas; formulan la validez interna ligada a la causalidad." },
        { y: 1988, l: "1988-1990", g: "Ciencia", t: "Cohen y Lipsey: potencia estadística", d: "Factores de los que depende la potencia de una prueba." },
        { y: 1997, l: "1997", g: "Psicología", t: "Rodríguez: indicadores de creatividad", d: "Fluidez y flexibilidad de pensamiento, elaboración y originalidad: ejemplo de cómo una teoría propone indicadores de un constructo." },
        { y: 2002, l: "2002", g: "Ciencia", n: true, t: "Shadish, Cook y Campbell", d: "Revisión de la validez: es una cualidad de las inferencias, no de los métodos." },
        { y: 2017, l: "2017", g: "Investigación", t: "Vonasch et al.: «La muerte antes que el deshonor»", d: "Ejemplo de apertura del capítulo: encuestas y dos experimentos sobre los sacrificios para proteger la reputación moral; muestra por qué hay que analizar la validez." }
      ]
    },
    {
      n: 4,
      titulo: "Método y diseños experimentales",
      resumen: "Objetivo y características del método experimental, varianza total (sistemática primaria, secundaria y error) y el principio MAX-MIN-CON, técnicas de control, clasificación de los diseños, diseños unifactoriales intergrupos (grupos aleatorios, multigrupo, bloques, equiparados) e intragrupo (contrabalanceo), y diseños factoriales (efectos principales e interacción).",
      mapa: {
        t: "Método y diseños experimentales",
        d: "Tema 4 del manual: el que más pesa (casi 3 preguntas teóricas por examen) y la base de las preguntas del «diseño»: qué tipo de diseño es, qué técnica de control se usa, cuántas VI hay y si es univariado o factorial.",
        c: [
          {
            t: "Método experimental",
            n: true,
            c: [
              { t: "Objetivo", n: true, d: "Relaciones causales VI → VD manipulando la VI y controlando las extrañas (Ato, 1991). Es el de mayor control, el método científico por excelencia." },
              { t: "Condiciones de causalidad (Kenny, 1979)", n: true, d: "1) Contingencia temporal (la VI precede a la VD); 2) covariación; 3) no espuriedad (la covariación no se debe a otras variables)." },
              { t: "Experimento (Arnau, 1978)", d: "«Un modelo de una situación real que el investigador reproduce artificialmente a fin de estudiar el comportamiento de las variables y su interfuncionalidad». De laboratorio o de campo." },
              { t: "Replicación y piloto", n: true, d: "Se puede replicar (exacta o variando condiciones). Experimento piloto: ensayo previo para ver variables extrañas, estímulos, tiempo y aparatos." },
              { t: "Requisitos", n: true, d: "Campbell y Stanley (1966), Kerlinger (1984): manipular al menos una VI, controlar extrañas, asignación aleatoria y al menos dos condiciones. Se resumen en control experimental y dos condiciones como mínimo." },
              { t: "Ejemplo oxitocina", d: "57 estudiantes asignados al azar: oxitocina frente a sustancia inocua; quienes la esnifaron donaron más." }
            ]
          },
          {
            t: "Varianza y MAX-MIN-CON",
            n: true,
            c: [
              { t: "Varianza total", n: true, d: "Variabilidad de la VD, debida a la VI, a variables extrañas y a factores aleatorios. Se divide en sistemática y error." },
              { t: "Sistemática primaria", n: true, d: "Debida a la manipulación de la VI; la que busca el investigador (diferencias entre las medias de los grupos)." },
              { t: "Sistemática secundaria", n: true, d: "Debida a variables extrañas conocidas y predecibles (de sujeto, ambiente y procedimiento). Si no se controla, daña la validez interna." },
              { t: "Varianza error", n: true, d: "Parte no explicada, por factores aleatorios o desconocidos (errores de medida, distracciones, instrucciones poco claras). Daña la validez de conclusión estadística." },
              { t: "Principio MAX-MIN-CON (Kerlinger, 1984)", n: true, d: "MAXimizar la sistemática primaria, MINimizar la error y CONtrolar la sistemática secundaria." },
              { t: "Maximizar la primaria", n: true, d: "Elegir bien los valores de la VI: extremos si la relación es lineal; varios valores, incluidos los intermedios, si es curvilínea (Yerkes-Dodson) o desconocida." },
              { t: "Minimizar el error", n: true, d: "Instrumentos válidos, sensibles y fiables; aumentar el tamaño de los grupos; estrategia intragrupo; instrucciones claras y por escrito." }
            ]
          },
          {
            t: "Técnicas de control",
            n: true,
            c: [
              { t: "Eliminación", n: true, d: "Valor cero de la extraña (insonorizar). Útil para variables ambientales." },
              { t: "Constancia", n: true, d: "Un valor distinto de cero igual para todos (21 °C; solo niños varones)." },
              { t: "Ciego y doble ciego", n: true, d: "Contra la reactividad. Ciego: el participante no conoce objetivos ni condición. Doble ciego: tampoco el experimentador que aplica el tratamiento. Favorecen la validez de constructo e interna. Sirven en inter- e intragrupo." },
              { t: "Sistematización de extrañas", n: true, d: "Convertir la extraña en otra VI → diseño factorial." },
              { t: "Técnicas estadísticas", d: "Separar estadísticamente el efecto de la extraña: análisis de covarianza (ANCOVA)." },
              { t: "Aleatorización (intergrupos)", n: true, d: "Controla la mayoría de extrañas conocidas y desconocidas. Dos momentos: asignar participantes a grupos y grupos a tratamientos. No confundir la selección aleatoria (validez externa) con la asignación aleatoria (equivalencia, validez interna)." },
              { t: "Bloques (intergrupos)", n: true, d: "Subgrupos homogéneos en una variable de bloqueo muy relacionada con la VD, y asignación aleatoria dentro de cada bloque." },
              { t: "Equiparación (intergrupos)", n: true, d: "Pares con la misma puntuación en la variable; los que no tienen pareja se eliminan." },
              { t: "Sujeto como control de sí mismo (intragrupo)", n: true, d: "Todos pasan por todas las condiciones: las variables de sujeto se controlan por constancia." },
              { t: "Contrabalanceo (intragrupo)", n: true, d: "Reparte por igual el efecto del orden (error progresivo) entre las condiciones." }
            ]
          },
          {
            t: "Clasificación de los diseños",
            n: true,
            c: [
              { t: "Univariado o multivariado", n: true, d: "Una VD o dos o más." },
              { t: "Unifactorial o factorial", n: true, d: "Una VI o dos o más (factores)." },
              { t: "Intergrupos, intragrupo o mixto", n: true, d: "Grupos distintos para cada condición, un grupo que pasa por todas o una combinación." }
            ]
          },
          {
            t: "Unifactoriales intergrupos",
            n: true,
            c: [
              { t: "Dos grupos aleatorios solo post", n: true, d: "El más básico: experimental y control (o dos valores ≠ 0), medida solo después. Ej.: colaborar en menos de 10 segundos. Análisis: t de Student para muestras independientes." },
              { t: "Dos grupos aleatorios pre-post", n: true, d: "Medida pretratamiento (una vez formados los grupos) para comprobar la equivalencia y ver el cambio. Riesgo: repetición de pruebas. Comparaciones: O_A1-O_B1 (equivalencia), pre-post de cada grupo (relacionadas) y O_A2-O_B2 (hipótesis)." },
              { t: "Multigrupo", n: true, d: "Tres o más condiciones: informa del tipo de relación funcional (lineal o curvilínea). ANOVA unifactorial; ANCOVA con la pre como covariada." },
              { t: "Bloques aleatorios", n: true, d: "Cuando el azar no basta (población heterogénea, muestra pequeña). Bloques con nº de participantes igual o múltiplo de las condiciones. Completos (todas las condiciones en cada bloque) o incompletos. Controla la sistemática secundaria y reduce el error. Los que no encajan en un bloque se eliminan." },
              { t: "Variable de bloqueo frente a medida pre", n: true, d: "La de bloqueo se mide antes de formar los grupos, para formarlos equivalentes; la pre, después, para comprobarlo." },
              { t: "Grupos equiparados", n: true, d: "Caso especial de bloques: participantes idénticos en la variable de equiparación (gemelos)." },
              { t: "Bloqueo frente a aleatorización", d: "Ventaja: grupos más homogéneos. Inconvenientes: coste, sensibilización por la medida previa y pérdida de participantes (menos validez externa)." }
            ]
          },
          {
            t: "Unifactoriales intragrupo",
            n: true,
            c: [
              { t: "Qué son", n: true, d: "Medidas repetidas: todos los niveles de la VI al mismo grupo, en secuencia; cada participante da al menos tantas medidas como condiciones." },
              { t: "Efectos de orden (error progresivo)", n: true, d: "Práctica (mejora) o fatiga (empeora). Control: contrabalanceo." },
              { t: "Efectos residuales", n: true, d: "Persistencia o arrastre de un tratamiento al siguiente. Control: espaciar los tratamientos." },
              { t: "Ventajas e inconveniente", n: true, d: "Muestras más pequeñas, control de diferencias individuales y menos varianza error. Inconveniente: efectos de la repetición. Análisis: t para medidas relacionadas o ANOVA de medidas repetidas." },
              { t: "Contrabalanceo intrasujeto", n: true, d: "Cada participante recibe un orden y su inverso (ABCCBA). Para pocos niveles; alarga el experimento." },
              { t: "Intragrupo completo", n: true, d: "Todas las secuencias posibles (n!): 3 tratamientos = 6; 4 = 24; 5 = 120. Un subgrupo por secuencia." },
              { t: "Cuadrado latino", n: true, d: "Incompleto: tantas secuencias como tratamientos, y cada tratamiento ocupa cada posición una sola vez (rotando ABCDE, BCDEA…)." },
              { t: "Aleatorio", n: true, d: "Incompleto: tantas secuencias al azar como participantes, una para cada uno." }
            ]
          },
          {
            t: "Diseños factoriales",
            n: true,
            c: [
              { t: "Qué son", n: true, d: "Dos o más VI (factores) con al menos dos niveles; al menos una manipulada. Notación A×B: 2×3 = 6 condiciones; 3×4×2 = 24." },
              { t: "Completos e incompletos", d: "Completos si usan todas las combinaciones de niveles de todos los factores; incompletos si no. Si todas las VI son de selección de valores (edad, sexo…), no es experimental: ex post facto (tema 7)." },
              { t: "Efecto principal", n: true, d: "Influencia de cada VI por separado; tantos como VI." },
              { t: "Efecto de interacción", n: true, d: "El efecto de una VI cambia según los valores de otra. En A×B×C: A×B, A×C, B×C y A×B×C. En el gráfico: líneas paralelas = sin interacción; no paralelas = posible interacción." },
              { t: "Ventajas", n: true, d: "Evalúan conjuntamente varias VI y su interacción; más información con menos participantes; reducen la varianza error y aumentan la potencia. Análisis: ANOVA de dos o más factores." },
              { t: "Intergrupos", n: true, d: "Todos los factores intergrupos. Equilibrado si todas las condiciones tienen el mismo número de participantes." },
              { t: "Intragrupo", d: "Todos los factores intragrupo: controlar efectos residuales y error progresivo." },
              { t: "Mixtos", n: true, d: "Combinan factores inter e intragrupo: cada participante pasa por un nivel de A y por todos los de B (Parkinson × fosa nasal)." }
            ]
          }
        ]
      },
      escalaDesde: 1900,
      linea: [
        { y: 1908, l: "1908", g: "Psicología", x: true, t: "Ley de Yerkes-Dodson", d: "Relación en U invertida entre activación (ansiedad) y rendimiento: ejemplo de relación curvilínea. La fecha es ampliación." },
        { y: 1966, l: "1966", g: "Ciencia", n: true, t: "Campbell y Stanley", d: "Requisitos de la estrategia experimental." },
        { y: 1978, l: "1978", g: "Definición", t: "Arnau: definición de experimento", d: "Modelo de una situación real reproducida artificialmente." },
        { y: 1979, l: "1979", g: "Ciencia", n: true, t: "Kenny: tres condiciones de causalidad", d: "Contingencia temporal, covariación y no espuriedad." },
        { y: 1984, l: "1984", g: "Ciencia", n: true, t: "Kerlinger: principio MAX-MIN-CON", d: "Maximizar la varianza sistemática primaria, minimizar la error y controlar la secundaria." },
        { y: 1991, l: "1991", g: "Definición", t: "Ato", d: "El objetivo del método experimental: identificar las causas y evaluar sus efectos." },
        { y: 1994.1, l: "1994", g: "Investigación", t: "Redolat et al.: nicotina y atención", d: "Base del ejemplo de diseño multigrupo (0, 1, 2 y 4 mg): relación curvilínea, la nicotina es más eficaz en dosis pequeñas." },
        { y: 1994.2, l: "1994", g: "Investigación", t: "Ruiz: agresividad en ratas", d: "Base del ejemplo de factorial intergrupos 2×3 (raza × privación de agua): dos efectos principales y sin interacción." },
        { y: 2000, l: "2000", g: "Investigación", t: "Gómez et al.: sueño y vigilancia", d: "Base del ejemplo de factorial intragrupo 2×3 (horas de sueño × dificultad de la tarea)." },
        { y: 2002, l: "2002", g: "Investigación", t: "Balluerka y Vergara", d: "Cumplir MAX-MIN-CON aumenta la sensibilidad y garantiza la validez del experimento." },
        { y: 2008, l: "2008", g: "Investigación", t: "Elliot y Niesta: «Ellos las prefieren de rojo»", d: "Base del ejemplo de contrabalanceo intrasujeto (ABC-CBA) con 30 jóvenes y tres fotografías." },
        { y: 2011, l: "2011", g: "Investigación", t: "Estudio de la oxitocina", d: "Ejemplo de dos grupos aleatorios: la oxitocina aumentó la disposición a donar dinero." },
        { y: 2013, l: "2013", g: "Investigación", t: "Escobar et al.: sueño y peso en niños", d: "Base del ejemplo de dos grupos aleatorios con pre y post: 38 niños de 8 a 11 años; dormir más se asoció a menos calorías, peso y leptina." },
        { y: 2014, l: "2014", g: "Definición", t: "Martínez Arias et al.", d: "Definiciones de varianza sistemática y varianza error." },
        { y: 2015, l: "2015", g: "Investigación", t: "Zucco et al.: Parkinson y olfato", d: "Base del ejemplo de factorial mixto 2×2 (Parkinson/sanos × fosa nasal)." },
        { y: 2017, l: "2017", g: "Investigación", t: "Wolkoff y Nielsen: fragancias", d: "Base del ejemplo de diseño unifactorial intragrupo multivariado (olor a pino) con contrabalanceo aleatorio." }
      ]
    },
    {
      n: 5,
      titulo: "Diseños experimentales de caso único",
      resumen: "Enfoque idiográfico, antecedentes (Fechner, Ebbinghaus, estudio de casos, Skinner), procedimiento básico y línea base, patrones de cambio y su análisis, validez interna y externa, y los diseños A-B, de reversión (A-B-A, A-B-A-B, B-A-B, intervenciones múltiples) y de no reversión (cambio de criterio y línea base múltiple).",
      mapa: {
        t: "Diseños experimentales de caso único",
        d: "Tema 5 del manual. Caen unas 2 preguntas por examen (y en enero de 2025 el «diseño» entero fue de caso único): línea base, qué diseños son de reversión, A-B-A-B frente a B-A-B, y requisitos de la línea base múltiple.",
        c: [
          {
            t: "Qué son",
            n: true,
            c: [
              { t: "Enfoque idiográfico", n: true, d: "Interesa la respuesta de cada individuo, no el promedio del grupo (los diseños de grupo son nomotéticos). Otros nombres: replicación intrasujeto, N = 1, series temporales." },
              { t: "Característica principal", n: true, d: "Registro sucesivo en el tiempo de la conducta de un caso antes, durante y a veces tras retirar el tratamiento, en situaciones muy controladas. Comparten con los de grupo la manipulación de la VI y el control de extrañas: son experimentales." },
              { t: "Ámbitos", d: "Investigación básica y aplicada (clínica y educativa); vínculo entre investigación y práctica clínica (Roussos, 2007)." }
            ]
          },
          {
            t: "Antecedentes",
            n: true,
            c: [
              { t: "Fechner (1860)", d: "Elementos de Psicofísica: método psicofísico para medir la sensación." },
              { t: "Ebbinghaus (finales del s. XIX)", n: true, d: "Pionero: estudio intensivo de la memoria consigo mismo; curva del olvido." },
              { t: "Estudio de casos", n: true, d: "Descripción detallada de casos, sobre todo de la psicoterapia, sin técnicas de control (Watson y Rayner, 1920, el pequeño Albert; Thigpen y Cleckley, 1954). Su aportación: generar hipótesis y estudiar trastornos poco comunes." },
              { t: "Skinner (años 30)", n: true, d: "Década de 1930: análisis experimental de la conducta, medidas repetidas de un individuo en condiciones muy controladas. Revistas: Journal of Experimental Analysis of Behaviour (1958, básica y aplicada) y Journal of Applied Behaviour Analysis (1968, solo aplicada en humanos)." },
              { t: "Por qué en clínica", d: "Dificultad de reunir muchos casos iguales, problemas éticos de los grupos sin tratamiento o con placebo, y datos promediados que ocultan la respuesta individual." }
            ]
          },
          {
            t: "Procedimiento y requisitos",
            n: true,
            c: [
              { t: "Fases", n: true, d: "Fase A: medidas repetidas de la VD hasta lograr una línea base estable. Se introduce el tratamiento. Fase B: medidas durante el tratamiento (otros tratamientos: C, D…)." },
              { t: "Línea base", n: true, d: "Periodo en el que se registra la conducta en ausencia del tratamiento. Aporta información descriptiva (nivel actual) y predictiva (evolución sin tratamiento) (Roussos)." },
              { t: "Requisitos (Kazdin)", n: true, d: "Evaluación continuada, línea base, estabilidad (sin tendencia y con poca variabilidad; muchas observaciones), estudio de cambios de tendencia o nivel, de la variabilidad y de la validez." },
              { t: "Tipos de línea base", n: true, d: "Estable o estacionaria (aplicar ya el tratamiento), con tendencia ascendente o descendente, y cíclica (grandes altibajos: aumentar las observaciones hasta la estabilidad o identificar el ciclo)." }
            ]
          },
          {
            t: "Análisis del cambio",
            n: true,
            c: [
              { t: "Análisis estadístico", n: true, d: "t y F no tienen en cuenta la dependencia serial (datos del mismo individuo relacionados); se aconsejan los modelos ARIMA." },
              { t: "Análisis visual", n: true, d: "Gráficos; solo detecta efectos muy notorios. Cambio de nivel (discontinuidad entre fases) o de tendencia (pendiente)." },
              { t: "Patrones", n: true, d: "De nivel, de tendencia o de ambos; cada uno abrupto, retardado o temporal. El abrupto es el más fácil de interpretar." },
              { t: "Problemas del análisis visual", d: "Cambio débil, mucha variabilidad o línea base inestable." },
              { t: "Criterio experimental y terapéutico", d: "Experimental: ¿hubo efecto relevante? Terapéutico: ¿el cambio basta para que el problema deje de afectar a la calidad de vida?" }
            ]
          },
          {
            t: "Validez",
            n: true,
            c: [
              { t: "Interna: historia y maduración", n: true, d: "Control por reversión (retirar el tratamiento y volver a la línea base: si la conducta vuelve, el cambio era del tratamiento) y replicación con otros participantes." },
              { t: "Interna: repetición de pruebas y regresión", n: true, d: "Registro adecuado en la línea base; si no es estable, aumentar las observaciones." },
              { t: "Interna: instrumentación", d: "Entrenar a los observadores e instrumentos válidos, sensibles y fiables." },
              { t: "Externa", n: true, d: "Problemática por ser un solo sujeto. Amenazas: selección, interacción tratamiento × situación (reactividad), tratamiento × composición y tratamientos múltiples. Control: replicación." }
            ]
          },
          {
            t: "Modelo básico A-B",
            n: true,
            c: [
              { t: "Estructura", n: true, d: "Línea base (A) y tratamiento (B). Si cambia el nivel o la tendencia, se infiere efecto, pero tiene problemas de validez interna (historia, maduración, reactividad), que se controlan añadiendo reversión." }
            ]
          },
          {
            t: "Diseños de reversión",
            n: true,
            c: [
              { t: "A-B-A", n: true, d: "Retira el tratamiento antes de que se consolide. Controla reactividad y maduración. Problema ético: acaba sin tratamiento (depresión)." },
              { t: "A-B-A-B", n: true, d: "Reintroduce el tratamiento: comprueba el efecto dos veces y resuelve el problema ético al terminar en tratamiento." },
              { t: "B-A-B", n: true, d: "Empieza con tratamiento y termina en él; al no conocer la línea base inicial, tiene menor validez interna que el A-B-A-B." },
              { t: "Intervenciones o componentes múltiples", n: true, d: "Varios tratamientos en secuencia intercalados con líneas base (A-B-A-C-A; Barlow y Hersen) y replicaciones cambiando el orden. Se parece al contrabalanceo. Variante: diseños interactivos (A-B-A-C-A-BC-B), solo un cambio de una fase a la siguiente." }
            ]
          },
          {
            t: "Diseños de no reversión",
            n: true,
            c: [
              { t: "Cuándo", n: true, d: "Efecto irreversible (aprendizaje), problema ético de retirar un tratamiento eficaz o demasiadas sesiones (Poling y Grossett, 1986)." },
              { t: "Cambio de criterio", n: true, d: "Aumentar o reducir conductas con refuerzo por criterios sucesivos: cada fase B pasa a ser la línea base del siguiente criterio. Ventajas (Arnau): sin retirada, línea base breve y eficacia sin ambigüedad. Requisitos: la VD cambia con el criterio y el cambio es suficientemente amplio." },
              { t: "Línea base múltiple", n: true, d: "Varias líneas base; el tratamiento se aplica de forma escalonada a una conducta mientras las demás siguen en línea base. Extensión del A-B." },
              { t: "Requisitos de la línea base múltiple", n: true, d: "Independencia de las conductas (las no tratadas siguen estables) y sensibilidad a las mismas variables (cada una cambia al tratarla)." },
              { t: "Variantes", n: true, d: "Entre conductas (independientes de un sujeto), entre situaciones (una conducta en situaciones distintas) y entre sujetos (la misma conducta en varios sujetos similares)." }
            ]
          }
        ]
      },
      escalaDesde: 1850,
      linea: [
        { y: 1860, l: "1860", g: "Psicología", t: "Fechner: Elementos de Psicofísica", d: "Método psicofísico para medir la sensación: origen del estudio de la conducta individual." },
        { y: 1885, l: "Finales s. XIX", g: "Psicología", n: true, t: "Ebbinghaus: estudio intensivo de la memoria", d: "Pionero de las estrategias de caso único; curva del olvido." },
        { y: 1920, l: "1920", g: "Psicología", t: "Watson y Rayner: el pequeño Albert", d: "Prototipo de diseño de caso único en un niño con fobia inducida (el manual escribe «Rainer»). Ejemplo de estudio de casos." },
        { y: 1935, l: "Años 30", g: "Psicología", n: true, t: "Skinner: análisis experimental de la conducta", d: "Medidas repetidas de un individuo en condiciones muy controladas." },
        { y: 1954, l: "1954", g: "Psicología", t: "Thigpen y Cleckley", d: "Estudio de casos de un trastorno poco común: mujer con personalidad múltiple (hoy trastorno disociativo)." },
        { y: 1958, l: "1958", g: "Investigación", t: "Journal of Experimental Analysis of Behaviour", d: "Primera revista que reúne investigación básica y aplicada, con humanos y animales." },
        { y: 1968, l: "1968", g: "Investigación", t: "Journal of Applied Behaviour Analysis", d: "Revista dedicada solo a la investigación aplicada con humanos." },
        { y: 1977, l: "1977", g: "Investigación", t: "Bornstein et al.", d: "Ejemplo de línea base múltiple entre conductas: entrenamiento en habilidades sociales (role-playing) en un niño de 8 años." },
        { y: 1984, l: "1984", g: "Investigación", t: "Arnau: inferencia en la tercera fase", d: "En el A-B-A-B la relación causal se infiere al retirar el tratamiento (tercera fase); la reintroducción da más evidencia." },
        { y: 1986, l: "1986", g: "Investigación", t: "Poling y Grossett", d: "Límites de los diseños de reversión: efectos irreversibles, problemas éticos y demasiadas sesiones." },
        { y: 1988, l: "1988", g: "Investigación", t: "Barlow y Hersen", d: "A principios del s. XX el estudio de casos era casi la única metodología clínica; A-B-A = diseño de retirada; intercalar líneas base entre tratamientos." },
        { y: 2000, l: "2000", g: "Investigación", t: "García Zurdo y García Jiménez", d: "Ejemplo de cambio de criterio: reducir el tabaco de un hombre de 26 años (LB de 23 días, 34 días de tratamiento, castigo pactado)." },
        { y: 2007, l: "2007", g: "Investigación", t: "Roussos", d: "Los diseños de caso único unen investigación y práctica clínica; la línea base informa y predice." },
        { y: 2015, l: "2015", g: "Psicología", t: "Nieves-Fiel: TDAH", d: "Ejemplo de diseño A-B: intervención cognitivo-conductual de 10 sesiones en un niño de 10 años." },
        { y: 2017, l: "2017", g: "Psicología", t: "Rodríguez-Menchón y Salva-Manera", d: "Base del ejemplo de diseño A-B-A: niña de 7 años con mutismo selectivo (juego del castillo)." }
      ]
    }
  ]
});
