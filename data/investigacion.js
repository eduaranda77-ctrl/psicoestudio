// Fundamentos de Investigación: contenido de los temas 1 a 11 (mapa mental y línea de tiempo).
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
    },
    {
      n: 6,
      titulo: "Investigación cuasiexperimental",
      resumen: "Características de los cuasiexperimentos (manipulan la VI pero sin asignación aleatoria: grupos no equivalentes), notación de Campbell y Stanley, diseños preexperimentales, diseños con grupo de control (pretest-postest con grupo de control no equivalente, cohortes, discontinuidad en la regresión), sin grupo de control (retirada del tratamiento, tratamiento repetido) y series temporales interrumpidas (simple y con grupo de control no equivalente).",
      mapa: {
        t: "Investigación cuasiexperimental",
        d: "Tema 6 del manual (Carmen García Gallego). Cae 1-2 preguntas por examen y a menudo el caso «DISEÑO» es un cuasiexperimento. Lo más preguntado: qué lo distingue del experimento (no hay asignación aleatoria), la discontinuidad en la regresión (regla de asignación conocida), cohortes, retirada del tratamiento (O1-O2 opuesta a O3-O4) y series temporales (nivel y tendencia).",
        c: [
          {
            t: "Características",
            n: true,
            c: [
              { t: "Hay manipulación de la VI", n: true, d: "Como en el experimento se manipula la VI y se mide su efecto en la VD; puede haber más de una VI." },
              { t: "Sin asignación aleatoria", n: true, d: "Principal característica y limitación: los participantes no se asignan al azar, se trabaja con grupos ya formados → los grupos no son equivalentes (selección diferencial)." },
              { t: "Menos control", n: true, d: "Se hacen en situaciones naturales donde no se pueden aplicar algunas técnicas de control. MAX-MIN-CON: se puede maximizar la varianza primaria y minimizar la error, pero NO controlar gran parte de la sistemática secundaria (Heppner et al., 1992)." },
              { t: "Validez", n: true, d: "Más validez externa y menos validez interna que el experimento. Por eso es crucial identificar las amenazas a la validez interna y neutralizarlas (también con control estadístico: Martínez-Arias et al., 2014)." },
              { t: "Tres condiciones causales", n: true, d: "VI antecede a la VD, covariación y descartar explicaciones alternativas. Arnau (1994): las dos primeras son fáciles; la tercera es la problemática." },
              { t: "Origen", d: "Ámbito educativo. Campbell y Stanley (1966), «Experimental and Quasi-experimental Designs for Research», los estudian de forma sistemática. Muy usados en investigación social, educativa y evaluación de programas." }
            ]
          },
          {
            t: "Notación (Campbell y Stanley)",
            n: true,
            c: [
              { t: "X y O", d: "X = tratamiento (un valor de la VI). O = observación de la VD. En la misma fila = mismo grupo; de izquierda a derecha = orden temporal; subíndices = momento de la medida." },
              { t: "Línea de puntos", n: true, d: "Separa dos grupos no formados por aleatorización." },
              { t: "Línea ondulada", n: true, d: "Separa cohortes." },
              { t: "X con una raya encima", n: true, d: "Retirada del tratamiento." },
              { t: "C", d: "Punto de corte en el pretest (discontinuidad en la regresión)." }
            ]
          },
          {
            t: "Preexperimentales",
            n: true,
            d: "Sin pretest y/o sin grupo de control: no permiten inferencias causales razonables, pero son los módulos básicos de los cuasiexperimentales (Cook y Campbell, 1979).",
            c: [
              { t: "Un solo grupo, solo postest", d: "X O. Sin ningún control." },
              { t: "Solo postest con grupo de control no equivalente", d: "X O / O. Sin pretest no se sabe si la diferencia se debe al tratamiento o a la selección diferencial." },
              { t: "Un solo grupo con pretest y postest", n: true, d: "O1 X O2. Muy usado en Ciencias Sociales; amenazas: historia, regresión, maduración, repetición de pruebas. Útil para sugerir hipótesis." }
            ]
          },
          {
            t: "Con grupo de control no equivalente",
            n: true,
            d: "Regla de asignación DESCONOCIDA (grupos ya formados). Lógica: si el tratamiento funciona, las diferencias en el postest serán mayores que en el pretest.",
            c: [
              { t: "Pretest-postest con GC no equivalente", n: true, d: "O1 X O2 / ····· / O1 O2. Estructura similar al experimental de dos grupos con pre y post. El pretest detecta diferencias iniciales. El GC detecta historia y maduración. Ejemplo: programa de prevención de drogas en un IES conflictivo (Cuadro 6.1)." },
              { t: "Amenazas: selección × maduración", n: true, d: "Los grupos maduran a distinto ritmo (p. ej., el tratamiento se da al grupo mejor o más motivado)." },
              { t: "Selección × historia (historia local)", n: true, d: "Acontecimientos externos que afectan de forma distinta a los grupos (turno de día vs. de noche de invierno a verano)." },
              { t: "Cómo mejorar", d: "Grupos lo más parecidos posible, emparejamiento (Ato y Vallejo, 2015), dar el tratamiento al grupo más desfavorecido, ANCOVA (García-Jiménez, 2002); variante con más de dos grupos." }
            ]
          },
          {
            t: "Cohortes (ciclo institucional)",
            n: true,
            c: [
              { t: "Qué es una cohorte", d: "Grupo de una institución (familiar, educativa, militar…) sometido a las mismas circunstancias y que pasa de un nivel a otro. También «ciclo institucional» (León y Montero, 2015)." },
              { t: "Diseño básico", n: true, d: "O1 / ∿∿∿ / X O1: primero se mide la cohorte control (curso anterior) y luego la experimental. Ejemplo: juego con adulto en niños ciegos (Cuadro 6.2)." },
              { t: "Ventajas", n: true, d: "Más equivalencia entre grupos que el pretest-postest con GC no equivalente (aunque no se descarta la selección), información de archivos institucionales, permite inferencias causales razonables." }
            ]
          },
          {
            t: "Discontinuidad en la regresión",
            n: true,
            c: [
              { t: "Regla de asignación conocida", n: true, d: "Se asigna a GE o GC según un punto de corte (C) en el pretest. Necesariamente dos grupos. El pretest debe ser una variable cuantitativa (continua)." },
              { t: "El diseño con más garantías causales", n: true, d: "El más importante para Cook y Campbell (1979); de los que más garantías dan según Cook y Shadish (1994); Mosteller (1990) lo considera casi un experimento verdadero." },
              { t: "Efecto en la gráfica", n: true, d: "Si hay efecto, la recta de regresión del grupo tratado se desplaza (discontinuidad en el punto de corte); sin efecto, una sola recta continua (Figura 6.2). Ejemplo: razonamiento abstracto con corte en 50 (Cuadro 6.3)." },
              { t: "Límites", d: "No descarta tratamiento × maduración; se usa poco porque a menudo hacen falta varios criterios y ≥ 30 participantes por grupo (Ato y Vallejo, 2015)." }
            ]
          },
          {
            t: "Sin grupo de control",
            n: true,
            d: "Por razones prácticas o éticas. Análogos a los intragrupo, pero sin contrabalanceo; menor validez interna.",
            c: [
              { t: "Retirada del tratamiento con pretest y postest", n: true, d: "O1 X O2 O3 X̄ O4. O1-O2 = secuencia experimental; O3-O4 = de control. Efectivo si O1-O2 va en dirección OPUESTA a O3-O4. Solo si el efecto es reversible. Requiere muestras amplias, medidas fiables e intervalos iguales; puede causar problemas éticos, frustración y mortandad. Ejemplo: risoterapia (Cuadro 6.4)." },
              { t: "Tratamiento repetido", n: true, d: "O1 X O2 X̄ O3 X O4: se introduce, retira y reintroduce. Interpretable si O3-O4 va en la MISMA dirección que O1-O2 y opuesta a O2-O3. Solo si es reversible. Amenaza: maduración cíclica; la historia es poco probable." }
            ]
          },
          {
            t: "Series temporales interrumpidas",
            n: true,
            d: "Varias medidas de la VD antes y durante el tratamiento; pueden tener o no grupo de control. Son cuasiexperimentales por la ausencia de asignación aleatoria.",
            c: [
              { t: "Simple", n: true, d: "O1…O5 X O6…O10, un solo grupo (como el A-B pero con el promedio del grupo). Efecto = cambio de nivel y/o de tendencia. Detecta maduración, cambios cíclicos y regresión a la media. Principal amenaza: la historia. Ejemplo: metadona (Cuadro 6.5)." },
              { t: "Con grupo de control no equivalente", n: true, d: "Controla la historia (no la historia local) y permite evaluar maduración, instrumentación, repetición de pruebas y regresión. Dificultad: encontrar un GC semejante. Ejemplo: serie de TV sobre hostelería (Cuadro 6.6)." }
            ]
          }
        ]
      },
      escalaDesde: 1960,
      linea: [
        { y: 1966, l: "1966", g: "Ciencia", n: true, t: "Campbell y Stanley", d: "«Experimental and Quasi-experimental Designs for Research»: estudio sistemático de los cuasiexperimentos, su notación y la distinción entre preexperimento y cuasiexperimento." },
        { y: 1979, l: "1979", g: "Ciencia", n: true, t: "Cook y Campbell", d: "Adoptan la notación, describen los tres preexperimentales y consideran la discontinuidad en la regresión uno de los diseños más importantes." },
        { y: 1988, l: "1988", g: "Investigación", t: "Peracchio y Cook", d: "Una de las fuentes que sigue el manual para describir los diseños." },
        { y: 1990.1, l: "1990", g: "Investigación", t: "Cook et al.", d: "La mejor forma de controlar la historia en las series temporales es añadir un grupo de control; aun así no se descarta la historia local." },
        { y: 1990.2, l: "1990", g: "Investigación", t: "Mosteller", d: "Llega a considerar la discontinuidad en la regresión un experimento verdadero." },
        { y: 1992, l: "1992", g: "Investigación", t: "Heppner et al.", d: "En el cuasiexperimento se maximiza la varianza primaria y se minimiza la error, pero no se controla gran parte de la sistemática secundaria." },
        { y: 1994.1, l: "1994", g: "Ciencia", t: "Arnau", d: "De las tres condiciones causales, anteceder y covariar son fáciles; descartar explicaciones alternativas es lo difícil en los cuasiexperimentos." },
        { y: 1994.2, l: "1994", g: "Investigación", n: true, t: "Cook y Shadish", d: "La discontinuidad en la regresión es de los diseños que con más garantías establecen relaciones causales; se usa poco porque a menudo hay varios criterios de asignación." },
        { y: 1995, l: "1995", g: "Investigación", t: "Vallejo", d: "Las series temporales son frecuentes en el ámbito social, educativo, de la salud y de evaluación de programas." },
        { y: 2002, l: "2002", g: "Investigación", t: "García-Jiménez: ANCOVA", d: "El análisis de covarianza aísla el influjo de las variables extrañas (control estadístico)." },
        { y: 2014, l: "2014", g: "Investigación", t: "Martínez-Arias et al.", d: "Los cuasiexperimentos suelen acompañarse de controles estadísticos." },
        { y: 2015.1, l: "2015", g: "Investigación", t: "Ato y Vallejo", d: "Emparejamiento sobre variables extrañas, diseño con más de dos grupos no equivalentes, y al menos 30 participantes por grupo en la discontinuidad en la regresión." },
        { y: 2015.2, l: "2015", g: "Definición", t: "León y Montero: ciclo institucional", d: "Otro nombre de los diseños de cohortes." }
      ]
    },
    {
      n: 7,
      titulo: "Diseños ex post facto",
      resumen: "Investigación no manipulativa (analítica o descriptiva), características de los diseños ex post facto (selección de valores, hipótesis relacionales, sin causalidad), técnicas de control (emparejamiento, ANCOVA, más variables dependientes), diseños de grupo único, retrospectivos (simple, casos y controles), prospectivos (simple, complejo, evolutivos: longitudinal, transversal y secuencial) y estudios epidemiológicos (prevalencia e incidencia).",
      mapa: {
        t: "Diseños ex post facto",
        d: "Tema 7 del manual (Carmen García Gallego). Caen unas 2 preguntas por examen, más los casos del «DISEÑO». Lo más preguntado: VI de selección de valores, retrospectivo (se selecciona por la VD) vs. prospectivo (por la VI), grupo único, casos y controles con emparejamiento, prospectivo complejo, los tres evolutivos y el efecto de cohorte, y prevalencia/incidencia.",
        c: [
          {
            t: "Investigación no manipulativa",
            n: true,
            c: [
              { t: "Qué es", n: true, d: "El investigador no interviene: estudia un fenómeno que ocurre de forma natural (en la manipulativa interviene para producirlo). VI no manipulables por su naturaleza (edad, sexo, experiencias…) o por razones éticas." },
              { t: "Analítica o descriptiva", n: true, d: "Analítica (relacional o predictiva): ¿hay relación y en qué grado? → ex post facto. Descriptiva: describir una población u opiniones, sin contrastar hipótesis → encuestas y estudios de prevalencia." }
            ]
          },
          {
            t: "Características",
            n: true,
            c: [
              { t: "Ex post facto = «después de los hechos»", n: true, d: "Se selecciona a los participantes cuando la VI ya ha ocurrido. Denominación de Kerlinger (1984). También «correlacionales» o «no experimentales»." },
              { t: "VI de selección de valores", n: true, d: "No hay manipulación intencional ni asignación aleatoria: se selecciona a los sujetos por poseer o no ciertas características. VI organísmicas (sexo, edad, ansiedad…) o de la historia vital (vivir una catástrofe, medio social…). VI = predictora; VD = criterio." },
              { t: "Hipótesis relacionales, no causales", n: true, d: "Se cumple la covariación, y la precedencia solo en los prospectivos, pero nunca se descartan explicaciones alternativas → no se habla de validez interna. Ejemplo: inteligencia y satisfacción laboral. Ejemplo comparado: nicotina en chicle (experimento) vs. número de cigarrillos (ex post facto)." },
              { t: "Validez", n: true, d: "El experimento tiene más validez interna y menos externa que el ex post facto. Utilidad: lo que no se puede manipular por ética o por realidad (edad, fase de una enfermedad, escolarización)." }
            ]
          },
          {
            t: "Técnicas de control (Alvarado, 2000)",
            n: true,
            c: [
              { t: "Emparejamiento", n: true, d: "Para cada grupo, participantes con valores iguales en las variables extrañas relevantes (ej.: depresión y absentismo, emparejando en formación, ansiedad, enfermedades). Similar a la equiparación del cap. 4." },
              { t: "ANCOVA", d: "Control estadístico a posteriori: elimina el influjo de una variable perturbadora. Requiere que la covariable se haya medido." },
              { t: "Introducir variables relacionadas con la VD", d: "Usar varias VD (absentismo y satisfacción laboral) para precisar la relación." }
            ]
          },
          {
            t: "Grupo único",
            n: true,
            c: [
              { t: "Qué es", n: true, d: "Una sola muestra medida en dos o más variables (cuantitativas por lo general); importa que todos los valores de las variables estén bien representados (León y Montero, 2015). Se evalúa la relación entre todos los valores posibles (correlaciones): también se llaman correlacionales. Ato, López y Benavente (2013)." },
              { t: "Relacional y correlación espuria", n: true, d: "Relacional: problemas complejos o poco conocidos. Correlación espuria: la relación se debe a una tercera variable (ej.: terapia hormonal HLT y menor riesgo cardiovascular, explicado por hábitos saludables; Luque, 2016). Se detecta con la correlación parcial." },
              { t: "Predictiva", d: "Con más conocimiento: regresión lineal simple o múltiple para predecir la variable criterio desde las predictoras (González y Londoño, 2017: consumo de marihuana en 300 adolescentes de Huila)." },
              { t: "Ventajas", n: true, d: "Muchas variables a la vez y muestras muy grandes → más validez externa que los de comparación de grupos." }
            ]
          },
          {
            t: "Retrospectivos",
            n: true,
            d: "Se forman los grupos por su valor en la VD y se buscan hacia atrás sus antecedentes (VI). La VI y la VD ya han ocurrido.",
            c: [
              { t: "Retrospectivo simple", n: true, d: "Un solo grupo con un único valor de la VD; se buscan las VI comunes, que deben ser relevantes y anteceder a la VD. El más elemental y el de menor validez interna; sobre todo exploratorio. Ejemplo: 399 mujeres con bultos en el pecho y episodios traumáticos (Protheroe et al., 1999)." },
              { t: "Casos y controles (comparación de grupos)", n: true, d: "Casos (tienen la característica) frente a controles (no la tienen): la única diferencia debe ser esa característica. Mayor problema: controlar todas las variables (Gómez Benito, 1990) → emparejamiento, que da más validez interna. Muy usado en epidemiología. Causa necesaria vs. suficiente." }
            ]
          },
          {
            t: "Prospectivos",
            n: true,
            d: "Se selecciona por los valores de la VI y luego se mide la VD: garantiza que la VI precede (no basta para causalidad). Más claros que los retrospectivos.",
            c: [
              { t: "Prospectivo simple", n: true, d: "Una VI con al menos dos valores (dos grupos). Como el de dos grupos aleatorios pero con la VI ya dada. Ejemplo: fútbol y capacidad cardiorrespiratoria en niños de 6-7 años, 41 de colegio y 33 de escuela de fútbol (Pérez Navero et al., 1999). Análisis para muestras independientes." },
              { t: "Prospectivo complejo o factorial", n: true, d: "Más de una VI (la variable extraña se incorpora como VI): tantos grupos como combinaciones de niveles. Estructura del factorial (IMC × fútbol = 2×2, Tabla 7.1); ANOVA de dos factores. Más potente que el simple; puede ser irrealizable formar todas las combinaciones (León y Montero, 2015)." }
            ]
          },
          {
            t: "Evolutivos",
            n: true,
            d: "Prospectivos con la edad o el tiempo como VI. Pueden ser longitudinales, transversales o secuenciales (Cuadro 7.5 y Tabla 7.2: actitudes ante la homosexualidad).",
            c: [
              { t: "Longitudinal", n: true, d: "La misma muestra en sucesivas ocasiones (filas de la tabla): cambios con la edad. Los sujetos son su propio control (Salkind, 1998), sin efecto de cohorte. Riesgos: efectos históricos (edad confundida con el momento de la prueba), pérdida de participantes, coste, sesgos por repetición. Muestras relacionadas." },
              { t: "Transversal", n: true, d: "Grupos de distintas edades en un solo momento (columnas): diferencias por edad. Barato, corto, pocos abandonos, sin efectos históricos. Riesgo: confundir la edad con el efecto de cohorte. Ejemplo: Clemente et al. (2000), satisfacción personal en 1.203 personas de 18 a 65 años." },
              { t: "Secuencial", n: true, d: "Varias cohortes estudiadas longitudinalmente: comparaciones transversales y longitudinales. Se usa para estudiar el efecto de cohorte además de la edad y controla los efectos históricos. Es el más costoso y el que más abandonos tiene; poco usado." }
            ]
          },
          {
            t: "Epidemiología",
            n: true,
            d: "Distribución y determinantes de las enfermedades (OMS). Usa diseños ex post facto (casos y controles, prospectivos), experimentales y descriptivos.",
            c: [
              { t: "Diseño transversal o de prevalencia", n: true, d: "Descriptivo: describe variables en una población en un momento determinado. Requiere definir la población, los criterios de inclusión y exclusión, las variables y qué es un «caso». Ejemplo: trastornos del sueño en 1.155 alumnos de ESO (García-Jiménez et al., 2004)." },
              { t: "Prevalencia", n: true, d: "Casos totales (nuevos y antiguos) en un momento dado / población total." },
              { t: "Incidencia", n: true, d: "Casos nuevos en un periodo / población expuesta (en riesgo). Ej.: 300 casos de depresión en 2.500 ancianos en 4 años = 0,12 = 12 %." },
              { t: "Utilidad", d: "Informan de la salud y las necesidades de una comunidad, generan hipótesis etiológicas y orientan la prevención (el flúor en el agua y las caries; Gordis, 2015)." }
            ]
          }
        ]
      },
      escalaDesde: 1980,
      linea: [
        { y: 1984, l: "1984", g: "Definición", n: true, t: "Kerlinger: «ex post facto»", d: "Origen de la denominación. Inferencias sobre la relación entre variables, sin intervención directa, a partir de su variación concomitante." },
        { y: 1990, l: "1990", g: "Investigación", t: "Gómez Benito", d: "El mayor inconveniente del diseño de casos y controles es controlar todas las variables que puedan afectar a la característica." },
        { y: 1997, l: "1997", g: "Psicología", t: "Clemente: Inventario de Satisfacción Personal", d: "Instrumento del ejemplo de diseño evolutivo transversal." },
        { y: 1998, l: "1998", g: "Investigación", t: "Salkind", d: "En el longitudinal los participantes son sus propios controles y aportan los mismos antecedentes a la situación de prueba." },
        { y: 1999.1, l: "1999", g: "Investigación", t: "Protheroe et al.: tensión emocional y cáncer de mama", d: "Base del ejemplo de diseño retrospectivo simple (399 mujeres de 40 a 79 años)." },
        { y: 1999.2, l: "1999", g: "Investigación", t: "Pérez Navero et al.: fútbol y corazón", d: "Base del ejemplo de prospectivo simple (Hospital Reina Sofía, Córdoba: 41 niños de colegio y 33 de escuela de fútbol)." },
        { y: 2000.1, l: "2000", g: "Investigación", n: true, t: "Alvarado: técnicas de control", d: "Tres procedimientos en el ex post facto: emparejamiento, ANCOVA e introducir variables relacionadas con la VD." },
        { y: 2000.2, l: "2000", g: "Investigación", t: "Clemente et al.: edad y satisfacción", d: "Ejemplo de evolutivo transversal: la satisfacción disminuye con la edad (18-25 > 41-65)." },
        { y: 2004, l: "2004", g: "Investigación", t: "García-Jiménez et al.: sueño en adolescentes", d: "Ejemplo de estudio transversal o de prevalencia: 1.155 alumnos de ESO; prevalencia de insomnio del 9,9 %." },
        { y: 2007.1, l: "2007", g: "Investigación", t: "Hernández et al.", d: "En el ex post facto el investigador no controla las variables ni puede influir en ellas, porque ya sucedieron." },
        { y: 2007.2, l: "2007", g: "Investigación", t: "Krupitzki y Poletta", d: "Los estudios descriptivos dan la magnitud, la frecuencia y las características (persona, lugar y tiempo) de una enfermedad." },
        { y: 2013, l: "2013", g: "Investigación", t: "Ato, López y Benavente", d: "Características del diseño de grupo único: muestra única y dos o más variables medidas." },
        { y: 2015.1, l: "2015", g: "Investigación", t: "León y Montero", d: "En el grupo único todos los valores deben estar representados y se estudian muchas variables a la vez; en el complejo puede ser irrealizable formar todas las combinaciones." },
        { y: 2015.2, l: "2015", g: "Investigación", t: "Gordis", d: "El elemento crítico de la incidencia son los casos nuevos; ejemplo del flúor y las caries." },
        { y: 2016, l: "2016", g: "Investigación", t: "Luque: correlación espuria", d: "La terapia hormonal (HLT) parecía reducir el riesgo cardiovascular, pero lo explicaban los hábitos saludables." },
        { y: 2017, l: "2017", g: "Investigación", t: "González y Londoño", d: "Ejemplo de grupo único predictivo: factores de riesgo del consumo de marihuana en 300 adolescentes." }
      ]
    },
    {
      n: 8,
      titulo: "Encuesta",
      resumen: "Definición de la encuesta (metodología o técnica de recogida de datos), tipos según cobertura (censal/muestral), objetivo (descriptiva/analítica) y dimensión temporal (transversal; longitudinal de panel o de tendencias), fases (objetivo, diseño y cuestionario, prueba piloto, recogida y explotación), tipos de preguntas, sesgos de respuesta, modalidades de recogida y calidad de la encuesta (errores de muestreo y de procedimiento).",
      mapa: {
        t: "Encuesta",
        d: "Tema 8 del manual (Laura Quintanilla Cobián). Cae 1-2 preguntas por examen. Lo más preguntado: censal vs. muestral, panel vs. tendencias (cambio bruto vs. neto), tipos de preguntas (abierta, cerrada, semiabierta; Likert; filtro y control), muestreos y errores de la encuesta.",
        c: [
          {
            t: "Definición y uso",
            n: true,
            c: [
              { t: "Metodología o técnica", n: true, d: "Puede considerarse una metodología de investigación (procedimiento reglado por una secuencia de pasos) o una técnica de recogida de datos (el cuestionario), usada también en experimentos, cuasiexperimentos y ex post facto." },
              { t: "Definiciones (Cuadro 8.1)", d: "Gómez Benito (1990): metodología que obtiene información cuantitativa de una población, con control externo por la selección de unidades y la sistematización de la recogida. Arias y Fernández (1998): técnica con procedimientos estandarizados sobre una muestra representativa. Gil y Martínez-Arias (2001): información difícil de observar directamente." },
              { t: "Para qué sirve", n: true, d: "La más apropiada para describir las características de una población y sus relaciones; generaliza a la población desde una muestra representativa; estudia lo subjetivo (opiniones, actitudes). Covariaciones, nunca causalidad. No manipulativa, pero preguntar puede crear o cambiar una opinión." }
            ]
          },
          {
            t: "Tipos de encuesta",
            n: true,
            d: "Criterios de López-Roldán y Fachelli (2015); el manual trata cobertura, objetivo y dimensión temporal (Cuadro 8.2).",
            c: [
              { t: "Censal / muestral", n: true, d: "Censal = datos de toda la población (ej.: un referéndum, todos los estudiantes de la UNED). Muestral = un subconjunto (muestra)." },
              { t: "Descriptiva / analítica", n: true, d: "Descriptiva: conocer características de la población y su variabilidad (Encuesta Europea de Salud, 2014). Analítica (explicativa): relaciones entre características; requiere hipótesis (Chóliz et al., 2009: uso del móvil y género). Nunca relaciones causales." },
              { t: "Transversal", n: true, d: "Un único momento: resultados limitados a ese momento y población; apropiada para características temporalmente estables (o un suceso inesperado: Galea et al., 2002, tras el 11-S)." },
              { t: "Longitudinal de panel", n: true, d: "La misma muestra en distintos momentos: cambio bruto (individual). Más precisa para predecir y más cercana a la causalidad; detecta maduración y cohorte, e incidencia. Problemas: repetición de pruebas, muestra de voluntarios y pérdida de participantes (la que más). Ejemplo: Encuesta de Condiciones de Vida (INE)." },
              { t: "Longitudinal de tendencias (series temporales)", n: true, d: "Muestras distintas de la misma población: cambio neto. Sin pérdida de participantes, pero con posible efecto de cohorte. Valora programas de intervención o cambios en la población. Ejemplos: barómetro del CIS, EPA." }
            ]
          },
          {
            t: "Fases",
            n: true,
            d: "Cuatro momentos: objetivo, diseño, recogida de datos y explotación, con idas y vueltas (Cuadro 8.5).",
            c: [
              { t: "Objetivo", n: true, d: "Determina la información, el alcance (descriptivo/analítico), la población diana, el muestreo y el sistema de recogida. Preguntas de investigación concretas y marco conceptual (ej.: acondroplasia)." },
              { t: "Diseño", n: true, d: "Del estudio global y construcción del cuestionario: la operativización de las variables se traduce en las preguntas. Entrevistas y grupos de discusión como paso previo." },
              { t: "Prueba piloto", n: true, d: "Pequeña muestra no probabilística: dificultades, adecuación de las preguntas y sesgos (deseabilidad social, aquiescencia, respuesta extrema; Navas, 2001)." },
              { t: "Recogida de datos", d: "Cara a cara, teléfono, correo postal, correo electrónico e internet, cada una con ventajas e inconvenientes." },
              { t: "Explotación", n: true, d: "Codificación, registro, verificación y análisis. Las abiertas se categorizan con exhaustividad y exclusión mutua." }
            ]
          },
          {
            t: "Muestreo",
            n: true,
            c: [
              { t: "Probabilístico", n: true, d: "Aleatorio simple, estratificado (afijación simple = mismo número por estrato; proporcional = según el peso de cada estrato; óptima) y por conglomerados (grupos ya formados: es probabilístico)." },
              { t: "No probabilístico", n: true, d: "Rutas aleatorias, cuotas (parecido al estratificado en su criterio) e incidental. Disminuye la capacidad de generalizar." },
              { t: "Muestra sesgada", n: true, d: "No comparte las características de la población: no es representativa." }
            ]
          },
          {
            t: "Cuestionario",
            n: true,
            c: [
              { t: "Fiabilidad y validez (Cuadro 8.6)", n: true, d: "Fiable = consistente en sus mediciones. Válido = mide lo que pretende medir (subtipos: constructo, contenido, criterio…, en Psicometría). Una mala traducción de conceptos a preguntas amenaza la validez de constructo." },
              { t: "Principios (Coolican, 2005)", n: true, d: "Pedir solo la información necesaria; preguntas que se puedan responder, que den información verídica (evitar las de gran amplitud) y que sean contestadas." },
              { t: "Reglas de redacción (Casas, Repullo y Donado, 2002)", d: "Claras, simples, concisas y breves, sin ambigüedad, con buena gramática y una idea por pregunta. Adaptadas al sistema de recogida y a la población diana." },
              { t: "Orden", d: "Presentación e instrucciones; bloques temáticos de lo general a lo específico, numerados y con formatos variados." }
            ]
          },
          {
            t: "Tipos de preguntas (Casas et al., 2002)",
            n: true,
            c: [
              { t: "Por la respuesta", n: true, d: "Abierta (respuesta libre; el investigador la categoriza después; para encuestados motivados), cerrada (binaria o múltiple: escalas de valoración = escalas de categorías y listados; Likert = categorías ordenadas de acuerdo-desacuerdo) y semiabierta o semicerrada (alternativas + «Otros, especifique»)." },
              { t: "Por el contenido", n: true, d: "Demográficas, de actitudes u opiniones y de comportamientos (Creswell, 2008)." },
              { t: "Por la función", n: true, d: "Introducción (familiarizar), filtro (dar o negar acceso a un bloque) y control (la misma pregunta con otra redacción, para comprobar la congruencia y veracidad)." }
            ]
          },
          {
            t: "Calidad y errores",
            n: true,
            d: "González et al. (1998). Cuadro 8.10: error total.",
            c: [
              { t: "Errores de muestreo", n: true, d: "De selección y de estimación del tamaño: resultados no generalizables (amenaza a la validez externa)." },
              { t: "Errores del instrumento", n: true, d: "Preguntas mal formuladas o en mal orden, influencia del encuestador y deseabilidad social. Amenazan la validez de constructo y de conclusión estadística." },
              { t: "Errores de explotación", n: true, d: "Sobre todo en la codificación y el registro (grabación) de los datos." }
            ]
          }
        ]
      },
      escalaDesde: 1985,
      linea: [
        { y: 1990, l: "1990", g: "Definición", n: true, t: "Gómez Benito: definición de encuesta", d: "Metodología que obtiene información cuantitativa de una población, con diseños que controlan de modo externo las condiciones de producción de la conducta." },
        { y: 1998.1, l: "1998", g: "Definición", t: "Arias y Fernández", d: "La encuesta como técnica con procedimientos estandarizados sobre una muestra representativa, para explorar, describir, predecir y/o explicar." },
        { y: 1998.2, l: "1998", g: "Investigación", t: "González et al.: calidad de la encuesta", d: "La calidad depende del cuidado en el planteamiento y desarrollo y de los indicadores de calidad de los resultados." },
        { y: 2001.1, l: "2001", g: "Definición", t: "Gil y Martínez-Arias", d: "Información sobre aspectos difícilmente observables (subjetivos o costosos de observar) mediante un conjunto limitado de preguntas." },
        { y: 2001.2, l: "2001", g: "Investigación", t: "Navas: sesgos de respuesta", d: "Deseabilidad social, aquiescencia y respuesta extrema." },
        { y: 2002.1, l: "2002", g: "Investigación", t: "Casas, Repullo y Donado", d: "Reglas para redactar las preguntas y clasificación de las preguntas por respuesta, contenido y función." },
        { y: 2002.2, l: "2002", g: "Investigación", t: "Galea et al.: 11-S", d: "Encuestas transversales sobre estrés postraumático y depresión en Manhattan un mes después del atentado." },
        { y: 2005, l: "2005", g: "Investigación", t: "Coolican", d: "Principios para construir un cuestionario: solo la información necesaria, preguntas que se puedan responder, verídicas y que sean contestadas." },
        { y: 2007, l: "2007", g: "Investigación", t: "Díaz", d: "Encuestas y ex post facto comparten diseño y nomenclatura; el panel valora los cambios individuales." },
        { y: 2008, l: "2008", g: "Investigación", t: "Creswell", d: "Preguntas según su contenido: demográficas, de actitudes/opiniones y de comportamientos." },
        { y: 2009, l: "2009", g: "Investigación", t: "Chóliz et al.: el móvil en adolescentes", d: "Ejemplo de encuesta analítica: las chicas envían más mensajes; ellos hacen usos tecnológicos." },
        { y: 2012, l: "2012", g: "Investigación", t: "Ruiz et al.: enfermedad mental", d: "Encuesta que abre el capítulo: el 70 % atribuye la esquizofrenia o el trastorno bipolar a la biología del cerebro, pero el 60 % no sabe sus síntomas." },
        { y: 2014, l: "2014", g: "Investigación", t: "Encuesta Europea de Salud", d: "Ejemplo de encuesta descriptiva y transversal: fumadores diarios por edad y sexo (INE)." },
        { y: 2015, l: "2015", g: "Investigación", t: "López-Roldán y Fachelli", d: "Criterios para clasificar las encuestas: cobertura, objetivo, dimensión temporal, diseño, unidad de análisis, contenido y muestreo." },
        { y: 2017, l: "2017", g: "Investigación", t: "Encuesta de Salud de Madrid", d: "Base del estudio de fraudes bancarios y salud mental (Sarriá et al., 2019): 4.425 personas, muestreo estratificado, GHQ-12; prevalencia del 28,5 % frente al 20,4 %." }
      ]
    },
    {
      n: 9,
      titulo: "La observación",
      resumen: "Observación científica y metodología observacional (Anguera), grados de estructuración (natural/estructurada) y de participación (externa, participante, auto-observación), fases, instrumentos (formato de campo y sistema de categorías, condición EME), muestreo intersesional e intrasesional (focal, multifocal, ad libitum), registro (RAUT y RAT), parámetros de medida (estáticos y dinámicos), fiabilidad (porcentaje de acuerdo y Kappa), fuentes de error (deriva, expectativas, reactividad), tipos de diseño y análisis.",
      mapa: {
        t: "La observación",
        d: "Tema 9 del manual (Encarnación Sarriá). Caen unas 2 preguntas por examen. Lo más preguntado: sistema de categorías y condición EME, muestreo intrasesional (focal/multifocal) e intersesional, RAT, tasa y frecuencia relativa, fiabilidad por índices de acuerdo, deriva del observador y reactividad.",
        c: [
          {
            t: "Qué es",
            n: true,
            c: [
              { t: "Observación científica", d: "Frente a la ordinaria, da conocimiento objetivo, replicable, fiable y válido. Idónea para el comportamiento espontáneo en contextos naturales y las interacciones (patrones de conducta)." },
              { t: "Conducta espontánea", n: true, d: "Objetivo prioritario: estudiar la conducta espontánea tal como ocurre, sin restringir las respuestas de los participantes (a diferencia de tests y cuestionarios)." },
              { t: "Definición de Anguera (1988)", n: true, d: "Percepción deliberada de la realidad con su adecuada interpretación, mediante un registro objetivo, sistemático y específico de la conducta generada espontáneamente en un contexto, codificada y analizada, con resultados válidos en un marco de conocimiento." },
              { t: "También como técnica", n: true, d: "Puede medir las variables de un ex post facto o la VD de un experimento; puede usarse en situaciones creadas por el investigador." }
            ]
          },
          {
            t: "Tipos de observación",
            n: true,
            c: [
              { t: "Natural o estructurada", n: true, d: "Según el grado de estructuración: natural (contexto habitual, sin modificaciones: interacción con el bebé en casa) o estructurada (con instrucciones o materiales; ej.: situación del apego de Ainsworth, 1963)." },
              { t: "Externa o no participante", n: true, d: "El observador es ajeno y no interviene: facilita la objetividad y evita interferencias. La más usada en estudios cuantitativos." },
              { t: "Participante", d: "El observador se integra en el grupo: propia de la metodología cualitativa." },
              { t: "Auto-observación", d: "El propio sujeto registra su conducta: útil para conductas encubiertas; más usada en clínica que en investigación básica." }
            ]
          },
          { t: "Fases y decisiones", d: "Las de toda investigación, más decisiones propias: qué observar (categorías), cuándo, cuánto, dónde y a quién (muestreo), cómo (registro), diseño, parámetros y análisis, calidad e informe (Anguera et al., 2018; Portell et al., 2015)." },
          {
            t: "Instrumentos",
            n: true,
            c: [
              { t: "Formato de campo", d: "Sin marco teórico: sistema abierto y flexible con criterios y un catálogo abierto (Anguera et al., 2007)." },
              { t: "Sistema de categorías", n: true, d: "Con marco teórico: listado explícito y completo de las conductas a registrar, definidas y codificadas. Es la vía de operativización de los constructos (como el cuestionario en la encuesta). Responde a «qué observar». Decisiones: dimensiones de la conducta y unidad de comportamiento, de molecular a molar (Anguera, 2003; ejemplo de Sarriá, 1991)." },
              { t: "Condición EME", n: true, d: "Exhaustividad (del sistema: una categoría para cada conducta relevante posible) y mutua exclusividad (de las categorías: sin ambigüedad, cada conducta en una sola categoría por dimensión). Ejemplo: agresión física frente a pelea física (Gaviria, 1994)." },
              { t: "Sistemas complejos", n: true, d: "Varios subsistemas, uno por dimensión, cada uno EME: una misma conducta se registra a la vez en cada dimensión (morfología y función del acto comunicativo)." }
            ]
          },
          {
            t: "Muestreo",
            n: true,
            c: [
              { t: "Periodo, subperiodo y sesión", n: true, d: "Periodo de observación = tiempo en que tiene sentido registrar la conducta según los objetivos; subperiodo = parte viable; sesión = tiempo efectivo de registro (los 10 minutos centrales del recreo)." },
              { t: "Participantes", d: "Muestreo de juicio experto. Unidades: individuos, díadas, grupos." },
              { t: "Intersesional (cuándo)", n: true, d: "Fija los inicios y finales de las sesiones: selección fija (siempre a la misma hora o en la misma actividad) o aleatoria." },
              { t: "Intrasesional (a quién)", n: true, d: "Reparte la atención entre los miembros del grupo: focal (un solo sujeto durante un tiempo amplio) o multifocal o de barrido (periodos breves e iguales con cada uno; registros discontinuos)." },
              { t: "Ad libitum", n: true, d: "Ausencia de normas: el observador atiende a lo que le parece más interesante. Es la antítesis del muestreo; propio de las observaciones informales previas (Altmann, 1974)." }
            ]
          },
          {
            t: "Registro",
            n: true,
            d: "Anotar las conductas para dejar constancia de su ocurrencia y sus propiedades. Es el proceso que cuantifica la conducta (también codificación). Programas: LINCE PLUS, HOISAN.",
            c: [
              { t: "RAUT", n: true, d: "Registro activado por unidades de tiempo: solo si la conducta ocurre o no en momentos prefijados (instantáneo o de intervalos). Discontinuo e incompleto." },
              { t: "RAT", n: true, d: "Registro activado por transiciones: se anotan todas las ocurrencias de las categorías y su orden (y su duración). Continuo y completo: permite el análisis secuencial (Bakeman y Quera, 2011)." }
            ]
          },
          {
            t: "Medidas",
            n: true,
            c: [
              { t: "Estáticas", n: true, d: "Ocurrencia, frecuencia, tasa (frecuencia / tiempo total de observación: permite comparar sesiones de distinta duración), frecuencia relativa (frecuencia / total de conductas: predominio de cada categoría), duración y duración relativa." },
              { t: "Dinámicas", n: true, d: "Frecuencia de transición (número de veces que tras una conducta ocurre otra concreta), su tasa y la frecuencia de transición relativa." }
            ]
          },
          {
            t: "Calidad de los datos",
            n: true,
            c: [
              { t: "Validez", n: true, d: "Relacionada con la relevancia de las categorías y la exhaustividad del sistema (Navas, 2001: la validez tiene que ver con el significado; la fiabilidad, con la precisión)." },
              { t: "Fiabilidad", n: true, d: "Índices de acuerdo o concordancia: interobservadores (dos observadores independientes) o intraobservador. Primero, fiabilidad por consenso (Anguera, 1990); duplicar en torno al 30 % de las sesiones. Porcentaje de acuerdo y Kappa de Cohen (1960), que corrige el azar: fiable por encima de 0,7." },
              { t: "Errores del observador", n: true, d: "Control principal: el entrenamiento hasta lograr una fiabilidad por consenso aceptable. Deriva del observador (interpretaciones idiosincráticas de las definiciones; se controla con el entrenamiento y comprobaciones periódicas de fiabilidad) y expectativas (procedimiento ciego)." },
              { t: "Reactividad", n: true, d: "Fuente de error del sujeto: modifica su conducta al sentirse observado. Control: dispositivos ocultos, discreción, habituación y cómo se justifica la observación (Sarriá y Brioso, 1999)." },
              { t: "Instrumento y procedimiento", d: "Definiciones pobres, falta de exclusividad o un sistema demasiado amplio o complejo; fallos de muestreo o técnicos." }
            ]
          },
          {
            t: "Diseños y análisis",
            n: true,
            c: [
              { t: "Cuatro criterios (Anguera et al., 2001)", n: true, d: "Idiográfico / nomotético; puntual / de seguimiento; unidimensional / multidimensional; extensivo (indicadores estáticos) / intensivo (también dinámicos)." },
              { t: "Análisis", d: "Extensivos: descriptivos y multivariados categóricos. Intensivos: análisis secuencial (retardos con GSEQ, patrones-T con Theme, coordenadas polares con HOISAN), solo con registro continuo (RAT). Ejemplo: Cerezo et al. (2006)." }
            ]
          }
        ]
      },
      escalaDesde: 1960,
      linea: [
        { y: 1960, l: "1960", g: "Ciencia", n: true, t: "Cohen: índice Kappa", d: "Índice de acuerdo que corrige el acuerdo por azar; los datos son fiables con valores superiores a 0,7." },
        { y: 1963, l: "1963", g: "Psicología", t: "Ainsworth: situación del apego", d: "Ejemplo de observación estructurada: el progenitor sale de la sala y vuelve a entrar." },
        { y: 1974, l: "1974", g: "Investigación", n: true, t: "Altmann: el muestreo observacional", d: "Artículo clave (etóloga) sobre los tipos de muestreo; el ad libitum es la ausencia de muestreo." },
        { y: 1986, l: "1986", g: "Investigación", t: "Bakeman y Gottman", d: "Kappa superior a 0,7 = datos fiables." },
        { y: 1988, l: "1988", g: "Definición", n: true, t: "Anguera: definición de metodología observacional", d: "Registro objetivo, sistemático y específico de la conducta generada espontáneamente en un contexto." },
        { y: 1990, l: "1990", g: "Investigación", t: "Anguera: fiabilidad por consenso", d: "Registro conjunto y negociado de varios observadores para detectar y resolver discrepancias." },
        { y: 1991, l: "1991", g: "Psicología", t: "Sarriá: comunicación intencional preverbal", d: "Sistema de categorías complejo (16 niños de 8-12 meses): subsistema de morfología (molecular) y de función (molar)." },
        { y: 1994, l: "1994", g: "Psicología", t: "Gaviria: intercambio de recursos en preescolares", d: "Ejemplo de investigación observacional: los niños de 4-6 años aplican la norma de la equidad; sistema de categorías y muestreo focal en los recreos." },
        { y: 1999, l: "1999", g: "Investigación", t: "Sarriá y Brioso", d: "Ejemplo de cómo evitar la reactividad de madres y niños (justificación y habituación a la cámara)." },
        { y: 2001.1, l: "2001", g: "Investigación", t: "Anguera et al.: tipos de diseño", d: "Cuatro criterios complementarios para clasificar los diseños observacionales." },
        { y: 2001.2, l: "2001", g: "Investigación", t: "Navas", d: "La fiabilidad tiene que ver con la precisión; la validez, con el significado de la medida." },
        { y: 2003, l: "2003", g: "Investigación", t: "Anguera: categorización", d: "Dos decisiones: dimensiones de la conducta y unidad de comportamiento." },
        { y: 2006, l: "2006", g: "Psicología", t: "Cerezo et al.: sensibilidad materna", d: "Ejemplo de estudio intensivo con análisis secuencial (20 díadas madre-bebé, sistema CITMI); es también un ex post facto prospectivo." },
        { y: 2011, l: "2011", g: "Investigación", t: "Bakeman y Quera", d: "El RAT y los indicadores dinámicos; análisis secuencial de retardos con GSEQ." },
        { y: 2015, l: "2015", g: "Investigación", t: "Losada y Manolov", d: "El entrenamiento de los observadores es la principal forma de control de sus errores." }
      ]
    },
    {
      n: 10,
      titulo: "Investigación cualitativa",
      resumen: "Características de la investigación cualitativa (idiográfica, inductiva, diseño emergente, holística, participativa), fases (reflexión, planificación con triangulación, entrada y muestreo teórico, recogida y análisis concurrentes con saturación, retirada e informe), métodos (etnografía, investigación-acción y estudio de caso) y técnicas (observación participante, entrevista en profundidad y grupos de discusión), con su análisis y rigor.",
      mapa: {
        t: "Investigación cualitativa",
        d: "Tema 10 del manual (Laura Quintanilla). Cae 1-2 preguntas por examen. Lo más preguntado: idiográfica, inductiva y holística; diseño emergente; muestreo teórico y saturación; triangulación (validez y rigor); fase de reflexión; investigación-acción (comprender y transformar, participativa, crítica; ciclos planificación-acción-reflexión) y tipos de estudio de caso (Stake).",
        c: [
          { t: "Qué es", n: true, d: "Genera conocimiento científico sin variables ni números: datos narrativos, discursivos, visuales o documentos; las hipótesis y teorías son el final, no el comienzo. Interpreta lo que las personas dicen y hacen buscando su significado en el contexto (Ángel Rivière: «toda asimilación es deformante»)." },
          {
            t: "Características",
            n: true,
            c: [
              { t: "Idiográfica", n: true, d: "Estudia la diversidad y particularidad de las formas de concebir la realidad: conocimiento idiográfico (lo singular), frente al nomotético (leyes generales)." },
              { t: "Comprensiva o transformadora", d: "Además de comprender, puede proponerse mejorar las prácticas (Dorio et al., 2004)." },
              { t: "Inductiva", n: true, d: "Desarrolla conceptos a partir de los datos, no para evaluar hipótesis previas; genera hipótesis y teorías (Taylor y Bogdan, 2000)." },
              { t: "Diseño emergente y flexible", n: true, d: "Se empieza con interrogantes vagos y el diseño se va delimitando a medida que avanza la investigación." },
              { t: "Holística", n: true, d: "Mirada global, no parcial: las partes y el todo están interconectados; todas las perspectivas del escenario cuentan (Morse, 1994: enfermeras y pacientes)." },
              { t: "Participativa, humanista y sensible al contexto", n: true, d: "El investigador entra en el contexto, y su presencia lo modifica; debe suspender sus creencias (sesgos heurísticos: Tversky y Kahneman, 1974; ejemplo del fracaso escolar rural, McIntyre et al., 2014)." }
            ]
          },
          {
            t: "Fases (Morse, 1999)",
            n: true,
            d: "No secuenciales: reflexión, planificación, entrada, recogida y análisis, retirada e informe.",
            c: [
              { t: "Reflexión", n: true, d: "Primera etapa: se elabora la pregunta de investigación (amplia; se perfecciona en el proceso), con revisión de la literatura y aspectos éticos." },
              { t: "Planificación", n: true, d: "Cuatro decisiones: el sitio, la estrategia de recogida, la triangulación y la preparación del investigador (que es el instrumento)." },
              { t: "Triangulación metodológica", n: true, d: "Estrategia para obtener validez y rigor en los datos y una visión global: contrastar los datos obtenidos con diferentes técnicas, fuentes o personas, o consultando a los participantes." },
              { t: "Entrada y muestreo teórico", n: true, d: "El muestreo se hace en la fase de entrada: se seleccionan casos con las propiedades comunes y casos distintos, según la teoría y los objetivos, no al azar (juicio experto). Rapport en las entrevistas." },
              { t: "Recogida y análisis concurrentes", n: true, d: "Analizar mientras se recoge controla si hace falta más datos. Saturación: la información se vuelve repetitiva y no aporta nada nuevo. Pertinencia y adecuación de los datos; control de la información; verificación con los participantes." },
              { t: "Retirada", n: true, d: "Cuando el investigador se vuelve uno más del grupo («nativo») pierde sensibilidad y objetividad: hay que preparar la retirada del escenario." },
              { t: "Informe", d: "Argumentos sistemáticos y convincentes, con citas, cuidando el anonimato." }
            ]
          },
          {
            t: "Etnografía",
            n: true,
            c: [
              { t: "Origen", d: "Expedición de Cambridge al Estrecho de Torres (1898; Haddon, Rivers, Myers, Seligman): nace el «trabajo de campo» y el cine etnográfico. Malinowski: observación participante; Boas: dominar la lengua nativa." },
              { t: "Qué es", n: true, d: "Descripción de las etnias; más que un conjunto de técnicas, una experiencia de vida cuya finalidad es interpretar lo que sucede en un grupo cultural, descubriendo los sentimientos, ideas y razonamientos subyacentes al comportamiento." },
              { t: "Características (Atkinson y Hammersley, 1994)", d: "Explora (inductiva), con datos poco estructurados, pocos casos en detalle e interpretación de significados." },
              { t: "Obstáculos y usos", n: true, d: "Etnocentrismo y sociocentrismo. Aporta a la Psicología el estudio de fenómenos psicológicos en contextos culturales diferentes; también la propia cultura y la etnografía virtual (Hine, 2000). Posición émica = cercana al grupo (dato de exámenes)." }
            ]
          },
          {
            t: "Investigación-acción",
            n: true,
            c: [
              { t: "Qué es", n: true, d: "El método que trata de transformar la realidad y no solo comprenderla. Raíces en Kurt Lewin (años 40); Paulo Freire en Brasil." },
              { t: "Participativa", n: true, d: "Analiza los problemas sociales en y con la comunidad: los participantes son agentes principales y el proyecto es de propiedad compartida. Compromiso político y social (Gabarrón y Hernández, 1994)." },
              { t: "Fundamento teórico", n: true, d: "Cuando las personas reflexionan sobre sus prácticas, sus causas y consecuencias, toman conciencia de cómo se reproducen y obtienen las claves para transformarlas (Figura 10.4)." },
              { t: "Siete características (Kemmis y McTaggart, 2000)", n: true, d: "Proceso social, participativa, práctica y colaboradora, emancipadora, crítica (analiza las estructuras sociales), reflexiva y transforma la teoría y la práctica." },
              { t: "Ciclos", n: true, d: "Espiral de planificación (diagnóstico), acción y observación, y reflexión. Basta un ciclo para publicar un informe (Latorre, 2004)." }
            ]
          },
          {
            t: "Estudio de caso",
            n: true,
            c: [
              { t: "Qué es", n: true, d: "Uno o más participantes (o un grupo pequeño) estudiados desde una perspectiva holística, en su contexto y con el significado que tiene para ellos; a diferencia del N = 1, no se manipulan variables. Yin (2003): fenómeno contemporáneo en su entorno real, fronteras difusas con el contexto, múltiples fuentes. Ej.: Phineas Gage (1848)." },
              { t: "Tipos (Stake)", n: true, d: "Intrínseco (el caso llega al investigador y se estudia porque es interesante en sí), instrumental (sirve para reflexionar sobre la teoría) y colectivo (varios casos para conocer mejor un aspecto teórico)." },
              { t: "Generalización analítica", d: "Se transfiere el modelo teórico a otros casos (transferibilidad), no generalización estadística (Yin, 2003). Ejemplo: el doble vínculo de Bateson." }
            ]
          },
          {
            t: "Técnicas",
            n: true,
            c: [
              { t: "Observación participante", n: true, d: "Descripción sistemática de eventos, comportamientos y artefactos del escenario (Marshall y Rossman, 1989): una «fotografía escrita». Ventajas: descripción detallada, ver o participar en eventos inesperados, lo no verbal. Limitaciones: aceptación por el grupo y sesgo del investigador. Fases: descriptiva, enfocada y selectiva. Notas de campo y ética." },
              { t: "Entrevista", n: true, d: "En profundidad, semiestructurada o libre: diálogo informal, «conversación con un propósito», centrada en un tema; el conocimiento se coproduce (Mason, 2002). Guion (temas) frente a programa (preguntas detalladas)." },
              { t: "Grupos de discusión (focus group)", n: true, d: "Diferentes perspectivas sobre el problema; útiles cuando el tema es nuevo: un medio eficaz para delimitar el tema. De 4 a 12 participantes (Krueger, 1988), de 1 a 2 horas; el investigador modera." },
              { t: "Análisis y rigor", d: "Clasificar y ordenar los datos en categorías que forman un sistema teórico, de forma inductiva y en doble dirección. Validez: justificar cómo se llega a cada interpretación." }
            ]
          }
        ]
      },
      escalaDesde: 1840,
      linea: [
        { y: 1848, l: "1848", g: "Psicología", t: "Phineas Gage", d: "Una barra de hierro le atraviesa el cerebro; el caso (Harlow, Ferrier y luego Hanna Damasio) ilustra el estudio de caso y su triangulación." },
        { y: 1898, l: "1898", g: "Investigación", n: true, t: "Expedición al Estrecho de Torres", d: "Científicos de Cambridge (Haddon, Rivers, Myers, Seligman) llevan la psicología de laboratorio a la antropología; Haddon acuña «trabajo de campo» y nace el cine etnográfico." },
        { y: 1940, l: "Años 40", g: "Investigación", n: true, t: "Kurt Lewin: investigación-acción", d: "Programas de acción comunitaria en Estados Unidos; raíz de la investigación-acción." },
        { y: 1972, l: "1972", g: "Psicología", t: "Bateson: el doble vínculo", d: "Estudio de caso sobre la comunicación en personas con esquizofrenia y sus familias; un ejemplo de generalización analítica." },
        { y: 1974, l: "1974", g: "Psicología", t: "Tversky y Kahneman: sesgos heurísticos", d: "Por qué el investigador cualitativo debe suspender sus creencias." },
        { y: 1988, l: "1988", g: "Investigación", t: "Krueger: grupos de discusión", d: "Entre 4 y 12 participantes." },
        { y: 1989, l: "1989", g: "Definición", t: "Marshall y Rossman", d: "Observación participante: descripción sistemática de eventos, comportamientos y artefactos en el escenario social." },
        { y: 1990, l: "1990", g: "Psicología", t: "Ángel Rivière y William James", d: "«Toda asimilación es deformante, aunque no necesariamente monstruosamente deformante»: la interpretación en la investigación cualitativa." },
        { y: 1994.1, l: "1994", g: "Investigación", t: "Atkinson y Hammersley", d: "Características de la etnografía: explora, datos poco estructurados, pocos casos e interpretación." },
        { y: 1994.2, l: "1994", g: "Investigación", t: "Gabarrón y Hernández", d: "La investigación-acción, un modo de concienciación social." },
        { y: 1999, l: "1999", g: "Investigación", n: true, t: "Morse: fases", d: "Reflexión, planificación, entrada, recogida y análisis, retirada e informe." },
        { y: 2000.1, l: "2000", g: "Investigación", t: "Taylor y Bogdan", d: "Diseño flexible, interrogantes formulados vagamente; apartar las propias creencias." },
        { y: 2000.2, l: "2000", g: "Investigación", n: true, t: "Kemmis y McTaggart", d: "Siete características de la investigación-acción." },
        { y: 2000.3, l: "2000", g: "Investigación", t: "Hine: etnografía virtual", d: "Ciberetnografía de los grupos online." },
        { y: 2003, l: "2003", g: "Investigación", n: true, t: "Yin: estudio de caso", d: "Características del estudio de caso y generalización analítica." },
        { y: 2004, l: "2004", g: "Investigación", t: "Dorio et al.", d: "La investigación cualitativa tiene también un rasgo transformador." },
        { y: 2013, l: "2013", g: "Investigación", n: true, t: "Stake: tipos de caso", d: "Intrínseco, instrumental y colectivo." }
      ]
    },
    {
      n: 11,
      titulo: "El informe de investigación",
      resumen: "Función del informe (comunicar y acumular conocimiento), estilos de redacción (APA 7.ª ed., Vancouver, Chicago…), recomendaciones (claridad, parsimonia, tiempos verbales), estructura estándar (título, autores y filiación, resumen, introducción, método, resultados, discusión, referencias y apéndices), citas y referencias APA, informes especiales, aspectos formales y mecánicos, y tipos de informes.",
      mapa: {
        t: "El informe de investigación",
        d: "Tema 11 del manual (Raquel Rodríguez Fernández). Cae 1-2 preguntas por examen. Lo más preguntado: qué pregunta responde cada apartado, dónde van las hipótesis (al final de la Introducción), qué se hace en Resultados (describir sin interpretar) y en Discusión (interpretar, comparar, limitaciones), y el formato APA de citas y referencias.",
        c: [
          {
            t: "Función",
            n: true,
            c: [
              { t: "Doble función", n: true, d: "Comunicar los resultados y aumentar el conocimiento de un área, que sirve de base a otras investigaciones (ejemplo: la teoría de la mente y la tarea de la falsa creencia). Por eso deben comunicarse públicamente." },
              { t: "Resultados negativos", d: "También son informativos; no publicarlos produce el sesgo de publicación (Delgado-Rodríguez, 2002)." }
            ]
          },
          {
            t: "Estilo de redacción",
            n: true,
            c: [
              { t: "Normas específicas", n: true, d: "Se sigue un guion prefijado y común, no el estilo personal: el informe debe seguir normas específicas. La guía principal es el Manual de Publicaciones de la APA (fundada en 1892; manual desde 1952; 7.ª ed. de 2019; normas cualitativas desde 2018)." },
              { t: "Otros estilos", d: "CSE (biología, medicina), MLA (humanidades), Chicago (1906), Harvard (autor-fecha), Vancouver (1978, biomedicina) y APA (psicología)." },
              { t: "Recomendaciones", n: true, d: "Claridad, orden y precisión; principio de parsimonia (Ockham); sin jerga, coloquialismos ni antropomorfismos. Tiempos verbales: pasado en Introducción y Resultados, presente en Discusión, con consistencia dentro de cada apartado; voz activa. Borrador, dejar reposar y pedir revisión (como la revisión por pares)." }
            ]
          },
          {
            t: "Título, autores y resumen",
            n: true,
            c: [
              { t: "Título", n: true, d: "Responde a «de qué trata»: contiene las variables principales, de 10 a 12 palabras. Encabezado o titulillo de 50 caracteres como máximo." },
              { t: "Autores y filiación", n: true, d: "Nombre y apellido, sin títulos, por orden de contribución. Filiación = el centro al que está vinculado el autor cuando se hace la investigación (máximo dos). Nota de autor: ORCID, agradecimientos y contacto." },
              { t: "Resumen y abstract", n: true, d: "Un párrafo de 150 a 250 palabras: problema, método, resultados y conclusiones; abstract en inglés. Resumen estructurado: Objetivo, Método, Resultados y Conclusiones. Mejor escribirlo al final. De 4 a 8 palabras clave." }
            ]
          },
          {
            t: "Introducción",
            n: true,
            d: "¿Qué se hizo y por qué? Triángulo invertido de lo general a lo específico, justificación y relevancia. Al final, los objetivos y las hipótesis de investigación (no las nulas), sin título aparte. No se adelantan resultados.",
            c: [
              { t: "Citas en el texto (APA)", n: true, d: "Autor y año (Doane y Adam, 2010), solo apellidos; «y» en el texto (& solo entre paréntesis o en la lista, y en español mejor «y»). Tres o más autores: et al. desde la primera cita. Varios trabajos: orden alfabético y punto y coma; mismo autor: por año (2010a, 2010b)." },
              { t: "Citas literales", d: "Autor, año y página. Menos de 40 palabras: entre comillas en el texto. Más de 40: bloque aparte con sangría y sin comillas." }
            ]
          },
          {
            t: "Método",
            n: true,
            d: "¿Cómo se hizo? Permite replicar el estudio; empieza en la misma página que acaba la Introducción.",
            c: [
              { t: "Participantes", d: "Quiénes, cuántos, población, selección, criterios de inclusión y exclusión, características y pérdidas." },
              { t: "Materiales, aparatos o instrumentos", d: "Los nuevos se describen con detalle; los conocidos se citan con sus propiedades psicométricas." },
              { t: "Procedimiento", d: "Paso a paso y en orden cronológico: condiciones, asignación, control del orden, instrucciones. A veces hay un subapartado de Diseño." }
            ]
          },
          {
            t: "Resultados",
            n: true,
            d: "¿Qué se encontró? Datos resumidos (no los brutos) con estadística descriptiva e inferencial; se describen sin interpretarlos ni valorar su alcance explicativo.",
            c: [
              { t: "Cómo informar", d: "Prueba, grados de libertad, valor, significación, y también el tamaño del efecto y la potencia. Dos decimales; p con tres; sin 0 delante si el máximo es 1: t(98) = 2.78, p = .007." },
              { t: "Tablas y figuras", n: true, d: "Complementan al texto, que las comenta (no lo sustituyen). Se numeran en el orden en que se mencionan por primera vez; título arriba; sin bordes verticales." }
            ]
          },
          {
            t: "Discusión",
            n: true,
            d: "¿Qué significado tienen los resultados? Se interpretan según las hipótesis y el contexto de la investigación.",
            c: [
              { t: "Contenido", n: true, d: "Si apoyan o no las hipótesis (también los no esperados); semejanzas y diferencias con otras investigaciones (las ya citadas en la Introducción); limitaciones antes de las conclusiones; líneas futuras; y una conclusión final breve y rotunda." }
            ]
          },
          {
            t: "Referencias y apéndices",
            n: true,
            c: [
              { t: "Referencias", n: true, d: "Solo los documentos citados en el texto (la bibliografía es otra cosa), en página aparte, con sangría francesa, por orden alfabético del primer autor; las de un mismo autor, por año, de la más antigua a la más reciente. Hasta 20 autores, todos." },
              { t: "Formato de artículo", n: true, d: "Autor, A. A. (año). Título del artículo. Nombre de la revista, volumen(número), páginas. DOI. En cursiva van el nombre de la revista y el volumen (no el número); en un libro, el título; en un capítulo, el título del libro." },
              { t: "Apéndices", d: "Material breve, después de las referencias (Apéndice A, B…); los materiales suplementarios van en la versión en línea." }
            ]
          },
          {
            t: "Casos especiales, formato y tipos",
            n: true,
            c: [
              { t: "Informes especiales", d: "Varios experimentos (con discusión general al final), meta-análisis (estudios incluidos marcados con asterisco) y estudios cualitativos (JARS-Qual; Levitt et al., 2018)." },
              { t: "Aspectos formales y mecánicos", d: "Times New Roman 12 o Calibri/Arial 11, doble interlineado, márgenes de 2,54 cm. Cursiva para términos nuevos, símbolos estadísticos y títulos. Números en cifra desde 10. Hasta 3 números en texto, de 4 a 20 en tabla y más de 20 en figura." },
              { t: "Tipos de informe", n: true, d: "De divulgación (público general) o científicos: tesis y tesinas (detalle y marco conceptual), ponencias y comunicaciones orales (se centran en objetivo, método, resultados y conclusiones) y artículos de revistas (15-20 págs.; destacan Resultados y Discusión). Artículos: empíricos, de revisión, teóricos, metodológicos y estudios de casos." }
            ]
          }
        ]
      },
      escalaDesde: 1300,
      linea: [
        { y: 1320, l: "Siglo XIV", g: "Filosofía", t: "Guillermo de Ockham: parsimonia", d: "Elegir la explicación con menos causas o variables («navaja de Ockham»): el informe también debe ser parsimonioso." },
        { y: 1892, l: "1892", g: "Psicología", n: true, t: "Fundación de la APA", d: "American Psychological Association, la principal organización de psicólogos de Estados Unidos." },
        { y: 1906, l: "1906", g: "Ciencia", t: "Estilo Chicago", d: "Desarrollado por la Universidad de Chicago (16.ª ed. desde 2010)." },
        { y: 1952, l: "1952", g: "Psicología", n: true, t: "Primer Manual de Publicaciones de la APA", d: "Desde entonces es la guía de redacción científica en Psicología y otras ciencias sociales." },
        { y: 1978, l: "1978", g: "Ciencia", t: "Estilo Vancouver", d: "Reunión de editores médicos en Vancouver (normas publicadas en 1979; hoy el ICMJE): el estilo de las revistas biomédicas." },
        { y: 1980, l: "Años 80", g: "Psicología", t: "Teoría de la mente", d: "Tarea de la falsa creencia (Sara, Ana y la canica): ejemplo de cómo el conocimiento publicado sirve de base a nuevas investigaciones." },
        { y: 2002, l: "2002", g: "Definición", t: "Delgado-Rodríguez: sesgo de publicación", d: "Los estudios publicados no representan todos los realizados (se tiende a publicar los significativos)." },
        { y: 2018, l: "2018", g: "Investigación", n: true, t: "APA: normas JARS y JARS-Qual", d: "Actualización en abierto (Appelbaum et al., 2018) y primeras normas para estudios cualitativos (Levitt et al., 2018)." },
        { y: 2019, l: "2019", g: "Psicología", n: true, t: "APA, 7.ª edición", d: "Última edición del Manual de Publicaciones, la que sigue el manual." }
      ]
    }
  ]
});
