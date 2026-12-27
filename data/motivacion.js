// Psicología de la Motivación: contenido de los temas.
// Fuente: manual «Fundamentos teóricos y prácticos de la motivación» (Sanz Aparicio, Menéndez Balaña y Rivero Expósito, 2019)
// y preguntas de exámenes oficiales anteriores.
// Nodo del mapa: { t: título, d: detalle, n: true si es pregunta frecuente de examen, x: true si es ampliación (no viene en el manual), c: [hijos] }
// Evento de la línea: { y: año para ordenar, l: etiqueta, t, d, g: grupo, n, x }
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "motivacion",
  nombre: "Psicología de la Motivación",
  corto: "Motivación",
  color: "#5b2a86",
  fuente: "del manual",
  marca: "Examen",
  marcaLarga: "pregunta frecuente de examen",
  nota: "Resumen redactado a partir del manual y de las preguntas de exámenes oficiales anteriores.",
  temas: [
    {
      n: 1,
      titulo: "Introducción al estudio de la Psicología",
      resumen: "Qué es la psicología, cómo se ha definido, qué la hace científica, sus siete enfoques y dónde encaja la motivación como proceso psicológico básico.",
      mapa: {
        t: "Introducción al estudio de la Psicología",
        d: "Capítulo 1 del manual. Sitúa la motivación dentro de la psicología científica. En el examen caen 1 o 2 preguntas de este tema.",
        c: [
          { t: "¿Qué es la psicología?", c: [
            { t: "Uso cotidiano", d: "«Tener psicología» = el arte de comprender y actuar sobre las personas (el buen vendedor, el político hábil). Mucha gente la confunde con grafología, astrología o pseudociencia." },
            { t: "Sentido común", n: true, d: "Surge de las experiencias cotidianas. Parte de la propia experiencia (o de la de otros) y la generaliza con la lógica natural, sin apoyo científico. No es siempre falsa ni inútil, pero sus explicaciones son vagas y a menudo contradictorias." },
            { t: "La diferencia: el método", n: true, d: "La psicología de los psicólogos usa el método científico para contrastar los hechos. La diferencia con el sentido común está en el método con el que se indaga en los hechos." },
            { t: "Hechos científicos", n: true, d: "Requieren observaciones sistemáticas en condiciones tan claras que otros puedan comprobarlas. Se registran siempre de la misma manera para poder comparar cada observación con las demás. Lo que más cuenta es cómo se obtuvieron y registraron." },
            { t: "Tarea del psicólogo", d: "Establecer un conjunto de hechos por medios sistemáticos y determinar qué condiciones son responsables de las acciones observadas." },
            { t: "Lo que buscan", n: true, d: "Descubrir leyes generales que expliquen de forma ordenada la diversidad de conductas del ser humano." }
          ]},
          { t: "La definición", d: "Ha cambiado porque han cambiado los enfoques y, con ellos, el objeto de estudio. Pasó de «filosofía de la mente» a «estudio empírico de los fenómenos de la mente».", c: [
            { t: "Etimología", n: true, d: "Psyché (alma, lo que «anima» o da vida al cuerpo) + logos (tratado, ciencia) = «ciencia del alma». Es de lo más preguntado." },
            { t: "William James (s. XIX)", n: true, d: "William James (1842-1910): «la ciencia de la vida mental, de sus fenómenos y de sus condiciones». Estudiaba las experiencias internas de la conciencia: sensaciones, sentimientos y pensamientos." },
            { t: "1.ª mitad del s. XX", d: "«Ciencia de la conducta». Los conductistas criticaban que no se puede observar una sensación ni un pensamiento, pero sí cómo los estímulos externos afectan a la conducta manifiesta." },
            { t: "Desde los años 60", d: "«Ciencia del comportamiento y de los procesos mentales». Los cognitivos estudian cómo la mente procesa y retiene la información." },
            { t: "Definición formal actual", n: true, d: "«La ciencia que estudia la conducta de los individuos y sus procesos mentales, incluyendo los procesos internos de los individuos y las influencias que se producen en su entorno físico y social».", c: [
              { t: "Es una ciencia", d: "Sus conclusiones se basan en evidencias obtenidas con el método científico (conjunto de pautas ordenadas para analizar y resolver problemas)." },
              { t: "Estudia la conducta", d: "Cómo los individuos se adaptan a su entorno natural. El objeto de estudio es en gran parte el comportamiento observable de humanos y otros animales." },
              { t: "De los individuos", d: "El sujeto del análisis es normalmente el individuo (niño, adolescente, adulto, anciano o un animal), en su hábitat natural o en el laboratorio." },
              { t: "Procesos mentales", d: "Actividades internas y privadas como pensar, razonar o recordar, sin las cuales no entenderíamos los actos humanos." },
              { t: "Entorno físico y social", d: "Las influencias del entorno sobre la conducta y los procesos mentales." }
            ]},
            { t: "Conducta y comportamiento", d: "Según el manual son sinónimos. El comportamiento tiene dos dimensiones (Pinillos, 1970): la exterior y observable (conducta) y la interior y privada (conciencia)." },
            { t: "Frente a otras ciencias", d: "La sociología estudia a las personas en grupo; la antropología, en distintas culturas. Comparte con las ciencias biológicas el interés por el cerebro y con las de la salud el interés por la calidad de vida." }
          ]},
          { t: "Psicología científica", c: [
            { t: "Kelley (1992)", n: true, d: "Solo hay dos tipos de psicología: la del sentido común (experiencia cotidiana) y la científica (fruto del método científico)." },
            { t: "Qué es", d: "Ciencia que, mediante métodos empíricos, sistemáticos y verificables, contrasta sus proposiciones con los hechos, combinando conocimientos empíricos y racionales. Ofrece conocimientos sistemáticos, completos, explicativos, coherentes y sin contradicciones." },
            { t: "En qué se distingue", d: "De otras psicologías: no usan el método científico. De la filosofía: es racional pero no científica. Del arte y del saber popular: tratan conocimientos no sistemáticos." },
            { t: "La ciencia", d: "Zimmy (1961): conjunto organizado de conocimientos adquiridos con un método científico. Manual: «conjunto sistemático de hechos empíricos integrados u ordenados de una manera específica».", c: [
              { t: "Objetivo 1", d: "Describir y clasificar los hechos empíricos según sus características." },
              { t: "Objetivo 2", d: "Explicar y predecir esos hechos descubriendo sus relaciones causales." }
            ]},
            { t: "Método hipotético-deductivo", d: "Principal representación del método científico. Combina dos métodos independientes pero complementarios.", c: [
              { t: "Inductivo", n: true, d: "De lo particular a lo general: solo se llega al conocimiento por la experiencia. Se observa, se acumulan y ordenan datos y se sacan conclusiones generales." },
              { t: "Deductivo", n: true, d: "De lo general a lo particular: parte de una ley general (a la que se llega por la razón) e infiere sus consecuencias lógicas." },
              { t: "Cuatro fases", d: "Manual 2026: 1) observación de un fenómeno; 2) planteamiento o formulación de hipótesis; 3) deducción de conclusiones en la experimentación; 4) verificación o contrastación de los resultados, para confirmar o refutar la hipótesis." }
            ]},
            { t: "Normas", n: true, d: "Cayó en el examen de enero de 2026.", c: [
              { t: "Objetividad", d: "Evaluar la información sin importar las propias preferencias." },
              { t: "Exactitud", d: "Obtener la información con el mayor cuidado y precisión posibles." },
              { t: "Escepticismo", d: "Aceptar los hallazgos solo tras verificarlos varias veces y resolver todas las inconsistencias." }
            ]},
            { t: "Misión", d: "Establecer reglas que guíen el estudio de los hechos empíricos, con lenguaje preciso y riguroso. Permiten comunicar resultados y que otros repliquen los procedimientos." },
            { t: "Objetivos", d: "Describir, explicar, predecir y modificar el comportamiento para mejorar la vida de las personas y la sociedad." }
          ]},
          { t: "Los siete enfoques", n: true, d: "No hay un enfoque único: coexisten varios (Staats, 1981; Koch, 1981, 1993), y no todos usan el método científico. Es el bloque con más preguntas de examen.", c: [
            { t: "Conductista", n: true, d: "Estudio de la conducta observable, determinada por la estimulación exterior. Rechaza explicaciones mentalistas y no tiene en cuenta emociones ni raíces biológicas. Influyó mucho en el s. XX por su experimentación rigurosa. Crítica: reduce la conducta a conexiones E-R mecanicistas." },
            { t: "Cognitivo", n: true, d: "Alternativa al conductismo: el pensamiento es causa y efecto de toda conducta. Estudia procesos superiores (pensamiento, memoria, lenguaje, solución de problemas, decisiones). Ve al ser humano como agente activo. Para muchos, el enfoque dominante hoy." },
            { t: "Biológico", d: "Relación entre conducta y mecanismos cerebrales (genes, cerebro, sistemas nervioso y endocrino). Los procesos psicológicos se entienden en última instancia como procesos bioquímicos y fisiológicos. El cerebro transforma creativamente los impulsos." },
            { t: "Psicodinámico", n: true, d: "La conducta surge de impulsos y conflictos inconscientes. Freud (1856-1939), interpretación de los sueños. Aporte a la motivación: las motivaciones inconscientes como determinantes y la pulsión. Crítica: no científico, no falsable (Popper, 1994); pero gran impacto en la clínica (Roudinesco, 2015)." },
            { t: "Humanista", n: true, d: "La libertad: capacidad de elegir las propias pautas de vida. Crecimiento personal y autorrealización; visión holística. Surge en los años 50 como reacción al psicodinámico y al conductista. Rogers y Maslow." },
            { t: "Evolucionista", d: "Conducta y mente evolucionaron para adaptarse. Peso relativo de genética frente a experiencia; estudios con gemelos idénticos separados al nacer. Base en Darwin. Medicus (2015); hoy Tooby y Cosmides (2015): mecanismos universales ante problemas ancestrales." },
            { t: "Sociocultural", d: "La cultura determina la conducta; cultura y mente son inseparables. Interacciones sujeto-objeto, yo-otro, mente-cultura. Unidad de análisis: la vivencia. Critica la investigación hecha solo con estadounidenses blancos de clase media. Michael Cole (2003)." }
          ]},
          { t: "Básica y aplicada", d: "Las dos partes de la psicología científica. Son complementarias, no contrarias ni contradictorias.", c: [
            { t: "La aplicada depende de la básica", n: true, d: "Para ser científica, la aplicada debe basarse en los conocimientos de la básica (ejemplos del cirujano y del niño con miedo a la oscuridad)." },
            { t: "Psicología básica", d: "«La parte de la psicología científica que estudia la naturaleza y el funcionamiento de la conducta y de los procesos mentales». Investigación pura." },
            { t: "Psicología aplicada", d: "«Se ocupa de la funcionalidad de la conducta y de los procesos mentales en los distintos ambientes [...], incluyendo su dimensión patológica». Tres bloques: clínica, educativa y del trabajo." },
            { t: "Sinónimo: experimental", d: "Psicología básica es sinónimo de psicología experimental: usa el método experimental, con hincapié en los procesos psicológicos básicos." },
            { t: "Dorsch (1982)", n: true, d: "La psicología básica es la base de toda la psicología, como ciencia experimental independiente. Usa el método experimental." }
          ]},
          { t: "Procesos psicológicos básicos", n: true, d: "Representan la mayoría de los procesos mentales. Cada uno tiene una misión específica que permite desarrollar las actividades psicológicas.", c: [
            { t: "Activadores", n: true, d: "Motivación y emoción." },
            { t: "Cognitivos o superiores", n: true, d: "Aprendizaje, atención, memoria, percepción, pensamiento y lenguaje. Ojo: el aprendizaje es cognitivo." }
          ]}
        ]
      },
      linea: [
        { y: 1859, l: "1859", g: "Enfoques", t: "Darwin: El origen de las especies", d: "Charles Darwin (1809-1882): la selección natural, base del enfoque evolucionista (el manual cita la edición original de 1859)." },
        { y: 1890, l: "Finales s. XIX", g: "Definición", n: true, t: "William James define la psicología", d: "William James (1842-1910): «la ciencia de la vida mental, de sus fenómenos y de sus condiciones»: experiencias internas de la conciencia." },
        { y: 1900, l: "Finales s. XIX", g: "Enfoques", t: "Freud y el psicoanálisis", d: "Sigmund Freud (1856-1939), finales del s. XIX y comienzos del XX: la conducta surge de impulsos y conflictos inconscientes. Interpretación de los sueños." },
        { y: 1925, l: "1.ª mitad s. XX", g: "Definición", t: "Ciencia de la conducta", d: "Los conductistas: no se puede observar una sensación ni un pensamiento, pero sí los estímulos y la conducta manifiesta." },
        { y: 1955, l: "Años 50", g: "Enfoques", n: true, t: "Nace el humanismo", d: "Reacción al psicodinámico y al conductista. Carl R. Rogers (1902-1987) y Abraham H. Maslow (1908-1970)." },
        { y: 1961, l: "1961", g: "Ciencia", t: "Zimmy define la ciencia", d: "Conjunto organizado de conocimientos adquiridos con un método científico." },
        { y: 1965, l: "Años 60", g: "Definición", t: "Ciencia del comportamiento y de los procesos mentales", d: "Los psicólogos cognitivos recuperan el estudio de los procesos conscientes e inconscientes." },
        { y: 1970, l: "1970", g: "Definición", t: "Pinillos: conducta y conciencia", d: "Las dos dimensiones del comportamiento: la exterior y observable (conducta) y la interior y privada (conciencia)." },
        { y: 1981, l: "1981", g: "Enfoques", t: "Staats y Koch: no hay un enfoque único", d: "En psicología coexisten varias escuelas o enfoques a la vez." },
        { y: 1982, l: "1982", g: "Psicología básica", n: true, t: "Dorsch: la básica es la base de todo", d: "La psicología básica es la base de toda la psicología, como ciencia experimental independiente." },
        { y: 1992, l: "1992", g: "Ciencia", n: true, t: "Kelley: dos tipos de psicología", d: "La del sentido común y la científica." },
        { y: 1994, l: "1994", g: "Enfoques", t: "Popper: el psicoanálisis no es ciencia", d: "Sus afirmaciones no se pueden falsar." },
        { y: 2003, l: "2003", g: "Enfoques", t: "Michael Cole", d: "Enfoque sociocultural: la mediación a través de la cultura es la característica principal del pensamiento humano." },
        { y: 2015, l: "2015", g: "Enfoques", t: "Tooby y Cosmides, Medicus y Roudinesco", d: "Tooby y Cosmides y Medicus: psicología evolucionista actual. Roudinesco: el psicoanálisis sigue influyendo en la clínica." }
      ]
    },
    {
      n: 2,
      titulo: "La motivación como proceso psicológico básico",
      resumen: "Qué es la motivación y cómo se define y se mide, sus antecedentes filosóficos, fisiológicos y psicológicos, las cuatro dimensiones, los cuatro niveles de análisis y los paradigmas de investigación.",
      mapa: {
        t: "La motivación como proceso psicológico básico",
        d: "Capítulo 2 del manual. Es el tema con más preguntas oficiales en el banco (104). Lo que más cae: filósofos griegos, nomotético/ideográfico, estado y rasgo de Ferguson, paradigma correlacional y motivos primarios/secundarios.",
        c: [
          { t: "Qué es la motivación", c: [
            { t: "Idea cotidiana", d: "Se usa en sentido binario: motivado o desmotivado. Pero estar desmotivado es en realidad no querer hacer una conducta concreta: la motivación es un flujo permanente de la conducta que se puede encauzar de muchas maneras (Birch, Atkinson y Bongort, 1974). Marina (2011): quien posea la clave de la motivación poseerá la del comportamiento humano." },
            { t: "Proceso dinámico e interno", n: true, d: "Se refiere al deseo de cubrir una necesidad y nos activa o mueve a hacer unas conductas y no otras, según nuestros motivos (deseos, pulsiones, necesidades) en cada momento." },
            { t: "Finalidad (Fernández-Abascal)", n: true, d: "Fernández-Abascal et al. (2001, 2003): explicar cómo y por qué se inicia una conducta o se produce un cambio en la actividad. Explica el inicio (activación), el mantenimiento (persistencia), la dirección (direccionalidad), la intensidad (vigor) y la finalización de la conducta." },
            { t: "Etimología: movere", d: "Del latín movere, moverse. «Motivo» y «movimiento» comparten dos dimensiones: dirección e intensidad." },
            { t: "Constructo hipotético", n: true, d: "No es directamente observable: se infiere de la conducta y de los estímulos antecedentes y consecuentes (como la inteligencia). Vemos conductas motivadas, no motivos. Ejemplo: la niña que salta sobre la silla porque hay un ratón (miedo)." },
            { t: "E-R frente a E-O-R", n: true, d: "Los sucesos observables son estímulos (entrada) y respuestas (salida). La mayoría de los psicólogos de la motivación usan el modelo E-O-R, que acepta procesos mediadores no observables dentro del organismo." },
            { t: "Proceso adaptativo", n: true, d: "Su función fundamental es prepararnos para adaptarnos al medio y garantizar la supervivencia. En humanos se liga también a metas como la reproducción o la realización personal." },
            { t: "Motivación y motivo", d: "La motivación es el proceso, la causa de la conducta en general. El motivo es la causa concreta (el hambre es la motivación; estar a dieta, el motivo concreto)." },
            { t: "Motivos innatos y adquiridos", n: true, d: "Innatos o biológicos (primarios): ligados desde el nacimiento a la subsistencia del individuo y la especie (Palmero, 1997): hambre, sed, sueño, sexo, y también maternal, lucha, escape o refugio. Adquiridos o sociales (secundarios): aprendidos y ligados al crecimiento: logro, poder y afiliación; parecen exclusivos de los humanos." },
            { t: "Extrínseca e intrínseca", n: true, d: "Extrínseca: la actividad es un medio para un fin (el alumno atento para lograr un elogio). Intrínseca: por la propia satisfacción de hacerla (el cocinero que disfruta creando un plato)." },
            { t: "Motivación y cognición", d: "Se relaciona de dos maneras: interactúa con los demás procesos básicos (aprendizaje, atención, memoria…) y tiene sus propios determinantes cognitivos, que relacionan a la persona con su ambiente mediante el pensamiento." },
            { t: "Motivación y emoción", n: true, d: "Ambos son procesos activadores. Lograr metas produce emociones positivas y no lograrlas, negativas; las emociones actúan como refuerzos o castigos de la conducta motivada." },
            { t: "Motivación, proceso y conducta", d: "Motivación: el constructo hipotético que activa y dirige la conducta hacia un objetivo o meta (el miedo al ratón). Proceso motivacional: la secuencia dinámica de fases que explican cómo surge, se mantiene y se regula (subirse a la silla y saltar). Conducta motivada: su consecuencia o resultado (ponerse a salvo)." },
            { t: "Estado y rasgo (Ferguson)", n: true, d: "Ferguson (2000). Estado motivacional: proceso dinámico y transitorio, ligado a una situación concreta (ir a ver un partido). Rasgo motivacional: predisposición individual estable, como la personalidad (la persona melancólica, menos motivada para ir a bailar)." }
          ]},
          { t: "Cómo se define", c: [
            { t: "102 definiciones", d: "Kleinginna y Kleinginna (1981) recopilaron 102 definiciones distintas. Las conductistas: lo que incrementa o mantiene una respuesta a un estímulo. Las cognitivas: lo que más influye son pensamientos, creencias y emociones." },
            { t: "Locke y Latham (2004)", d: "Factores internos que impulsan y externos que actúan como incentivos. Afecta a tres aspectos de la acción: dirección (elección), intensidad (esfuerzo) y duración (persistencia)." },
            { t: "Ferguson (2010)", d: "La motivación conduce a la instigación, la persistencia, la energización y la dirección del comportamiento." },
            { t: "Definición del manual", n: true, d: "«El proceso adaptativo que energiza y dirige el comportamiento hacia un objetivo o meta de una actividad, a la que instiga y mantiene».", c: [
              { t: "Proceso adaptativo", d: "Más un proceso que un producto: no se observa, se infiere." },
              { t: "Fuerzas que inician y dirigen", d: "Describe las fuerzas internas y externas que inician, activan y dirigen la conducta." },
              { t: "Metas", d: "Implica objetivos que dan ímpetu y dirección, como incentivos o expectativas (representaciones cognitivas de un acontecimiento futuro)." },
              { t: "Actividad física o mental", d: "Física (esfuerzo, persistencia) y mental (planificar, organizar, decidir, resolver problemas)." },
              { t: "Instiga y mantiene", d: "Sostener la acción es más difícil que iniciarla: muchas metas son a largo plazo." }
            ]}
          ]},
          { t: "Cómo se mide", d: "Al ser un constructo, se mide a través de estímulos y respuestas. Toda medida debe tener fiabilidad (se puede replicar) y validez (mide lo que pretende medir).", c: [
            { t: "Por el estímulo", d: "Se crea una situación que induce motivación y se compara con un control. Erwin y Ferguson (1979): 12 universitarios; 6 sin comer 12 horas y 6 saciados; los hambrientos reconocieron mejor palabras premiadas con golosinas. VI: hambre; VD: ejecución." },
            { t: "Por la respuesta", d: "Se clasifica a los sujetos según sus respuestas (por ejemplo, rapidez al comer: rápidos = alta motivación, lentos = baja) y se comparan los grupos." },
            { t: "Estímulo-respuesta", n: true, d: "Underwood (1957): combina las ventajas de ambas, da más rigor y permite detectar variables extrañas. Bolles (1967): medir las horas de privación y el porcentaje de peso perdido permitía detectar animales enfermos." }
          ]},
          { t: "Antecedentes filosóficos", n: true, c: [
            { t: "Hedonismo griego", n: true, d: "Steers, Mowday y Shapiro (2004): los primeros intentos de entender la motivación vienen de los filósofos griegos, centrados en el hedonismo: buscar el placer y evitar el dolor." },
            { t: "Sócrates", n: true, d: "(470-399 a. C.) Usó el diálogo (la dialéctica) como mejor medio para motivar a sus discípulos a alcanzar la verdad por sí mismos." },
            { t: "Platón", n: true, d: "(427-347 a. C.) Mundo de los sentidos frente al mundo de las ideas. El alma, morada de la razón, existe antes que el cuerpo; aprender es recordar ideas innatas. Primacía de la razón sobre los sentidos." },
            { t: "Aristóteles", n: true, d: "(384-322 a. C.) El conocimiento viene de la experiencia: la mente es una «tabula rasa» al nacer. Origen de la controversia herencia-experiencia (hoy: la conducta es una combinación de ambas). También el animismo: el alma, con libre albedrío, existe en todos los seres vivos." },
            { t: "Determinismo y mecanicismo", n: true, d: "Desde el s. XVII: todo efecto tiene una causa. El mecanicismo ve a los animales como máquinas y se basa en dos principios: causalidad y leyes físicas universales. La psicología moderna prefirió el determinismo al animismo." },
            { t: "Descartes", d: "(1596-1650) Dualismo cartesiano: la conducta humana es fruto de un alma libre y racional (voluntad) y de procesos automáticos del cuerpo (instinto). Los animales son autómatas. Junto a las ideas innatas, base de la psicología del instinto." },
            { t: "Locke y el asociacionismo", d: "(1632-1704) Empirista: la experiencia sensorial es subjetiva (experimento de los tres recipientes de agua, 1690). Las ideas simples se asocian en complejas (alas + caballo = Pegaso). Base de la psicología del aprendizaje." },
            { t: "Kant", n: true, d: "(1724-1804) Razón y percepción determinan el conocimiento: constructivismo kantiano. Tres categorías: conocimiento (cognición), sentimiento (emoción) y «conación» (motivación)." },
            { t: "Comte y el positivismo", d: "(1798-1857) Solo vale el conocimiento del método científico (inductivo). Dualista: los animales actúan por instinto; los humanos, por experiencia e instinto." }
          ]},
          { t: "Antecedentes fisiológicos", c: [
            { t: "Nervios sensoriales y motores", d: "Galeno (129-199) los predijo; Bell (1774-1842) y Magendie (1783-1855) los demostraron experimentalmente. Permitió analizar la conducta entre estímulos y respuestas." },
            { t: "Ley de Müller", n: true, d: "Müller (1838), ley de la energía específica: cada sensación depende del receptor y del tipo de fibra excitada, no de la energía física. El sistema nervioso pasa a verse como activo y decodificador." },
            { t: "Refutación de Müller", n: true, d: "La neurofisiología actual muestra que una misma fibra recibe impulsos de hasta tres mil terminaciones y una neurona central, de muchas fibras; además existen áreas de proyección cortical." },
            { t: "Pinillos: tres momentos", n: true, d: "Pinillos (1970): aferencia (entrada), integración (elaboración central) y eferencia (salida hacia músculos y glándulas)." },
            { t: "Galvani", d: "(1789) La pata de rana: el impulso nervioso es eléctrico. Boring (1950): permitió estudiar el sistema nervioso con métodos experimentales." },
            { t: "Hipotálamo", n: true, d: "Su actividad se relaciona directamente con los cambios en varios estados motivacionales." },
            { t: "Reflexología rusa", n: true, d: "Sechenov, Reflejos del cerebro (1863): toda acción humana son cadenas de reflejos. Pavlov (Nobel; 1927): reflejos condicionados (cap. 6)." }
          ]},
          { t: "Antecedentes psicológicos", c: [
            { t: "William James", n: true, d: "(1890) Primer psicólogo preocupado por la motivación: la llamó «voluntad», que conjuga elección, toma de decisiones y pensamiento. Anticipó el valor de los procesos cognitivos." },
            { t: "Funcionalismo", d: "Estudia la mente en su adaptación al medio; inicia la experimentación animal. Woodworth (1918) introdujo el término «impulso» (energía acumulada, como una máquina)." },
            { t: "1920: «motivación»", d: "La psicología usa por primera vez el concepto de motivación: un evento interno no observable vinculado a eventos externos." },
            { t: "McDougall: instinto", n: true, d: "(1923) Usó «instinto» para todo, de forma exagerada (comer, sentarse a la mesa, coger la cuchara)." },
            { t: "Conductismo: incentivo", n: true, d: "Rechazó el instinto y estudió el aprendizaje. Dominó hasta los años 60. Motivación por incentivos: premios y castigos para aprender una respuesta." },
            { t: "Cognitivismo", n: true, d: "En el último cuarto del s. XX el estudio de la motivación disminuyó en favor de los procesos cognitivos. En el s. XXI se ha reavivado (aspectos neurofisiológicos, cognitivos, emocionales y socioculturales)." }
          ]},
          { t: "Cuatro dimensiones", n: true, d: "Petri y Govern (2004): toda teoría de la motivación se sitúa en cuatro dimensiones, por orden de importancia. No existe una única teoría general que la explique mejor que las demás.", c: [
            { t: "Nomotética-ideográfica", n: true, d: "La más importante. Nomotético: generalista, busca leyes generales para todos los seres vivos (cómo interviene el hipotálamo en animales y humanos). Ideográfico: diferencialista, qué distingue a los individuos (¿se motivan más los niños o las niñas en una escuela de Badajoz?). Hoy predomina el nomotético." },
            { t: "Innata-adquirida", d: "Instinto (McDougall, 1923) frente a aprendizaje. Las adquiridas predominaron gran parte del s. XX; etólogos y psicobiólogos siguen estudiando lo instintivo." },
            { t: "Interna-externa", n: true, d: "Origen de los motivos. Internos: necesidades del organismo (hambre). Externos: en el ambiente (logro, poder, afiliación; metas y relaciones sociales)." },
            { t: "Mecanicista-cognitiva", n: true, d: "Mecanicista: la conducta se activa de forma automática, sin conciencia (hambre por el azúcar en sangre); estudia necesidades internas y patrones innatos. Cognitiva: la interpretación de la información influye en la motivación (atribuir un fracaso a la dificultad o a la falta de capacidad); estudia motivación externa y motivos adquiridos." },
            { t: "Ejemplo (Petri, 1981)", d: "Teoría del instinto: nomotética, mecanicista, innata e interna. Teorías conductistas: nomotéticas, adquiridas, externas y mecanicistas." }
          ]},
          { t: "Cuatro niveles de análisis", n: true, c: [
            { t: "Fisiológico", n: true, d: "Cómo las estructuras cerebrales desencadenan la motivación. Sobre todo con animales: extirpación (hipotálamo), estimulación química y eléctrica (la más usada; Olds y Milner, 1954, ratas). EEG. Hoy, neuroimagen funcional (FSCR, PET, RMf, SPECT): las técnicas de neurociencia más usadas por ser poco invasivas." },
            { t: "Individual", d: "Factores que influyen en la conducta de un individuo al alterar sus condiciones. McClelland et al. (1949): logro inducido diciendo que habían fracasado. Bandura et al. (1961): agresión aprendida por observación." },
            { t: "Social", d: "Por qué las personas se comportan distinto en grupo. Asch (1952, 1965): conformidad social aun con decisiones erróneas." },
            { t: "Filosófico", d: "Argumentos filosóficos difíciles de probar. Freud: motivación negativa, la pulsión como tensión, pulsión de muerte. Humanistas (Rogers, 1961; Maslow, 1973): positiva, autorrealización. Debe rechazarse por no ser empírico." }
          ]},
          { t: "Paradigmas de investigación", n: true, d: "Pintrich y Schunk (2002): los tres más importantes son el experimental, el correlacional y el cualitativo.", c: [
            { t: "Experimental", n: true, d: "El investigador manipula una o más variables. Ratas privadas de comida 1, 8 o 24 horas corren hacia la comida: VI = horas de privación (depende del experimentador); VD = velocidad (depende del sujeto). Ventaja: relaciones causa-efecto. Inconveniente: alcance limitado, difícil y poco natural (laboratorio); hay que replicar." },
            { t: "Correlacional", n: true, d: "No manipula variables: busca la relación entre ellas (autopercepción de capacidad y motivación; introversión y motivación). Ventaja: aclara relaciones y orienta investigaciones. Inconveniente: no identifica causas y efectos." },
            { t: "Cualitativo", n: true, d: "Interpretativo: más intenso, descriptivo e interpretativo, sin procedimiento fijo. Útil para estructuras de grupo (sociogramas de afiliación en una empresa) o cuando no cabe experimentar ni correlacionar (anorexia). Pocos participantes: problemas de fiabilidad y representatividad; no generaliza. Credibilidad (Guba, 1983)." },
            { t: "Laboratorio y campo", n: true, d: "Laboratorio: más control de variables extrañas, menos generalización. Campo: menos control, más generalización a entornos reales. Las primeras investigaciones fueron de laboratorio con animales." }
          ]}
        ]
      },
      escalaDesde: 1580,
      linea: [
        { y: -470, l: "470 a. C.", g: "Filosofía", n: true, t: "Sócrates", d: "(470-399 a. C.) El diálogo (la dialéctica) como medio para motivar a alcanzar la verdad." },
        { y: -427, l: "427 a. C.", g: "Filosofía", n: true, t: "Platón", d: "(427-347 a. C., discípulo de Sócrates) Mundo de las ideas frente al de los sentidos; ideas innatas; primacía de la razón." },
        { y: -384, l: "384 a. C.", g: "Filosofía", n: true, t: "Aristóteles", d: "(384-322 a. C., discípulo de Platón) Tabula rasa: el conocimiento viene de la experiencia. Animismo." },
        { y: 129, l: "129", g: "Fisiología", t: "Galeno", d: "Claudio Galeno (129-199), médico griego: pronostica nervios sensoriales y motores independientes." },
        { y: 1600, l: "s. XVII", g: "Filosofía", n: true, t: "Determinismo y mecanicismo", d: "Todo efecto tiene una causa; los animales funcionan como máquinas." },
        { y: 1637, l: "1596-1650", g: "Filosofía", t: "Descartes: dualismo", d: "Alma libre y racional (voluntad) frente a cuerpo automático (instinto)." },
        { y: 1690, l: "1690", g: "Filosofía", t: "Locke", d: "John Locke (1632-1704), máximo representante de los empiristas ingleses: subjetividad de la experiencia sensorial y asociación de ideas (ideas simples y complejas, 1690)." },
        { y: 1781, l: "1724-1804", g: "Filosofía", n: true, t: "Kant: la conación", d: "Immanuel Kant (1724-1804). Constructivismo kantiano; conocimiento, sentimiento y conación (motivación)." },
        { y: 1789, l: "1789", g: "Fisiología", t: "Galvani", d: "Luigi Galvani (1737-1798), en 1789: el impulso nervioso es eléctrico (pata de rana decapitada)." },
        { y: 1811, l: "Principios s. XIX", g: "Fisiología", t: "Bell y Magendie", d: "Charles Bell (1774-1842) y François Magendie (1783-1855), de forma independiente: distinción entre nervios sensoriales y motores." },
        { y: 1830, l: "Principios s. XIX", g: "Filosofía", t: "Comte: positivismo", d: "Augusto Comte (1798-1857), fundador del positivismo: solo vale el conocimiento obtenido con el método científico." },
        { y: 1838, l: "1838", g: "Fisiología", n: true, t: "Müller: energía específica", d: "Johannes Müller (1801-1858): cada sensación depende del receptor y la fibra, no de la energía física. Hoy refutada." },
        { y: 1863, l: "1863", g: "Fisiología", n: true, t: "Sechenov: Reflejos del cerebro", d: "Reflexología rusa: toda acción son cadenas de reflejos." },
        { y: 1890, l: "1890", g: "Psicología", n: true, t: "William James: la voluntad", d: "Elección, toma de decisiones y pensamiento." },
        { y: 1918, l: "1918", g: "Psicología", t: "Woodworth: impulso", d: "Funcionalismo: energía acumulada que impulsa la conducta." },
        { y: 1920, l: "1920", g: "Psicología", t: "Aparece el concepto de motivación", d: "La psicología lo usa por primera vez." },
        { y: 1923, l: "1923", g: "Psicología", n: true, t: "McDougall: instinto", d: "Explica toda conducta con instintos." },
        { y: 1927, l: "1927", g: "Fisiología", t: "Pavlov", d: "Reflejos condicionados." },
        { y: 1949, l: "1949", g: "Investigación", t: "McClelland: motivo de logro", d: "Nivel individual: inducir logro diciendo que habían fracasado." },
        { y: 1952, l: "1952", g: "Investigación", t: "Asch: conformidad", d: "Nivel social." },
        { y: 1954, l: "1954", g: "Fisiología", n: true, t: "Olds y Milner", d: "Estimulación eléctrica del cerebro de ratas: más motivación." },
        { y: 1957, l: "1957", g: "Investigación", n: true, t: "Underwood: medida E-R", d: "Medición estímulo-respuesta, más rigurosa." },
        { y: 1961, l: "1961", g: "Investigación", t: "Bandura: agresión por imitación", d: "Nivel individual." },
        { y: 1967, l: "1967", g: "Investigación", t: "Bolles", d: "Horas de privación + pérdida de peso para definir el hambre." },
        { y: 1970, l: "1970", g: "Fisiología", n: true, t: "Pinillos: tres momentos", d: "Aferencia, integración y eferencia." },
        { y: 1979, l: "1979", g: "Investigación", t: "Erwin y Ferguson", d: "Medida por el estímulo: hambre y reconocimiento de palabras." },
        { y: 1981, l: "1981", g: "Definición", t: "Kleinginna y Kleinginna; Petri", d: "102 definiciones de motivación. Petri sitúa las teorías en las dimensiones." },
        { y: 1983, l: "1983", g: "Investigación", t: "Guba: credibilidad", d: "Criterio de seguridad del paradigma cualitativo." },
        { y: 1997, l: "1997", g: "Definición", t: "Palmero: motivos innatos", d: "Ligados a la subsistencia del individuo y la especie." },
        { y: 2000, l: "2000", g: "Definición", n: true, t: "Ferguson: estado y rasgo", d: "Estado: dinámico y transitorio. Rasgo: predisposición." },
        { y: 2002, l: "2001-2003", g: "Definición", n: true, t: "Fernández-Abascal; Pintrich y Schunk", d: "Finalidad de la psicología de la motivación. Tres paradigmas de investigación (2002)." },
        { y: 2004, l: "2004", g: "Definición", n: true, t: "Petri y Govern; Locke y Latham; Steers et al.", d: "Cuatro dimensiones. Dirección, intensidad y duración. Hedonismo griego." },
        { y: 2010, l: "2010", g: "Definición", t: "Ferguson", d: "Instigación, persistencia, energización y dirección." }
      ]
    },
    {
      n: 3,
      titulo: "El proceso motivacional",
      resumen: "Activación y dirección, los determinantes internos y externos de la motivación, el proceso motivacional según Reeve, Deckers, Fernández-Abascal y Palmero, y los componentes de la motivación.",
      mapa: {
        t: "El proceso motivacional",
        d: "Capítulo 3 del manual. Lo que más cae: Yerkes-Dodson (U invertida), los tres niveles de Lacey, Thayer (energética y tensa), Petri y Govern (características de la activación), los determinantes y los modelos de Deckers, Fernández-Abascal y Palmero.",
        c: [
          { t: "Introducción", c: [
            { t: "Fuente de energía", n: true, d: "La mayoría de autores admiten una fuerza que activa la conducta. La postura más extendida: la fuerza impulsora es específica en cada caso, cada conducta tiene su propia fuente de energía, y esa energía cumple también una función directiva (el hambre activa y dirige hacia la comida)." },
            { t: "Proceso adaptativo y dinámico", d: "Ligado a la supervivencia y al crecimiento personal. Objetivo: aumentar la probabilidad de adaptación del organismo a las variaciones del medio." },
            { t: "Ferguson (2000)", n: true, d: "La motivación es un proceso dinámico interno que energiza y dirige las tendencias de acción. Dinámico = cambio o variabilidad. La variabilidad se ve en la intensidad (activación: cuantitativa, fortaleza o debilidad) y en el tipo o calidad (dirección: cualitativa)." },
            { t: "Activación = cantidad", n: true, d: "Aspecto energético, cuantitativo o de intensidad (Duffy, 1962; Malmo, 1959; Thayer, 1970). Otros nombres: arousal, tensión dinamogénica (Courts, 1942), movilización de energía (Duffy, 1951)." },
            { t: "Dirección = calidad", n: true, d: "Variable cualitativa: hacia qué objetivo se dirige la acción. Dirección = forma selectiva en que se gasta la energía; activación = cantidad de esa energía." },
            { t: "Conductismo y cognitivismo", n: true, d: "Con el conductismo la motivación fue sobre todo función energizante (lo único observable). Con la psicología cognitiva, sobre todo aspecto direccional." }
          ]},
          { t: "Activación", c: [
            { t: "Qué es", n: true, d: "La característica energizante de la motivación. Responsable del inicio, mantenimiento, intensidad y finalización de la conducta motivada." },
            { t: "Lacey: tres niveles", n: true, d: "La activación se manifiesta a nivel electrocortical, fisiológico y motor." },
            { t: "Cannon (1929)", n: true, d: "Identificó la activación con los cambios fisiológicos del SNA. Función: preparar al organismo para actuar de forma adaptativa (movilizar recursos energéticos). Rama simpática: sube tasa cardiaca, presión y respiración (emociones y estados motivacionales). Rama parasimpática: las baja; conservación de la energía." },
            { t: "Petri y Govern (2005)", n: true, c: [
              { t: "1.ª: inicia la conducta", n: true, d: "Activa la conducta: la primera y principal característica. Un buen indicador es que se observe, pero la conducta activada no siempre es manifiesta (puede haber solo respuesta interna)." },
              { t: "2.ª: persistencia", n: true, d: "La persistencia o insistencia es un índice de motivación: a mayor activación, mayor persistencia." },
              { t: "3.ª: intensidad", d: "Fuerza o vigor. A mayor activación, mayor intensidad de la conducta. Interviene también el aprendizaje." }
            ]},
            { t: "Estudios: arousal", d: "Ferguson (2010): arousal = estado de alerta o vigilia en un momento dado. La activación va del sueño profundo a la máxima alerta. Alta activación (Horne, 1988): más alerta, más capacidad de respuesta y más excitación fisiológica." },
            { t: "Medidas fisiológicas", n: true, d: "Conductual: más amplitud, frecuencia y duración de respuestas. Fisiológica: más actividad del SNA. ECG (la tasa cardiaca aumenta con privación o miedo; Krantz y Falconer, 1995), actividad electrodermal (SCR, SPR), EMG, respiración, temperatura, etc. Del SNC: EEG." },
            { t: "Lacey (1967)", n: true, d: "Fraccionamiento direccional de respuestas: disociación entre respuestas fisiológicas y conductuales. Respuesta estereotipada: ante muchos estímulos, cada individuo tiene patrones fisiológicos estables y respuestas únicas." },
            { t: "Autoinforme", d: "Medidas de autoinforme para cuantificar el estado o rasgo de activación en humanos." },
            { t: "Thayer (1989, 1996)", n: true, d: "Activación energética: de máximo vigor a fatiga; ligada a pensamientos y sentimientos positivos. Activación tensa: de ansiedad o miedo a calma; ligada a situaciones negativas (amenaza, dolor)." },
            { t: "Activación y rendimiento", c: [
              { t: "Relación monotónica", d: "Al aumentar la activación aumentan la reactividad fisiológica y la actividad motora: relación directa monotónica (más motivación, mejor rendimiento). Con reactividad fisiológica, relación lineal. Brehm y Self: a mayor potencial de motivación, más energía dispuesta a movilizar." },
              { t: "Ley de Yerkes-Dodson (1908)", n: true, d: "Relación curvilínea en U invertida: hay un nivel óptimo intermedio; muy poca o mucha activación empeoran el rendimiento. El óptimo está inversamente relacionado con la dificultad de la tarea." },
              { t: "Hebb", n: true, d: "Su teoría de la activación coincide con Yerkes-Dodson (U invertida)." },
              { t: "Falta de unanimidad", d: "La mayoría de estudios no distinguió entre activación tensa y energética." },
              { t: "Necesaria, no suficiente", n: true, d: "La activación es condición necesaria pero no suficiente para la conducta motivada." }
            ]}
          ]},
          { t: "Dirección", c: [
            { t: "Qué es", n: true, d: "Sin dirección no se explica la conducta: hay que seleccionar objetos o metas. Es el aspecto cualitativo de acciones y tendencias. Es un índice fiable del estado motivacional." },
            { t: "Predicción", n: true, d: "Con una sola alternativa la dirección no es relevante (es fácil predecir). Con varias opciones es más difícil predecir la conducta y la dirección adquiere importancia." },
            { t: "Fernández-Abascal", n: true, d: "La direccionalidad abarca objetivos determinados genéticamente y metas típicas del comportamiento humano." },
            { t: "Palmero: dos variables", n: true, d: "La expectativa de consecución (proximidad o lejanía del objetivo) y el grado de atracción (más atractivo, más motivación)." }
          ]},
          { t: "Determinantes", d: "Los factores causantes de que se produzca la motivación. Pueden actuar solos o juntos.", c: [
            { t: "Internos", n: true, d: "Herencia, homeostasis, crecimiento personal y procesos cognitivos.", c: [
              { t: "Herencia", d: "El principal determinante interno. Enfoque instintivo: la energía se acumula y origina el estado motivado. Enfoque fisiológico: circuitos cerebrales vigilan el cuerpo y activan conductas. Ambos: un estímulo ambiental desencadena la motivación." },
              { t: "Homeostasis", d: "Nivel óptimo y equilibrio fisiológico; autorregulación. Los receptores vigilan y motivan cuando hay desequilibrio." },
              { t: "Crecimiento personal", d: "Impulso natural a desarrollarse, aprender, superar desafíos y alcanzar el máximo potencial físico, psicológico y emocional. Motivación de efecto o causalidad personal: necesidad de controlar o influir en el ambiente." },
              { t: "Procesos cognitivos", d: "Expectativas, atribuciones, autoeficacia, valor subjetivo de los objetivos y toma de decisiones; influyen en el tipo y la forma del comportamiento." }
            ]},
            { t: "Externos", n: true, d: "Aprendizaje, hedonismo e interacción social.", c: [
              { t: "Aprendizaje", d: "El principal determinante externo: muchas conductas motivadas se adquieren y mantienen por aprendizaje." },
              { t: "Hedonismo", n: true, d: "El más aceptado por los investigadores: acercarse al placer y evitar el dolor, por estímulos externos. No explica bien las conductas autodestructivas." },
              { t: "Interacción social", d: "La interacción entre personas tiene un efecto motivador." }
            ]},
            { t: "Por tipo de motivo", n: true, d: "Motivos innatos: herencia, homeostasis y hedonismo. Motivos adquiridos: aprendizaje, interacción social, crecimiento personal y procesos cognitivos." }
          ]},
          { t: "El proceso motivacional", c: [
            { t: "Reeve: cuatro fases", n: true, d: "1) Anticipación: expectativas de emergencia o satisfacción de un motivo. 2) Activación y dirección: un estímulo activa el motivo y lo dirige a un objetivo. 3) Conducta activa y retroalimentación del rendimiento. 4) Resultado: se sienten las consecuencias de la satisfacción." },
            { t: "Denominador común", n: true, d: "Es un proceso dinámico cuya función principal es aumentar la probabilidad de adaptación del organismo a su entorno." },
            { t: "Deckers", n: true, c: [
              { t: "1. Elección del motivo", d: "Depende de la intensidad del motivo, el atractivo de los incentivos, la probabilidad de éxito y el esfuerzo estimado." },
              { t: "2. Conducta instrumental", n: true, d: "Duración (persistencia: tiempo dedicado), frecuencia (nº de veces que se inicia la actividad) e intensidad (esfuerzo; relación directa con la motivación)." },
              { t: "3. Conducta consumatoria", n: true, d: "Finaliza la secuencia. Hay que mirar las propiedades físicas del objetivo (cantidad, calidad, valor), la conducta consumatoria y los sentimientos subjetivos. Después, la atribución causal decide si repetir o cambiar." }
            ]},
            { t: "Fernández-Abascal (2001)", n: true, c: [
              { t: "Inicio", d: "Comienza cuando los determinantes provocan las condiciones para que surja la intención de iniciar una conducta." },
              { t: "La intención", n: true, d: "El factor que más influye en la conducta. Determinada por la actitud hacia la conducta, las normas subjetivas (presión social percibida) y el control voluntario. Cuanto más fuerte, más probable la conducta." },
              { t: "Internos y externos", n: true, d: "Los determinantes internos tiran o arrastran; los externos dan fuerza o impulsan." },
              { t: "Retroalimentación", n: true, d: "El proceso se autorregula con un sistema de retroalimentación que actúa sobre el entorno según la información del progreso." },
              { t: "Activación y dirección", d: "Activación: inicio, mantenimiento y finalización. Dirección: tendencia a acercarse o evitar un objetivo." }
            ]},
            { t: "Palmero", n: true, c: [
              { t: "1.er momento: decisión", n: true, d: "1) Aparece el estímulo: externo (deseo) o interno (necesidad); puede no estar presente (alucinación). 2) Percepción consciente o no consciente. 3) Evaluación y valoración. 4) Decisión y elección (valor y expectativa). 5) Conducta motivada (ensayo-error)." },
              { t: "Activación y dirección", n: true, d: "La activación empieza al detectar la necesidad y se vuelve específica al elegir objetivo. La dirección empieza con la evaluación y valoración: elige el objetivo y las conductas." },
              { t: "2.º momento: control del resultado", n: true, d: "Verificación de la congruencia (balance entre lo que hace y el objetivo), atribución de causas y generalización de resultados." }
            ]}
          ]},
          { t: "Componentes", n: true, d: "Biológicos, aprendidos y cognitivos. Las teorías explican la conducta desde la biología, el aprendizaje o la cognición. No hay una única teoría general." }
        ]
      },
      linea: [
        { y: 1908, l: "1908", g: "Activación", n: true, t: "Ley de Yerkes-Dodson", d: "U invertida entre activación y rendimiento; el óptimo depende inversamente de la dificultad de la tarea." },
        { y: 1929, l: "1929", g: "Activación", n: true, t: "Cannon: activación del SNA", d: "Simpático (movilizar energía) y parasimpático (conservarla)." },
        { y: 1942, l: "1942", g: "Activación", t: "Courts: tensión dinamogénica", d: "Otro nombre del aspecto energético." },
        { y: 1951, l: "1951", g: "Activación", t: "Duffy: movilización de energía", d: "Durante el conductismo, la motivación como función energizante (Duffy, 1951; Malmo, 1957)." },
        { y: 1955, l: "1955", g: "Activación", n: true, t: "Hebb: teoría de la activación", d: "Coincide con Yerkes-Dodson en la U invertida." },
        { y: 1962, l: "1959-1962", g: "Activación", t: "Malmo y Duffy: «activación»", d: "El término genérico para el aspecto energético (Malmo, 1959; Duffy, 1962; Thayer, 1970)." },
        { y: 1967, l: "1967", g: "Activación", n: true, t: "Lacey: fraccionamiento direccional", d: "Disociación entre respuestas fisiológicas y conductuales. Tres niveles: electrocortical, fisiológico y motor." },
        { y: 1988, l: "1988", g: "Activación", t: "Horne", d: "Alta activación: más alerta, más capacidad de respuesta y más excitación fisiológica." },
        { y: 1989, l: "1989", g: "Activación", n: true, t: "Thayer: energética y tensa", d: "Dos estados de activación (1989; desarrollado en 1996). Brehm y Self (1989): intensidad de la motivación." },
        { y: 1995, l: "1995", g: "Activación", t: "Krantz y Falconer", d: "Los cambios cardiovasculares se deben a más simpático o menos parasimpático." },
        { y: 2000, l: "2000", g: "Proceso", n: true, t: "Ferguson", d: "Proceso dinámico interno que energiza y dirige; intensidad y dirección." },
        { y: 2001, l: "2001", g: "Proceso", n: true, t: "Fernández-Abascal: la intención", d: "El factor que más influye; actitud, normas subjetivas y control voluntario." },
        { y: 2005, l: "2005", g: "Activación", n: true, t: "Petri y Govern", d: "Tres características de la activación: inicia, persistencia e intensidad." },
        { y: 2010, l: "2010", g: "Activación", t: "Ferguson: arousal", d: "Arousal = estado de alerta o vigilia en un momento dado." }
      ]
    },
    {
      n: 4,
      titulo: "Los motivos innatos",
      resumen: "Qué son los motivos innatos y sus criterios, y los cuatro más estudiados: hambre, sed, sueño y sexo, con sus bases fisiológicas, el papel del aprendizaje y de los factores sociales.",
      mapa: {
        t: "Los motivos innatos",
        d: "Capítulo 4 del manual. Lo que más cae: criterios de Madsen, características comunes (propositivas), glucostática/lipostática, hipotálamo lateral, saciedad sensorial específica, sed volémica y osmótica, fases y tipos de sueño, privación de sueño (rebote) y efectos organizador y activador de las hormonas.",
        c: [
          { t: "Introducción", c: [
            { t: "Motivo", d: "«Una fuerza interna impulsora (necesidad o deseo específico) que activa el organismo y dirige sus acciones hacia una meta». Identificar y explicar los motivos fue una pretensión inicial y fundamental." },
            { t: "Innatos y adquiridos", n: true, d: "Innatos (biológicos, primarios): desde el nacimiento, ligados a la subsistencia del individuo y la especie; comunes a todas las especies. Adquiridos: aprendidos. Los innatos se explican sobre todo por la homeostasis." },
            { t: "Homeostasis", n: true, d: "El organismo se autorregula para mantener el equilibrio del medio interno. Actúa por feedback negativo (retroalimentación negativa): una desviación en una dirección provoca una reacción en la contraria." },
            { t: "Madsen (1973): criterios", n: true, d: "Fisiológico (base orgánica), comparativo-psicológico (actos universales), de señal (fijados por señales innatas) y de supervivencia (relevantes para conservar la vida)." },
            { t: "Los cuatro más estudiados", d: "Hambre, sed, sueño y sexo. Para Deckers, imprescindibles para la supervivencia del individuo y/o la especie." }
          ]},
          { t: "Aspectos comunes", n: true, d: "Hambre, sed y sueño son regulatorios; el sexo no (no hay mecanismos homeostáticos a corto plazo). Las cuatro conductas son propositivas (buscan objetivos), persistentes, espontáneas (pueden iniciarse sin estímulos discriminativos), no reflejas, moduladas por múltiples factores y orientadas a objetivos concretos." },
          { t: "Hambre", c: [
            { t: "Qué es", d: "Común a humanos y animales. Ligado a la supervivencia. Regula el aporte energético y nutritivo. Controlan la conducta de comer las señales de hambre y de saciedad." },
            { t: "Privación de comida", d: "La variable más usada para motivar en laboratorio. Antecedentes: Pavlov (clásico), Thorndike y Skinner (operante)." },
            { t: "Alimentación", d: "Objetivo: energía para funciones vitales, reparación del desgaste y crecimiento. Etapas: captura, digestión y distribución por tejidos. Salivación, jugos gástricos e insulina: respuestas preparatorias para absorber nutrientes." },
            { t: "Glucostática y lipostática", n: true, d: "Glucostática (Mayer): regulación a corto plazo. Lipostática: a largo plazo. Señales como la insulina llegan al cerebro y afectan al apetito." },
            { t: "Grelina", n: true, d: "Mithieux (2016): la segrega el estómago antes de las comidas habituales y aumenta el apetito." },
            { t: "Hipotálamo", n: true, d: "El cerebro controla el estado interno a través del hipotálamo. Hipotálamo lateral (HL): induce hambre; su lesión suprime la conducta de comer (afagia); ayuda a mantener el peso en el punto de ajuste. Ventromedial (HVM): deprime el hambre; su lesión causa hiperfagia y obesidad y altera la palatabilidad. Hoy, un tercer centro: núcleo paraventricular (NPV)." },
            { t: "Leptina", n: true, d: "Hormona del tejido adiposo; indica las reservas energéticas y modula el gasto. Misión: adaptar el cuerpo a los estados de hambre." },
            { t: "Aprendizaje", n: true, d: "Preferencias aprendidas por las consecuencias de comer. Aversión condicionada al sabor: rechazo a un sabor emparejado con malestar, aun con intervalo largo. Valor adaptativo: evitar tóxicos. Papel decisivo del aprendizaje temprano." },
            { t: "Estímulo y cultura", n: true, d: "Palatabilidad: valor hedónico (olor, aspecto, sabor, textura, temperatura); estimula el apetito. Variedad y cantidad aumentan la ingesta. Saciedad sensorial específica: se come menos con un solo alimento (reduce su valor motivacional); responde a la necesidad de tomar distintos nutrientes. Factores sociales y culturales: horarios, forma de cocinar." }
          ]},
          { t: "Sed", c: [
            { t: "Qué es", n: true, d: "Sed primaria o biológica: cuando disminuye el volumen o la concentración de los fluidos corporales. Estado motivacional: conciencia de reponer el déficit de agua. En laboratorio: privación de líquido." },
            { t: "Balance hídrico", d: "Ganancias: agua ingerida y metabólica (de grasas y carbohidratos). Pérdidas: evaporación (respiración), transpiración (sudor) y secreción (heces, orina). Interviene también el sodio, en el líquido extracelular." },
            { t: "Compartimentos", d: "Intracelular y extracelular (intersticial, intravascular o plasma y cefalorraquídeo), separados por barreras semipermeables. Normalmente el intersticial es isotónico (Carlson, 2002)." },
            { t: "Hipertonía e hipotonía", d: "Si el líquido extracelular es hipertónico, el agua sale de las células; si es hipotónico, entra. Hay un punto de ajuste que regula la ingesta de agua." },
            { t: "Volémica y osmótica", n: true, d: "Sed volémica: disminuye el volumen intravascular (hipovolemia); se pierde agua y sodio, por eso hay apetito de sal. Sed osmótica: aumenta la concentración del líquido intersticial y se reduce el volumen intracelular (deshidratación)." },
            { t: "Riñones y hormonas", n: true, d: "Aldosterona (suprarrenales) y vasopresina (neurohipófisis). Aldosterona: si es baja, el sodio se va en la orina; si es alta, se retiene en los riñones. La vasopresina no se segrega cuando hay mucha agua." },
            { t: "Saciedad", d: "De líquidos: receptores en hígado e intestino delgado. De sodio: receptores en los riñones. La ingesta espontánea ocurre sin déficit; la median el aprendizaje, lo social y las características del líquido (sabor)." }
          ]},
          { t: "Sueño", c: [
            { t: "Qué es", n: true, d: "Motivo innato; proceso activo que restaura el desgaste fisiológico y psíquico. Dos factores: ritmos circadianos y tiempo sin dormir (proceso homeostático)." },
            { t: "Cinco fases", n: true, d: "I, II, III, IV y MOR. Criterios: EEG (el más usado), electrooculograma, tono muscular y respiración.", c: [
              { t: "Fase I", n: true, d: "Ondas theta de baja amplitud (3,5-7,5 Hz). Transición vigilia-sueño. Responde con respuestas verbales; movimientos oculares lentos. Poco reparador." },
              { t: "Fase II", n: true, d: "Disminuye el ritmo del EEG; husos del sueño (12-14 Hz) y complejos K. El SN bloquea la entrada sensorial; sin movimientos oculares." },
              { t: "Fases III y IV", d: "III: ondas delta. IV: mayor profundidad." },
              { t: "MOR (REM)", d: "Movimientos oculares rápidos, respiración irregular, ritmo cardiaco alto; ondas beta y theta." }
            ]},
            { t: "Lento y paradójico", n: true, d: "Lento (NMOR): ojos quietos o lentos, EEG sincronizado, tono moderado, parasimpático, ensoñaciones racionales. Paradójico (MOR): movimientos rápidos, EEG desincronizado, sin tono muscular, simpático, activa la amígdala, ensoñaciones perceptuales y emocionales." },
            { t: "Hobson y Maquet", d: "Hobson: sueños MOR visuales, extraños, delirantes, sin autocrítica, discontinuos, muy emocionales, sin control voluntario. Maquet et al. (1996): en MOR se activa la amígdala y el sistema límbico (memoria emocional)." },
            { t: "Funciones", d: "Restauradora y de supervivencia y adaptación (quedarse inmóvil ante depredadores). El sueño favorece el recuerdo de los elementos emocionales negativos, no de los neutros." },
            { t: "Privación total", n: true, d: "24 h: sueño imperioso, fatiga, ojos secos. 2-5 días: alteraciones visuales, sueños en vigilia, problemas de lectura y escritura. 5 días: más sueños en vigilia, aparente recuperación de la fatiga, alucinaciones. Cognitivo: más tiempo de reacción, déficit psicomotor, cálculo más lento." },
            { t: "Privación selectiva", n: true, d: "Ruido que saca de la fase sin despertar. Fase IV y MOR: fenómeno de rebote. MOR además: menos acceso a recuerdos emocionales, peor retención y, tras 3 días, entrada directa en MOR." },
            { t: "Stickgold (2015)", d: "No dormir afecta al SNC (apetito, emociones, memoria), al sistema inmunitario y al endocrino (menos sensibilidad a la insulina: riesgo de obesidad). Palmero et al. (2008) y Wagner y Diekelmann (2012): función adaptativa y de reestructuración." }
          ]},
          { t: "Sexo", c: [
            { t: "Qué es", n: true, d: "Motivo innato, no regulatorio, vital para la supervivencia de la especie. Estudiado en ratas: controlado por hormonas y ligado al ciclo de la hembra. Al subir en la escala filogenética, menos dependencia hormonal. Es un reforzador muy potente." },
            { t: "Efectos de las hormonas", n: true, d: "Organizador: prenatal e irreversible. Activador: en el organismo maduro, reversible y temporal; es el relevante para la motivación." },
            { t: "Estructuras", d: "Hipotálamo. La conducta consumatoria depende de la médula espinal, aunque el cerebro influye en los reflejos." },
            { t: "Aprendizaje y cultura", d: "En humanos la median valores, hábitos y preferencias aprendidas. Condicionamiento sexual clásico y preferencia condicionada de lugar en animales. Los factores sociales y culturales determinan qué conductas se aprueban." }
          ]}
        ]
      },
      linea: [
        { y: 1902, l: "Principios s. XX", g: "Hambre", t: "Pavlov, Thorndike y Skinner", d: "La privación de comida como motivación experimental." },
        { y: 1955, l: "1955", g: "Hambre", n: true, t: "Mayer: hipótesis glucostática", d: "La señal del hambre es la bajada de glucosa en sangre. Regulación a corto plazo de la alimentación." },
        { y: 1973, l: "1973", g: "Motivos", n: true, t: "Madsen: cuatro criterios", d: "Fisiológico, comparativo-psicológico, de señal y de supervivencia." },
        { y: 1996, l: "1996", g: "Sueño", t: "Maquet et al.", d: "En sueño MOR se activan la amígdala y el sistema límbico." },
        { y: 2002, l: "2002", g: "Sed", t: "Carlson", d: "El líquido intersticial es isotónico respecto al intracelular." },
        { y: 2005, l: "2005", g: "Motivos", t: "Aguado: homeostasis", d: "Los mecanismos autorreguladores actúan por feedback negativo." },
        { y: 2008, l: "2008", g: "Sueño", t: "Palmero et al.", d: "El sueño recupera y estabiliza las potencialidades físicas y mentales." },
        { y: 2012, l: "2012", g: "Sueño", t: "Wagner y Diekelmann", d: "Dormir poco es una estrategia errónea." },
        { y: 2015, l: "2015", g: "Sueño", t: "Stickgold", d: "Efectos de la privación de sueño en SNC, sistema inmunitario y endocrino." },
        { y: 2016, l: "2016", g: "Hambre", n: true, t: "Mithieux: grelina", d: "El estómago la segrega antes de las comidas y aumenta el apetito." }
      ]
    },
    {
      n: 5,
      titulo: "Los motivos adquiridos",
      resumen: "Qué son los motivos adquiridos, las teorías de necesidades (Maslow, Alderfer, McClelland) y los motivos de logro, afiliación e intimidad, poder y autorrealización.",
      mapa: {
        t: "Los motivos adquiridos",
        d: "Capítulo 5 del manual. Lo que más cae: pirámide de Maslow, ERC de Alderfer, las tres necesidades de McClelland, Atkinson, estilos de logro, intimidad de McAdams, etapas de Franken, líderes de Chóliz y relaciones del poder con la agresión y con otros motivos.",
        c: [
          { t: "Introducción", c: [
            { t: "Qué son", n: true, d: "Motivaciones que, tras un aprendizaje, se relacionan con el crecimiento personal. Origen social; determinadas por el ambiente y la cultura. También llamadas sociales o secundarias. Hay una necesidad que impulsa a conseguir algo que no se tiene o mantener lo que se tiene." },
            { t: "Los principales", n: true, d: "Logro, afiliación y poder." },
            { t: "Tres niveles", d: "Necesidades biológicas, psicológicas y sociales. Nivel biológico: supervivencia. Psicológico: relación de los objetos con las necesidades. Social: conciencia social y cultura; ahí está la diferencia cualitativa entre psiquismo animal y humano. La motivación humana es principalmente social." }
          ]},
          { t: "Teorías de necesidades", c: [
            { t: "Maslow", n: true, c: [
              { t: "Pirámide", n: true, d: "Jerarquía ascendente según su importancia para la supervivencia y su capacidad motivadora: fisiológicas (primera prioridad), seguridad, sociales (afiliación), estima («del ego»: factores internos y externos) y autorrealización." },
              { t: "Orden inferior y superior", n: true, d: "Inferior: fisiológicas y de seguridad. Superior: sociales, estima y autorrealización." },
              { t: "Pirámide rectificada (1970)", n: true, d: "Añadió necesidades estéticas, cognitivas y de autotrascendencia (contribuir a la humanidad)." },
              { t: "Valoración", d: "Se usó en psicología clínica y forma parte del paradigma educativo humanista. No hay respaldo para la organización jerárquica propuesta." }
            ]},
            { t: "Alderfer: ERC", n: true, d: "Remodeló a Maslow. Existencia (fisiológicas y seguridad), Relación (afiliación y estima externa) y Crecimiento (estima interna y autorrealización). Pueden actuar varias a la vez y en otro orden: evitó la jerarquía estricta. No funciona en todas las culturas." },
            { t: "McClelland", n: true, d: "Tres necesidades dominantes: logro (sobresalir y triunfar), afiliación (relaciones amistosas) y poder (influir y controlar). Todos las tenemos en distinto grado, y condicionan cómo actuamos." }
          ]},
          { t: "Logro", c: [
            { t: "Definición", n: true, d: "McClelland: afán por lograr un estándar o norma de excelencia. McClelland (1961): impulso de superación en situaciones de rendimiento. McClelland et al. (1985): hacer las cosas lo mejor posible por la propia satisfacción. Chóliz (2004): buscar el éxito y evitar el fracaso cuando se evalúa el desempeño. Heckhausen: demostrar la capacidad ante lo difícil." },
            { t: "Murray", n: true, d: "El primero en hablar de necesidad de logro: hacer algo difícil, dominar, superar obstáculos, rivalizar. La concibió como necesidad generalizada. Creó el TAT (Test de Apercepción Temática)." },
            { t: "McClelland", n: true, d: "Su aportación clave: la conducta dirigida a la meta. Se aprende en la infancia por las prácticas de socialización: entrenamiento temprano en la independencia, nivel de aspiración de los padres y autoestima que transmiten. Correlación positiva con el desarrollo económico de los países; programas de entrenamiento con Winter." },
            { t: "Atkinson (1964)", n: true, d: "Modelo de expectativa-valor, teoría matemática: T = Ps x Is (expectativas de éxito por valor del incentivo). A mayor necesidad de logro, menos atracción por las tareas extremas; solo demostró la preferencia por la dificultad intermedia. Conflicto entre esperanza de éxito (orgullo) y temor al fracaso (vergüenza). El orgullo se relaciona inversamente con la dificultad subjetiva. Quien busca el éxito prefiere tareas intermedias; quien teme el fracaso, muy fáciles o muy difíciles." },
            { t: "Adquisición", n: true, d: "Winterbottom: enseñar independencia pronto aumenta el logro. McClelland et al. (1972): se adquiere en la infancia y es estable. Chóliz: entre los 3 y 4 años, en la familia. Mateos y Arana: al entrar en la escuela. La mayoría: primera infancia, entrenamiento en la independencia." },
            { t: "Estilos de logro", n: true, d: "Lipman-Blumen, Handley-Isaksen y Leavitt (1983). Directo: por sus propios medios (intrínseco, competitivo y orientado al poder). Instrumental: manipulando a otros (personal, social y basado en la confianza). Relacional: a partir de la relación con otros (colaboración, contribución y vicario)." },
            { t: "Personalidad", d: "Morán y Menezes (2016): neuroticismo, extraversión, apertura, amabilidad y responsabilidad. Komarraju y Karau (2005): responsabilidad, neuroticismo y apertura." }
          ]},
          { t: "Afiliación e intimidad", c: [
            { t: "Definiciones", n: true, d: "Palmero: tendencia a asociarse, buscar contacto y formar grupos estables. Reeve: establecer, mantener o restaurar una relación afectiva positiva. McAdams: afiliación = necesidad de aprobación, aceptación y seguridad; intimidad = disposición a un intercambio cálido, cercano y comunicativo." },
            { t: "Diferencias", n: true, d: "Afiliación: surge de la privación de interacción social; a menudo deseo de no estar solo y miedo al rechazo. Intimidad: relación cálida sin miedos; las personas con alta intimidad mantienen más contacto visual y sonríen más." },
            { t: "Adquisición", n: true, d: "Desde el nacimiento, con la conducta de apego (aprendida por condicionamiento clásico). Los padres fomentan relaciones; en la adolescencia el grupo de iguales es necesario. Es imprescindible para entender cómo se forman los grupos." }
          ]},
          { t: "Poder", c: [
            { t: "Definiciones", n: true, d: "Interés por controlar la conducta de otros. Murray lo mencionó primero, con dos acepciones: miedo a perder o sufrir el poder, y atracción hacia el poder. Winter (1973): preocupación por influir en los demás (no correlaciona con logro ni afiliación). De Santamaría: deseo de controlar los medios para influir." },
            { t: "McClelland", n: true, d: "Funciones energizante, orientadora y selectiva. Poder personal (dominar, controlar, imponer) y poder socializado (influir para el bien del grupo). Correlato fisiológico (McClelland, Maddocks y McAdams, 1985): activación crónica del simpático, presión alta y catecolaminas." },
            { t: "Adquisición", n: true, d: "Se aprende: empieza en la familia y después en la escuela. Franken (2002): etapas de adquisición (metas materiales), autonomía, asertividad (configura el liderazgo; control de la ira) y pertenencia." },
            { t: "Liderazgo", n: true, d: "Chóliz: líder socioemocional (clima de armonía) y líder de tarea (que las actividades se hagan bien). Reeve: el motivo de liderazgo es una variante del de poder: alto poder, baja afiliación y alta inhibición de actividad. Así son muchos políticos y directivos." },
            { t: "Agresión", n: true, d: "Relación comprobada. Boyatzis: más impulsos agresivos, agresión verbal y negociación explotadora. Mason y Blankenship (1987): los varones con alto poder, ante el estrés, abusan de su pareja. El poder correlaciona débil y negativamente con la afiliación y no significativamente con el logro." }
          ]},
          { t: "Autorrealización", n: true, d: "Maslow: el motivo más elevado; «la realización de las potencialidades de la persona, para llegar a ser todo lo que uno puede». Goldstein: el único motivo real del organismo. Es difícil de describir. Incluye creatividad, altruismo, verdad, belleza, justicia. El nivel máximo es la trascendencia." }
        ]
      },
      linea: [
        { y: 1938, l: "1938", g: "Logro", n: true, t: "Murray: necesidad de logro y TAT", d: "Pionero (años 30): primero en hablar de «necesidad de logro» y de poder." },
        { y: 1943, l: "1943", g: "Necesidades", n: true, t: "Maslow: pirámide de necesidades", d: "Fisiológicas, seguridad, sociales, estima y autorrealización." },
        { y: 1953, l: "1953", g: "Logro", t: "McClelland, Atkinson, Clark y Lowell", d: "«The achievement motive»." },
        { y: 1961, l: "1961", g: "Logro", n: true, t: "McClelland: logro y economía", d: "Impulso de superación; correlación con el desarrollo económico." },
        { y: 1964, l: "1964", g: "Logro", n: true, t: "Atkinson: modelo de expectativa-valor", d: "T = Ps x Is. Esperanza de éxito frente a temor al fracaso." },
        { y: 1969, l: "1969", g: "Logro", t: "McClelland y Winter", d: "Programas de entrenamiento en motivación de logro." },
        { y: 1970, l: "1970", g: "Necesidades", n: true, t: "Maslow: pirámide rectificada", d: "Estéticas, cognitivas y autotrascendencia." },
        { y: 1972, l: "1972", g: "Necesidades", n: true, t: "Alderfer: teoría ERC", d: "Clayton Alderfer (Univ. de Yale) remodela la pirámide de Maslow: existencia, relación y crecimiento." },
        { y: 1973, l: "1973", g: "Poder", n: true, t: "Winter: influir en los demás", d: "Y Boyatzis (1973) sobre la afiliación como rechazo." },
        { y: 1980, l: "1980", g: "Afiliación", n: true, t: "McAdams: afiliación e intimidad", d: "Aprobación, aceptación y seguridad; intercambio cálido." },
        { y: 1983, l: "1983", g: "Logro", n: true, t: "Lipman-Blumen et al.: estilos", d: "Directo, instrumental y relacional." },
        { y: 1985, l: "1985", g: "Poder", t: "McClelland, Maddocks y McAdams", d: "Alto poder: activación crónica del simpático." },
        { y: 1987, l: "1987", g: "Poder", n: true, t: "Mason y Blankenship", d: "Varones con alto poder abusan de su pareja ante el estrés." },
        { y: 2002, l: "2002", g: "Poder", n: true, t: "Franken: cuatro etapas", d: "Adquisición, autonomía, asertividad y pertenencia." },
        { y: 2004, l: "2004", g: "Logro", t: "Chóliz", d: "Logro: buscar el éxito y evitar el fracaso; dos tipos de líder." },
        { y: 2005, l: "2005", g: "Logro", t: "Komarraju y Karau", d: "Logro y personalidad: responsabilidad, neuroticismo y apertura." },
        { y: 2016, l: "2016", g: "Logro", t: "Morán y Menezes", d: "Logro y los cinco grandes factores." }
      ]
    },
    // Temas 6-10: manual de 2019 + conocimientos mínimos + exámenes. Pendientes de contrastar con el manual nuevo (2026).
    {
      n: 6,
      titulo: "Motivación y conducta adaptativa",
      resumen: "La motivación desde la biología (Lamarck, Darwin, etología), del instinto al motivo (McDougall, Freud, conductismo) y su papel en el aprendizaje (Pavlov, Thorndike, Skinner, Hull y la devaluación del reforzador). Pendiente de contrastar con el manual de 2026.",
      mapa: {
        t: "Motivación y conducta adaptativa",
        d: "Capítulo 6 del manual (2019). Pendiente de contrastar con el manual nuevo (2026). Lo que más cae: Lamarck y Darwin, patrón de acción modal, troquelado, pulsión de Freud, Pavlov, Thorndike, Skinner y Hull.",
        c: [
          { t: "Introducción", c: [
            { t: "Función", n: true, d: "Energizadora para satisfacer necesidades fisiológicas básicas; fin último: asegurar la supervivencia." },
            { t: "Y el aprendizaje", n: true, d: "La motivación es responsable de lo que se aprende y se ejecuta." }
          ]},
          { t: "Evolucionismo", c: [
            { t: "Fijismo", d: "Las especies siempre iguales; el hombre con «alma». En el s. XVIII, origen natural y no divino." },
            { t: "Lamarck", n: true, d: "Herencia de caracteres adquiridos. Factores ecológicos y genéticos. Principio de la perfección (mecanismo motivador). Uso y desuso: la necesidad crea el órgano." },
            { t: "Darwin", n: true, d: "Selección natural del más apto. Continuidad de las formas de vida; hay que adaptarse. Lucha por la supervivencia, variaciones al azar. Lo instintivo es lo más elemental." },
            { t: "Hoy", n: true, d: "La selección natural puede actuar a corto plazo. Algunas conductas motivadas podrían estar determinadas genéticamente." }
          ]},
          { t: "Etología", c: [
            { t: "Filogenia y ontogenia", n: true, d: "Cambios de la especie frente a cambios del individuo." },
            { t: "Lorenz", n: true, d: "Cambia «innato» por «origen del patrón» (adaptación filogenética). Aísla al animal." },
            { t: "Patrón de acción modal", n: true, d: "Instinto común a la especie que, una vez desencadenado, se completa. Estímulo índice, MDI, respuesta consumatoria, modelo de energía.", c: [
              { t: "Acciones en vacío", n: true, d: "Se ejecuta sin el estímulo índice." },
              { t: "Frente al reflejo", n: true, d: "Motivado; no se condiciona; puede ser espontáneo." }
            ]},
            { t: "Troquelado", n: true, d: "Impronta: seguir a la primera figura al nacer, en el periodo crítico. Si desaparece: miedo y búsqueda. También impronta sexual y alimentaria." }
          ]},
          { t: "Del instinto al motivo", c: [
            { t: "McDougall", n: true, d: "Instintos como fuentes irracionales y apremiantes; base subjetiva de llegar a una meta. Unos 6.000 instintos: explicación circular." },
            { t: "Freud: la pulsión", n: true, d: "Fuente, esfuerzo, meta (acabar con la tensión) y objeto. Vida y muerte. Sistema hidráulico. Motivaciones inconscientes." },
            { t: "Conductismo", d: "Análisis científico con variables objetivas y manipulables; impulsos ligados a necesidades biológicas." }
          ]},
          { t: "Condicionamiento clásico", c: [
            { t: "Pavlov", n: true, d: "Modelo E-E por contigüidad. EI = polvo de carne. La RC es menos intensa que la RI." },
            { t: "Tipos", n: true, d: "Apetitivo y de defensa; inhibitorio (señal de ausencia del EI); de segundo orden." },
            { t: "Fuerza del EC (Reeve)", n: true, d: "Número, consistencia, que destaque, intensidad e intervalo óptimo." },
            { t: "Propiedades motivacionales", n: true, d: "Respuesta emocional condicionada, seguimiento de señales, aversión al sabor (un solo ensayo, intervalo largo)." }
          ]},
          { t: "Modelo E-R", c: [
            { t: "Thorndike", n: true, d: "Caja problema, ley del efecto; el impulso energiza, orienta y selecciona." },
            { t: "Skinner", n: true, d: "Condicionamiento operante: el sujeto opera sobre el ambiente; contingencia. Ley del refuerzo." },
            { t: "Reforzadores", n: true, d: "Primarios (innatos) y secundarios (por condicionamiento clásico): magnitud, emparejamientos, tiempo." }
          ]},
          { t: "Función activadora: Hull", c: [
            { t: "Reducción del impulso", n: true, d: "Lo que reduce una necesidad biológica se aprende." },
            { t: "E = H x D x I", n: true, d: "D por horas de privación; H por número de ensayos; I añadido con Spence (valor de la meta, demora, intensidad)." },
            { t: "Respuestas fraccionarias", n: true, d: "Cadena de respuestas anticipatorias de meta (rm)." },
            { t: "Críticas", n: true, d: "Animales en privación forzosa; refuerzo sin reducción; sobre todo, la función activadora e inespecífica de los impulsos." }
          ]},
          { t: "Función informativa", c: [
            { t: "El incentivo tira", d: "Bindra (1968) y Konorski (1967)." },
            { t: "Devaluación del reforzador", n: true, d: "Asociar el reforzador o el EI a un estímulo contrario: baja la respuesta. Hay representaciones cognitivas." },
            { t: "Entrenamiento largo", n: true, d: "Con muchos ensayos la conducta se automatiza y le afectan menos los cambios de motivación." }
          ]}
        ]
      },
      linea: [
        { y: 1809, l: "1809", g: "Biología", n: true, x: true, t: "Lamarck: herencia de los caracteres adquiridos", d: "Año de su «Filosofía zoológica». Principio de la perfección y uso y desuso. El manual da sus fechas de vida: 1744-1829." },
        { y: 1859, l: "1859", g: "Biología", n: true, x: true, t: "Darwin: selección natural", d: "«El origen de las especies». Continuidad de la vida y adaptación. Charles Darwin, 1809-1882 en el manual." },
        { y: 1898, l: "1898", g: "Aprendizaje", n: true, x: true, t: "Thorndike: caja problema", d: "Gato hambriento; condicionamiento instrumental. Thorndike, 1874-1949 en el manual." },
        { y: 1903, l: "1903", g: "Aprendizaje", n: true, x: true, t: "Pavlov: reflejo condicionado", d: "Condicionamiento clásico, modelo E-E. Iván P. Pavlov, 1849-1936 en el manual." },
        { y: 1908, l: "1908", g: "Instinto", n: true, x: true, t: "McDougall: los instintos", d: "Fuentes irracionales y apremiantes de la conducta; el defensor más acérrimo de los instintos." },
        { y: 1911, l: "1911", g: "Aprendizaje", n: true, t: "Thorndike: ley del efecto", d: "Las consecuencias agradables aumentan la conducta." },
        { y: 1915, l: "1915", g: "Instinto", n: true, x: true, t: "Freud: la pulsión", d: "Fuente, esfuerzo, meta y objeto. Sigmund Freud, 1856-1939 en el manual." },
        { y: 1918, l: "1918", g: "Impulso", t: "Woodworth: el impulso", d: "Ligado a las necesidades biológicas." },
        { y: 1938, l: "1938", g: "Aprendizaje", n: true, x: true, t: "Skinner: condicionamiento operante", d: "Caja de Skinner y ley del refuerzo. B. F. Skinner, 1904-1990 en el manual." },
        { y: 1943, l: "1943", g: "Impulso", n: true, x: true, t: "Hull: reducción del impulso", d: "E = H x D; después, con Spence, E = H x D x I. Clark L. Hull, 1884-1952 en el manual." },
        { y: 1935, l: "1935", g: "Etología", n: true, x: true, t: "Lorenz: patrón de acción modal e impronta", d: "Origen del patrón; troquelado en el periodo crítico. Konrad Lorenz, 1903-1989 en el manual." },
        { y: 1967, l: "1967", g: "Incentivo", t: "Konorski", d: "Las señales adquieren propiedades motivadoras de incentivo." },
        { y: 1968, l: "1968", g: "Incentivo", t: "Bindra", d: "Incentivo e información sensorial del estímulo." },
        { y: 2004, l: "2004", g: "Incentivo", t: "Vega, Vila y Rosas", d: "Los cambios en el reforzador afectan a la respuesta ya adquirida." },
        { y: 2005, l: "2005", g: "Incentivo", n: true, t: "López y Cantora: devaluación del reforzador", d: "Baja el valor del EI o del incentivo." }
      ]
    },
    {
      n: 7,
      titulo: "Motivación y aprendizaje",
      resumen: "El incentivo, cómo influyen la contingencia, la cantidad y la demora del premio, los estímulos aversivos (escape, evitación, castigo, indefensión), la extinción, Premack y el aprendizaje observacional de Bandura, con la Práctica 1. Pendiente de contrastar con el manual de 2026.",
      mapa: {
        t: "Motivación y aprendizaje",
        d: "Capítulo 7 del manual (2019). Pendiente de contrastar con el manual nuevo (2026). Lo que más cae: incentivo, programas de refuerzo, contraste, demora, castigo, Premack, Bandura y la Práctica 1.",
        c: [
          { t: "El incentivo", c: [
            { t: "Qué es", n: true, d: "Aspecto motivador del reforzador: atrae hacia la meta. Aprendido, precede a la ejecución, no causa la conducta." },
            { t: "Motivación de incentivo", n: true, d: "Basada en anticipar las propiedades del reforzador." },
            { t: "Clásico y operante", n: true, d: "Clásico: propiedades hedónicas o aversivas. Operante: respuestas voluntarias para acceder o huir." }
          ]},
          { t: "Recompensa, castigo, incentivo", c: [
            { t: "Recompensa", d: "Agradable, al final, aumenta la conducta." },
            { t: "Castigo", d: "Desagradable, al final, la reduce; se opone al refuerzo." },
            { t: "Diferencia", n: true, d: "Reforzador e incentivo difieren en el momento de aparición y en cómo motivan." }
          ]},
          { t: "Contingencia", c: [
            { t: "Razón", n: true, d: "Según el número de respuestas: más respuestas. Pica; tragaperras = razón variable." },
            { t: "Intervalo", n: true, d: "Según el tiempo: pausas tras el premio." }
          ]},
          { t: "Cantidad de premio", c: [
            { t: "Contraste positivo", n: true, d: "Elación: se aumenta el premio y la conducta sube de forma exagerada." },
            { t: "Contraste negativo", n: true, d: "Depresión: se reduce el premio y responde menos o peor." },
            { t: "Aprendizaje latente", d: "Ejecución escasa que se dispara al reforzarse." },
            { t: "Superstición", n: true, d: "Emparejamiento accidental: expectativas falsas, sin contingencia." }
          ]},
          { t: "Demora", c: [
            { t: "Descuento de la demora", n: true, d: "La demora reduce el valor de incentivo." },
            { t: "Mazur", n: true, d: "El valor crece en proporción creciente al acercarse el premio." },
            { t: "Margen de vulnerabilidad", n: true, d: "Se pasa a preferir lo inmediato: reacciones impulsivas." },
            { t: "Estímulos marca", d: "Reforzadores secundarios que salvan la demora." }
          ]},
          { t: "Estímulos aversivos", c: [
            { t: "Escape y evitación", n: true, d: "Dos factores (clásico + operante); defensas de la especie; expectativas; estímulos discriminativos." },
            { t: "Castigo", n: true, d: "Intensidad máxima desde el principio, duración, contingencia, sin demora, respuesta alternativa." },
            { t: "Efectos (Reeve)", n: true, d: "Primario, físico, social y 6 secundarios." },
            { t: "Indefensión aprendida", n: true, d: "Expectativas de incontrolabilidad." }
          ]},
          { t: "Extinción", c: [
            { t: "Al principio", d: "Más respuestas y frustración." },
            { t: "Resistencia", n: true, d: "Refuerzo parcial, varios ambientes, entrenamiento largo y demoras variadas la aumentan." }
          ]},
          { t: "La actividad refuerza", c: [
            { t: "Premack", n: true, d: "Lo más probable refuerza lo menos probable; siempre hay un motivo para aprender." },
            { t: "Privación de la respuesta", n: true, d: "Lo poco frecuente también refuerza si está restringido; caso de la distribución conductual." }
          ]},
          { t: "Aprendizaje observacional", c: [
            { t: "Nombres", d: "Social, modelado, vicario, sin ensayo." },
            { t: "Explicaciones", n: true, d: "Instintivistas, clásico (contigüidad), operante (imitación generalizada), Bandura." },
            { t: "Cuatro procesos", n: true, d: "Atención, retención, reproducción motora y motivación." },
            { t: "Funciones del incentivo", n: true, d: "Informativa, motivacional (autoincentivo) y acrecentamiento del estímulo. Influencia antecedente." }
          ]},
          { t: "Práctica 1", c: [
            { t: "Crespi (1942)", n: true, d: "Más premio, más velocidad: relación directa; más motivación, no más aprendizaje." },
            { t: "Procedimiento", n: true, d: "Ratas al 75 % del peso, amansamiento, 3 fases; en la 3.ª sin premio." }
          ]}
        ]
      },
      linea: [
        { y: 1942, l: "1942", g: "Premio", n: true, t: "Crespi: cantidad de premio y contraste", d: "Base de la Práctica 1." },
        { y: 1959, l: "1959", g: "Actividad", n: true, t: "Premack: probabilidad condicionada", d: "La actividad más probable refuerza a la menos probable." },
        { y: 1965, l: "1965", g: "Aversivos", n: true, t: "Seligman: indefensión aprendida", d: "Perros con descargas de las que no podían escapar." },
        { y: 1974, l: "1974", g: "Actividad", n: true, t: "Timberlake y Allison: privación de la respuesta", d: "Lo poco frecuente refuerza si está restringido." },
        { y: 1977, l: "1977", g: "Observacional", n: true, x: true, t: "Bandura: aprendizaje social", d: "Atención, retención, reproducción motora y motivación." },
        { y: 2001, l: "2001", g: "Demora", n: true, t: "Mazur: descuento de la demora", d: "Margen de vulnerabilidad y elección impulsiva." },
        { y: 2003, l: "2003", g: "Demora", t: "Myerson", d: "Más estudios sobre el descuento de la demora." }
      ]
    },
    {
      n: 8,
      titulo: "Motivación y cognición",
      resumen: "Planes y metas, Lewin y Tolman, expectativas, indefensión, atribución y disonancia; motivación intrínseca y extrínseca, autoeficacia, autodeterminación, flujo y entrevista motivacional. Pendiente de contrastar con el manual de 2026.",
      mapa: {
        t: "Motivación y cognición",
        d: "Capítulo 8 del manual (2019). Pendiente de contrastar con el manual nuevo (2026). Lo que más cae: discrepancias meta-rendimiento, Lewin, Tolman, Weiner, MI, evaluación cognitiva, flujo y entrevista motivacional.",
        c: [
          { t: "Introducción", c: [
            { t: "Variables intermedias", d: "Entre E y R: los procesos cognitivos." },
            { t: "Componente subjetivo", n: true, d: "La apetencia por alguna meta o reforzador." }
          ]},
          { t: "Planes y metas", c: [
            { t: "Plan (Miller, Galanter y Pribram)", n: true, d: "Secuencia jerárquica; discrepancia entre estado inicial e ideal = incongruencia motivadora. Modelo TOTE." },
            { t: "Reducción de discrepancias", n: true, d: "Motivación correctiva, reactiva, basada en el plan." },
            { t: "Creación de discrepancias", n: true, d: "Proactiva: crecimiento personal." },
            { t: "Eficacia de la meta (Reeve)", n: true, d: "Implicación, retroalimentación, credibilidad, dificultad, metas específicas y desafiantes. Además: entrenamiento, habilidades y recursos." }
          ]},
          { t: "Lewin y Tolman", c: [
            { t: "Lewin", n: true, d: "Campo de fuerzas; espacio vital; C = f(P,A); valencia; tensión; distancia psicológica." },
            { t: "Tolman", n: true, d: "Mapas cognitivos; propositividad; cogniciones y propósitos; demanda y expectativa." }
          ]},
          { t: "Expectativas e indefensión", c: [
            { t: "Expectativas", n: true, d: "De resultados y de eficacia (antecedentes, observación, información verbal, estados fisiológicos)." },
            { t: "Indefensión aprendida", n: true, d: "Seligman: pasividad y expectativas de incontrolabilidad. Reeve: contingencia, cogniciones y comportamiento." }
          ]},
          { t: "Atribución y consistencia", c: [
            { t: "Heider", n: true, d: "Teoría ingenua de la conducta (1958)." },
            { t: "Weiner", n: true, d: "Locus, estabilidad y controlabilidad." },
            { t: "Ediciones anteriores", x: true, d: "Jones y Davis, Kelley, sesgo de autocomplacencia." },
            { t: "Disonancia cognitiva", n: true, d: "Inconsistencia entre conducta y cognición; cuatro motivos. Pinillos." }
          ]},
          { t: "MI y extrínseca", c: [
            { t: "Intrínseca", n: true, d: "Por el valor de la propia actividad; curiosidad; correlaciona con aprendizaje, logro y competencia; menos ansiedad." },
            { t: "White y De Charms", n: true, d: "Competencia (proactiva). Causación personal: origen o peón." },
            { t: "Paradoja del incentivo", n: true, d: "Sobrejustificación y costo oculto de la recompensa." },
            { t: "Autoeficacia (Bandura)", n: true, d: "Historia de reforzamientos, evaluaciones previas, información sobre estrategias." },
            { t: "Ediciones anteriores", x: true, d: "Rotter, Herzberg, Baumeister y Leary, James, Fishbein y Ajzen." }
          ]},
          { t: "Autodeterminación", c: [
            { t: "Deci y Ryan", n: true, d: "Tendencia innata; conducta volitiva en grados. Cuatro microteorías." },
            { t: "Evaluación cognitiva", n: true, d: "Informativo (sube la MI) frente a controlador (la baja): relación inversa." },
            { t: "Integración orgánica", n: true, d: "Desmotivación, MI y extrínseca: regulación externa, introyectada, identificada e integrada." },
            { t: "Reto óptimo y flujo", n: true, d: "Dificultad = habilidades; sin esfuerzo; seis condiciones." },
            { t: "Recompensas", n: true, d: "Reducen la MI si son esperadas, tangibles y salientes." }
          ]},
          { t: "Motivación y acción", c: [
            { t: "Elección de tareas", d: "MI: dificultad moderada y creatividad. Extrínseca: tareas fáciles." }
          ]},
          { t: "Motivación y cambio", c: [
            { t: "Entrevista motivacional", n: true, d: "No directiva; autodeterminación y autoeficacia; MI." },
            { t: "Modelo transteórico", n: true, d: "Prochaska y DiClemente: precontemplación, contemplación, preparación, acción, mantenimiento y recaída." }
          ]}
        ]
      },
      linea: [
        { y: 1932, l: "1932", g: "Cognitivo", n: true, x: true, t: "Tolman: conducta propositiva", d: "Mapas cognitivos; cogniciones y propósitos." },
        { y: 1935, l: "1935", g: "Cognitivo", n: true, x: true, t: "Lewin: teoría del campo", d: "Espacio vital, valencia, C = f(P,A)." },
        { y: 1957, l: "1957", g: "Consistencia", n: true, x: true, t: "Festinger: disonancia cognitiva", d: "Inconsistencia entre conducta y cognición." },
        { y: 1958, l: "1958", g: "Atribución", n: true, t: "Heider: teoría ingenua de la conducta", d: "La primera teoría atribucional." },
        { y: 1959, l: "1959", g: "Intrínseca", n: true, x: true, t: "White: motivación de competencia", d: "Necesidad de sentirse competente." },
        { y: 1960, l: "1960", g: "Cognitivo", n: true, t: "Miller, Galanter y Pribram: los planes", d: "Modelo TOTE." },
        { y: 1965, l: "1965", g: "Expectativas", n: true, t: "Seligman: indefensión aprendida", d: "Expectativas de incontrolabilidad." },
        { y: 1968, l: "1968", g: "Intrínseca", x: true, t: "De Charms: causación personal", d: "Origen o peón." },
        { y: 1973, l: "1973", g: "Intrínseca", n: true, t: "Lepper, Greene y Nisbett: sobrejustificación", d: "Los premios externos minan el interés intrínseco." },
        { y: 1975, l: "1975", g: "Intrínseca", n: true, t: "Csikszentmihalyi: el flujo", d: "Reto óptimo entre habilidad y desafío." },
        { y: 1977, l: "1977", g: "Expectativas", n: true, x: true, t: "Bandura: autoeficacia", d: "Expectativas de eficacia y de resultados." },
        { y: 1982, l: "1982", g: "Cambio", n: true, t: "Prochaska y DiClemente: modelo transteórico", d: "Rueda del cambio en seis fases." },
        { y: 1985, l: "1985", g: "Intrínseca", n: true, x: true, t: "Deci y Ryan: autodeterminación", d: "Evaluación cognitiva e integración orgánica." },
        { y: 1986, l: "1986", g: "Atribución", n: true, x: true, t: "Weiner: dimensiones de la atribución", d: "Locus, estabilidad y controlabilidad." }
      ]
    },
    {
      n: 9,
      titulo: "Técnicas de medida de la psicología de la motivación",
      resumen: "Por qué y cómo se mide la motivación: técnicas de conducta instrumental, respuestas fisiológicas (electrodermal y cardiovascular) y autoinformes, con sus limitaciones. Pendiente de contrastar con el manual de 2026.",
      mapa: {
        t: "Técnicas de medida",
        d: "Capítulo 9 del manual (2019). Pendiente de contrastar con el manual nuevo (2026). Lo que más cae: aciertos y errores, TR, psicofisiología, electrodermal, cardiovascular y críticas a los autoinformes.",
        c: [
          { t: "Introducción", c: [
            { t: "Necesidad de medición", n: true, d: "Técnicas válidas y fiables." },
            { t: "Niveles", n: true, d: "Fisiológico, individual, social y filosófico: metodologías distintas." },
            { t: "Tres grupos", n: true, d: "Conducta instrumental, respuestas fisiológicas y estados subjetivos." }
          ]},
          { t: "Conducta instrumental", c: [
            { t: "Origen", n: true, d: "Psicología del aprendizaje; la motivación se infiere de la conducta observable; fuerza motriz activadora." },
            { t: "Técnicas", n: true, d: "Tasa de respuesta (frecuencia), aciertos y errores (exactitud), libre elección, TR (tiempo de ejecución)." },
            { t: "Persistencia y esfuerzo", n: true, d: "Si son altos, motivación alta." },
            { t: "Limitaciones", n: true, d: "Gran variabilidad; difícil definir acierto o error; VD como juicio." }
          ]},
          { t: "Respuestas fisiológicas", c: [
            { t: "Psicología fisiológica", n: true, d: "Interviene en el SN; animales; hambre y sed." },
            { t: "Psicofisiología", n: true, d: "Sin intervenir; medidas indirectas; SNA." },
            { t: "Electrodermal", n: true, d: "Glándulas ecrinas. Exosomática (resistencia, conductancia: la más usada) y endosomática (potencial, sin corriente)." },
            { t: "Cardiovascular", n: true, d: "Frecuencia (arritmia sinusal respiratoria), flujo (pletismográficos), presión (sistólica/diastólica)." },
            { t: "Con alta motivación", n: true, d: "Más ritmo cardiaco, menos flujo periférico, más presión sistólica." },
            { t: "Limitaciones", n: true, d: "Indirectas, correlatos, significado cuestionable: varias medidas y registro continuo." }
          ]},
          { t: "Autoinformes", c: [
            { t: "Qué son", n: true, d: "Teoría del test; introspección; el procedimiento más antiguo." },
            { t: "Finalidades (Mateos)", n: true, d: "Estructura motivacional básica, interacción sujeto-ambiente, mecanismos mediadores." },
            { t: "Críticas", n: true, d: "Validez limitada; deseabilidad social y autodecepción; escalas de mentira." }
          ]}
        ]
      },
      linea: [

      ]
    },
    {
      n: 10,
      titulo: "Ámbitos de aplicación de la psicología de la motivación",
      resumen: "La motivación aplicada al deporte (antecedentes, modelos, abandono y desmotivación), a las adicciones (fases, motivos, condicionamiento) y a la publicidad y el consumo (crear necesidades, tipos de producto, condicionamiento clásico), con la Práctica 2. Pendiente de contrastar con el manual de 2026.",
      mapa: {
        t: "Ámbitos de aplicación",
        d: "Capítulo 10 del manual (2019). Pendiente de contrastar con el manual nuevo (2026). Lo que más cae: antecedentes del deporte, modelos, abandono, adicciones, tipos de producto y la Práctica 2.",
        c: [
          { t: "Introducción", c: [
            { t: "Investigación aplicada", d: "Junto a la necesidad de medición." },
            { t: "Tres ámbitos", n: true, d: "Deporte, adicciones, publicidad y consumo." }
          ]},
          { t: "Deporte", c: [
            { t: "Definiciones", n: true, d: "Actividad física (Cantón et al.): movimiento con objetivo motor. Deporte: reglas, competición, repetición, mejora y comparación." },
            { t: "Europa del Este", n: true, d: "Murray, Atkinson, McClelland; vinculación al campo práctico." },
            { t: "Norteamérica", n: true, d: "Arousal, reducción del impulso, Yerkes-Dodson, TR." },
            { t: "Modelos", n: true, d: "Metas individuales; modificación de conducta; logro (dificultad intermedia), atribución (ganadores estables, internas, controlables) y autodeterminación." },
            { t: "Abandono", n: true, d: "Carácter competitivo; desmotivación (Vallerand: sin propósito). La MI predice la continuidad." }
          ]},
          { t: "Adicciones", c: [
            { t: "Papel de la motivación", n: true, d: "Inicio, mantenimiento y consolidación; recompensas inmediatas." },
            { t: "Motivos de inicio", n: true, d: "Inadaptación social, problemas emocionales, hedonismo, dolencias. Se estudian con autoinformes." },
            { t: "Cuatro fases", n: true, d: "Esporádico, abuso, mantenimiento (hábito) y postadicción." },
            { t: "Condicionamiento", n: true, d: "Respuesta compensatoria: tolerancia y abstinencia condicionada. Refuerzo positivo y negativo." },
            { t: "Hoy", n: true, d: "El incentivo, componente motivador del refuerzo." }
          ]},
          { t: "Publicidad", c: [
            { t: "Crear necesidades", n: true, d: "Primarios: sexual, evitación del dolor. Cognitivos: información. Sociales: afiliación, pertenencia." },
            { t: "Motivo de compra", n: true, d: "Continuo funcionales (racionales) - psicológicos." },
            { t: "Productos (Woods)", n: true, d: "Prestigio (liderazgo), estatus (clase social), madurez, reducen la angustia, hedonistas, funcionales." },
            { t: "Berger", n: true, d: "Recompensas emocionales." },
            { t: "Aprendizaje", n: true, d: "Clásico (el más usado en TV), operante y observacional. Extinción, generalización y discriminación." }
          ]},
          { t: "Práctica 2", c: [
            { t: "Instrumento", n: true, d: "Cuestionario de regulación conductual en el deporte, 36 ítems, 1-7." },
            { t: "Fases", n: true, d: "Fase 1: perfil (más alta, regulación integrada). Fase 2: entrevista motivacional; sube la MI." }
          ]}
        ]
      },
      linea: [
        { y: 1960, l: "1960", g: "Publicidad", n: true, t: "Woods: tipos de producto", d: "Clasificación clásica por propiedades psicológicas." },
        { y: 1995, l: "1995", g: "Deporte", n: true, t: "Cantón et al.: actividad física", d: "Movimiento con un objetivo motor." },
        { y: 2012, l: "2012", g: "Publicidad", t: "Valderrama y Ulloa", d: "Parámetros fisiológicos para detectar emociones." },
        { y: 2015, l: "2015", g: "Publicidad", n: true, t: "Berger: recompensas emocionales", d: "Las marcas alteran la percepción del producto." }
      ]
    }
  ]
});
