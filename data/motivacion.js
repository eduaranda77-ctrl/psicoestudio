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
            { t: "William James (s. XIX)", n: true, d: "«La ciencia de la vida mental, de sus fenómenos y de sus condiciones». Estudiaba las experiencias internas de la conciencia: sensaciones, sentimientos y pensamientos." },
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
            { t: "Qué es", d: "Ciencia empírica que contrasta sus proposiciones con los hechos, combinando conocimientos empíricos y racionales. Ofrece conocimientos sistemáticos, completos, explicativos, coherentes y sin contradicciones." },
            { t: "En qué se distingue", d: "De otras psicologías: no usan el método científico. De la filosofía: es racional pero no científica. Del arte y del saber popular: tratan conocimientos no sistemáticos." },
            { t: "La ciencia", d: "Zimmy (1961): conjunto organizado de conocimientos adquiridos con un método científico. Manual: «conjunto sistemático de hechos empíricos integrados u ordenados de una manera específica».", c: [
              { t: "Objetivo 1", d: "Describir y clasificar los hechos empíricos según sus características." },
              { t: "Objetivo 2", d: "Explicar y predecir esos hechos descubriendo sus relaciones causales." }
            ]},
            { t: "Método hipotético-deductivo", d: "Principal representación del método científico. Combina dos métodos independientes pero complementarios.", c: [
              { t: "Inductivo", n: true, d: "De lo particular a lo general: solo se llega al conocimiento por la experiencia. Se observa, se acumulan y ordenan datos y se sacan conclusiones generales." },
              { t: "Deductivo", n: true, d: "De lo general a lo particular: parte de una ley general (a la que se llega por la razón) e infiere sus consecuencias lógicas." },
              { t: "Cuatro fases", x: true, d: "Las piden los conocimientos mínimos de 2026, pero el manual de 2019 no las enumera. Las habituales: observación, formulación de hipótesis, deducción de consecuencias y verificación. Confírmalo con el tutor." }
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
            { t: "Sinónimo: experimental", d: "En EE. UU. psicología básica y experimental son sinónimos; la APA distingue la experimental (básica) del resto de materias aplicadas." },
            { t: "Dorsch (1982)", n: true, d: "La psicología básica es la base de toda la psicología, como ciencia experimental independiente. Usa el método experimental." }
          ]},
          { t: "Procesos psicológicos básicos", n: true, d: "Representan la mayoría de los procesos mentales. Cada uno tiene una misión específica que permite desarrollar las actividades psicológicas.", c: [
            { t: "Activadores", n: true, d: "Motivación y emoción." },
            { t: "Cognitivos o superiores", n: true, d: "Aprendizaje, atención, memoria, percepción, pensamiento y lenguaje. Ojo: el aprendizaje es cognitivo." }
          ]}
        ]
      },
      linea: [
        { y: 1859, l: "1859", g: "Enfoques", x: true, t: "Darwin: El origen de las especies", d: "La selección natural, base del enfoque evolucionista. La fecha es ampliación." },
        { y: 1890, l: "Finales s. XIX", g: "Definición", n: true, t: "William James define la psicología", d: "«La ciencia de la vida mental, de sus fenómenos y de sus condiciones»: experiencias internas de la conciencia." },
        { y: 1900, l: "1900", g: "Enfoques", t: "Freud y el psicoanálisis", d: "Finales del s. XIX y comienzos del XX: la conducta surge de impulsos y conflictos inconscientes. Interpretación de los sueños." },
        { y: 1925, l: "1.ª mitad s. XX", g: "Definición", t: "Ciencia de la conducta", d: "Los conductistas: no se puede observar una sensación ni un pensamiento, pero sí los estímulos y la conducta manifiesta." },
        { y: 1955, l: "Años 50", g: "Enfoques", n: true, t: "Nace el humanismo", d: "Reacción al psicodinámico y al conductista. Rogers y Maslow." },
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
            { t: "Motivación, proceso y conducta", d: "Motivación: el constructo que explica la conducta (el miedo al ratón). Proceso motivacional: la interacción individuo-medio (subirse a la silla y saltar). Conducta motivada: el resultado (ponerse a salvo)." },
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
        { y: -470, l: "470 a. C.", g: "Filosofía", n: true, t: "Sócrates", d: "El diálogo (la dialéctica) como medio para motivar a alcanzar la verdad." },
        { y: -427, l: "427 a. C.", g: "Filosofía", n: true, t: "Platón", d: "Mundo de las ideas frente al de los sentidos; ideas innatas; primacía de la razón." },
        { y: -384, l: "384 a. C.", g: "Filosofía", n: true, t: "Aristóteles", d: "Tabula rasa: el conocimiento viene de la experiencia. Animismo." },
        { y: 129, l: "129", g: "Fisiología", t: "Galeno", d: "Pronostica nervios sensoriales y motores independientes." },
        { y: 1600, l: "s. XVII", g: "Filosofía", n: true, t: "Determinismo y mecanicismo", d: "Todo efecto tiene una causa; los animales funcionan como máquinas." },
        { y: 1637, l: "1596-1650", g: "Filosofía", t: "Descartes: dualismo", d: "Alma libre y racional (voluntad) frente a cuerpo automático (instinto)." },
        { y: 1690, l: "1690", g: "Filosofía", t: "Locke", d: "Subjetividad de la experiencia sensorial y asociación de ideas." },
        { y: 1781, l: "1724-1804", g: "Filosofía", n: true, t: "Kant: la conación", d: "Constructivismo kantiano; conocimiento, sentimiento y conación (motivación)." },
        { y: 1789, l: "1789", g: "Fisiología", t: "Galvani", d: "El impulso nervioso es eléctrico (pata de rana)." },
        { y: 1811, l: "Principios s. XIX", g: "Fisiología", t: "Bell y Magendie", d: "Demuestran la distinción entre nervios sensoriales y motores." },
        { y: 1830, l: "Principios s. XIX", g: "Filosofía", t: "Comte: positivismo", d: "Solo vale el conocimiento obtenido con el método científico." },
        { y: 1838, l: "1838", g: "Fisiología", n: true, t: "Müller: energía específica", d: "Cada sensación depende del receptor y la fibra, no de la energía física. Hoy refutada." },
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
    }
  ]
});
