// Introducción al Análisis de Datos: contenido de los temas 1 a 5 (Estadística descriptiva).
// Fuente: manual «Introducción al Análisis de Datos. Aplicaciones en Psicología y Ciencias de la Salud»
// (Suárez Falcón, Recio Saboya, San Luis Costas y Pozo Cabanillas, 2.ª ed., Sanz y Torres, 2019)
// y preguntas de exámenes oficiales anteriores (enero, febrero y septiembre, 2021-2026).
// Nodo del mapa: { t: título, d: detalle, n: true si es pregunta frecuente de examen, x: true si es ampliación (no viene en el manual), c: [hijos] }
// Evento de la línea: { y: año para ordenar, l: etiqueta, t, d, g: grupo, n, x }
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
  id: "datos",
  nombre: "Introducción al Análisis de Datos",
  corto: "Análisis de Datos",
  color: "#5b2a86",
  fuente: "del manual",
  marca: "Examen",
  marcaLarga: "pregunta frecuente de examen",
  nota: "Resumen redactado a partir del manual (Suárez Falcón et al., 2019) y de las preguntas de exámenes oficiales anteriores. El examen tiene unas 25 preguntas de 3 opciones de los 10 temas; casi todas son ejercicios con una tabla o un gráfico.",
  temas: [
    // ------------------------------------------------------------------ TEMA 1
    {
      n: 1,
      titulo: "Conceptos básicos y organización de datos",
      resumen: "Qué es la estadística, población y muestra, parámetro y estadístico, las cuatro escalas de medida de Stevens, tipos de variables, distribuciones de frecuencias, intervalos y límites, gráficos y forma de una distribución.",
      mapa: {
        t: "Conceptos básicos y organización de datos",
        d: "Tema 1 del manual. En casi todos los exámenes caen 2 o 3 preguntas: qué tipo de variable es, qué amplitud tiene el intervalo, qué gráfico usar y qué forma tiene la distribución.",
        c: [
          { t: "La estadística en Psicología", c: [
            { t: "Teórica y aplicada", d: "La teórica se ocupa de los aspectos matemáticos formales y normativos; la aplicada, de su uso en un campo concreto (bioestadística, psicoestadística, socioestadística). Para la aplicada se propone el nombre «análisis de datos» (Botella, Suero y Ximénez, 2012; Garriga et al., 2009; Merino et al., 2007)." },
            { t: "Disraeli", d: "«Hay tres tipos de mentiras: las mentiras, las grandes mentiras y las estadísticas». La estadística da las herramientas para valorar de forma crítica la información." },
            { t: "Método científico", d: "Desde la ciencia moderna (s. XVII) es la fuente de conocimiento más usada (Navas, 2001). Es sistemático (etapas definidas) y replicable (otros pueden replicar o refutar los datos). Las ciencias se distinguen por su objeto; la Psicología estudia la conducta." },
            { t: "Fases de una investigación", n: true, d: "1) Planteamiento del problema; 2) formulación de hipótesis (solución tentativa); 3) procedimiento de recogida de datos: diseño; 4) análisis de datos; 5) discusión de resultados; 6) informe (Fontes et al., 2010). Esta asignatura se ocupa de las fases 4.ª y 5.ª." },
            { t: "Estadística: definición", d: "Rama de las matemáticas que estudia determinadas características de una población: recoge los datos, los agrupa, los organiza en tablas, los representa gráficamente y los analiza para sacar conclusiones." },
            { t: "Descriptiva", n: true, d: "Organiza y resume observaciones cuantificadas de una muestra o de la población (tablas, gráficos, valores numéricos). Una variable: tendencia central, variabilidad, asimetría, curtosis (temas 2 y 3). Dos variables: asociación y regresión (temas 4 y 5)." },
            { t: "Inferencial", n: true, d: "Hace inferencias sobre una población a partir de los datos de una muestra, basándose en el cálculo de probabilidades (temas 6 a 10)." }
          ]},
          { t: "Población, muestra, parámetro y estadístico", n: true, c: [
            { t: "Población", n: true, d: "«Conjunto de todos los elementos que cumplen una determinada característica objeto de estudio». Ej.: niños con TDAH de la Comunidad de Madrid." },
            { t: "Muestra", n: true, d: "«Subconjunto cualquiera de una población». Se trabaja con muestras por viabilidad; su representatividad se asegura con técnicas de muestreo (tema 9)." },
            { t: "Parámetro", n: true, d: "Propiedad descriptiva (una medida) de una población. Letras griegas: μ (media), σ² (varianza), π (proporción)." },
            { t: "Estadístico", n: true, d: "Propiedad descriptiva (una medida) de una muestra. Letras latinas: X̄ (media), S² (varianza), P (proporción). Con la inferencia se pronostica el parámetro a partir del estadístico." },
            { t: "Trampa típica", n: true, d: "Encuesta del CIS a 1600 españoles mayores de edad: la población son los españoles mayores de edad (no los 1600, que son la muestra) y el 52,5 % que opina que el paro es el problema es un estadístico." }
          ]},
          { t: "Variables y medición", c: [
            { t: "Variable", d: "«Conjunto de valores resultantes de medir una característica de interés sobre cada elemento individual de una población o muestra». Se nombra con mayúscula latina: Xᵢ, i = 1, 2, …, n." },
            { t: "Medición", d: "«Proceso por el cual se asignan números a objetos o sucesos según determinadas reglas». Es previa al análisis. Reto de la Psicología: medir variables no directamente observables." },
            { t: "Escala de medida", d: "Conjunto de reglas o modelos para asignar números a las variables. Ej.: escala centígrada (0° congelación, 100° ebullición del agua)." },
            { t: "Stevens (1946)", n: true, d: "Cuatro niveles según las relaciones matemáticas que se pueden verificar: nominal, ordinal, de intervalo y de razón." }
          ]},
          { t: "Las cuatro escalas", n: true, c: [
            { t: "Nominal", n: true, d: "Asignación puramente arbitraria de números o símbolos. Solo igualdad-desigualdad (pertenecer o no a una categoría). Los valores se llaman categorías. Variables cualitativas o categóricas: dicotómicas (2 categorías, sexo) o politómicas (más de 2, estado civil). Ej.: sexo, estado civil, raza, diagnóstico clínico, tipo de fármaco." },
            { t: "Ordinal", n: true, d: "Los números indican la extensión relativa en que se posee una característica: igualdad y orden («mayor que», «menor que»), pero no la distancia entre posiciones. Variables cuasicuantitativas. Ej.: severidad leve-moderada-grave, nivel de estudios, nivel socioeconómico, calificación suspenso-aprobado-notable-sobresaliente, ítems tipo Likert, ranking ATP, dureza." },
            { t: "De intervalo", n: true, d: "Además, unidad de medida común y constante: tienen sentido las diferencias. El cero es arbitrario (no es ausencia). Ej.: temperatura en °C, inteligencia. Por convención, las puntuaciones de test psicológicos son de intervalo (ansiedad, depresión, motivación, flexibilidad psicológica)." },
            { t: "De razón", n: true, d: "Además, cero absoluto (ausencia de la magnitud): tienen sentido los cocientes («el doble que»). Admite igualdad, orden, suma, resta, multiplicación y división. Ej.: longitud, peso, altura, tiempo de reacción, número de aciertos, horas de estudio." },
            { t: "Definición operativa", n: true, d: "El nivel depende de cómo se define la variable: «conocimientos de Lengua» = intervalo; «número de aciertos en el examen» = razón. Perseverancia con un test = intervalo; como número de intentos = razón. Discriminación visual sí/no = nominal; veces que discrimina en 20 ensayos = razón." },
            { t: "Dicotomizar y politomizar", d: "Categorizar una variable que podría medirse a un nivel superior: dicotomizada (2 categorías, peso alto/bajo de las ratas) o politomizada (3 o más)." }
          ]},
          { t: "Cuantitativas: discretas y continuas", n: true, c: [
            { t: "Cuantitativas", d: "Las medidas en escala de intervalo y de razón." },
            { t: "Continua", n: true, d: "Dados dos valores, siempre se puede encontrar un tercero entre ellos. Ej.: peso (entre 79 y 80 kg caben todos los decimales), miligramos de una hormona en sangre." },
            { t: "Discreta", n: true, d: "Adopta valores aislados: entre dos consecutivos no hay ninguno intermedio. Ej.: número de hijos, número de caras al lanzar dos monedas (0, 1, 2)." }
          ]},
          { t: "Matriz de datos", c: [
            { t: "Codificar", d: "Asignar números a las variables cualitativas y cuasicuantitativas, registrar las cuantitativas y dar un código (blanco o número) a los valores perdidos. Casos en filas y variables en columnas." },
            { t: "Depurar", d: "Tratar datos perdidos (no registrados; a veces se imputan) y atípicos (valor muy diferente al resto, por error de grabación o valor extremo; distorsionan los análisis y suelen excluirse). Control de calidad revisando un 5-10 % de los casos." },
            { t: "Distribución de frecuencias", d: "Tabla que resume la información de una variable: valores en filas y frecuencias, porcentajes, etc. en columnas. Funciones: organizar, permitir gráficos y facilitar el cálculo de estadísticos." }
          ]},
          { t: "Frecuencias", n: true, c: [
            { t: "Absoluta nᵢ", d: "Número de veces que se repite cada valor. Su suma es n." },
            { t: "Relativa o proporción pᵢ", n: true, d: "pᵢ = nᵢ / n. Ej.: 24 casados de 40 → 0,6." },
            { t: "Porcentaje Pᵢ", d: "Pᵢ = pᵢ × 100." },
            { t: "Acumuladas", n: true, d: "nₐ: número de veces que se repite cada valor o cualquiera de los inferiores. pₐ = nₐ / n; Pₐ = pₐ × 100. Se acumula siempre del valor más bajo al más alto. No tienen sentido en variables nominales." },
            { t: "Truco de examen", n: true, d: "Si un gráfico da frecuencias acumuladas, la absoluta de cada intervalo es la acumulada menos la anterior (15, 36 − 15 = 21, 87 − 36 = 51…)." }
          ]},
          { t: "Intervalos", n: true, c: [
            { t: "Para qué", d: "Cuando la variable cuantitativa toma muchos valores se agrupa en intervalos. Siempre se pierde información: hay que equilibrar precisión y manejabilidad." },
            { t: "Límites aparentes", n: true, d: "Valores que delimitan el intervalo, con la misma unidad que los datos: LIA (valor menor) y LSA (valor mayor). Hay discontinuidad entre un intervalo y el siguiente (1-5, 6-10)." },
            { t: "Límites exactos o reales", n: true, d: "Sin discontinuidad. LIE = LIA − media unidad de medida; LSE = LSA + media unidad. Enteros: ±0,5; un decimal: ±0,05; dos decimales: ±0,005 (18,56 → 18,555-18,565)." },
            { t: "Punto medio", n: true, d: "PM = (LIE + LSE)/2 = (LIA + LSA)/2. Ej.: 381-400 → 390,5. Es el valor que se usa para calcular índices con datos agrupados." },
            { t: "Amplitud", n: true, d: "I = LSE − LIE. Ej.: 381-400 → 400,5 − 380,5 = 20 (no 19). En un gráfico, es la distancia entre dos puntos medios consecutivos." },
            { t: "Intervalo abierto", d: "El que no tiene límite inferior o superior («más de 30», «400 o menos»)." }
          ]},
          { t: "Gráficos", n: true, c: [
            { t: "Cualitativas", n: true, d: "Diagrama de barras (valores en el eje horizontal, frecuencia como altura) y diagrama de sectores (ángulo proporcional a la frecuencia). El único índice adecuado es la moda." },
            { t: "Ordinales", d: "Barras o sectores respetando el orden; también barras acumuladas. Índices: mediana, moda y amplitud intercuartil." },
            { t: "Cuantitativas discretas", d: "Diagrama de barras y diagrama de líneas." },
            { t: "Histograma", n: true, d: "Para cuantitativas continuas agrupadas en intervalos: rectángulos unidos (continuidad) con área proporcional a la frecuencia. En el eje horizontal, los límites exactos o los puntos medios. Puede ser acumulado. El diagrama de barras NO se usa con datos agrupados en intervalos y el de sectores no se usa en cuantitativas." },
            { t: "Diagrama de líneas o polígono de frecuencias", d: "Un punto a la altura de la frecuencia en cada valor o punto medio, y se unen. Puede ser acumulativo." }
          ]},
          { t: "Tendencia central, variabilidad y forma", n: true, c: [
            { t: "Tendencia central", d: "Lugar donde se centra la distribución en la escala (estatura de nacidos en 1950 frente a 1990)." },
            { t: "Variabilidad", d: "Grado de concentración de los valores. Homogénea = poca variabilidad (valores cerca del promedio); heterogénea = mucha." },
            { t: "Asimetría positiva", n: true, d: "La mayor concentración de puntuaciones está en la parte baja de la escala; cola hacia la derecha. Examen muy difícil." },
            { t: "Asimetría negativa", n: true, d: "La mayoría de las puntuaciones están en la parte alta; cola hacia la izquierda. Examen muy fácil." },
            { t: "Simétrica", d: "Al dividirla en dos partes iguales, las mitades se superponen. Examen de dificultad intermedia." },
            { t: "Curtosis", n: true, d: "Grado de apuntamiento: leptocúrtica (muy apuntada), mesocúrtica (intermedia, como la normal) y platicúrtica (muy aplastada)." }
          ]}
        ]
      },
      escalaDesde: 1600,
      linea: [
        { y: 1650, l: "S. XVII", g: "Ciencia", t: "Nace la ciencia moderna", d: "El método científico pasa a ser la fuente de conocimiento más utilizada (Navas, 2001), frente al mito, el sentido común o el folclore." },
        { y: 1880, l: "S. XIX", g: "Definición", t: "Disraeli y las estadísticas", d: "Al primer ministro británico se le atribuye: «hay tres tipos de mentiras: las mentiras, las grandes mentiras y las estadísticas»." },
        { y: 1946, l: "1946", g: "Ciencia", n: true, t: "Stevens: las cuatro escalas de medida", d: "Clasifica los niveles de medida en nominal, ordinal, de intervalo y de razón según las relaciones matemáticas que se pueden verificar." },
        { y: 1996, l: "Últimos 30 años", g: "Investigación", t: "Explosión del uso de la estadística", d: "En ciencias sociales y de la salud su uso ha aumentado exponencialmente: epidemiología, farmacia, biología, geología, sociología, economía y, en Psicología, medición y evaluación." },
        { y: 2001, l: "2001", g: "Investigación", t: "Navas", d: "Referencia del manual sobre las formas de conocimiento y el método científico." },
        { y: 2003, l: "2003", g: "Investigación", x: true, t: "WISC-IV", d: "Test de inteligencia infantil que el manual pone como ejemplo para medir la inteligencia de niños con TDAH. La fecha es ampliación." },
        { y: 2007, l: "2007-2012", g: "Definición", t: "«Análisis de datos»", d: "Merino et al. (2007), Garriga et al. (2009) y Botella, Suero y Ximénez (2012) proponen llamar así a la estadística aplicada." },
        { y: 2010, l: "2010", g: "Investigación", t: "Fontes et al.", d: "Fases de una investigación con el método científico: problema, hipótesis, diseño, análisis de datos, discusión e informe." },
        { y: 2019, l: "2019", g: "Investigación", t: "Manual de la asignatura (2.ª ed.)", d: "Suárez Falcón, Recio Saboya, San Luis Costas y Pozo Cabanillas, tras casi diez años del grado de Psicología en la UNED. Temas 1-5: descriptiva; 6-8: probabilidad; 9: muestreo; 10: estimación." }
      ]
    },
    // ------------------------------------------------------------------ TEMA 2
    {
      n: 2,
      titulo: "Índices de tendencia central y de posición",
      resumen: "Media aritmética, mediana y moda (cálculo con datos sueltos, tablas e intervalos, propiedades y limitaciones), cuándo usar cada una, y los índices de posición: percentiles, cuartiles y deciles.",
      mapa: {
        t: "Índices de tendencia central y de posición",
        d: "Tema 2 del manual. En el examen casi siempre hay que calcular una media, una mediana o un percentil a partir de una tabla agrupada en intervalos, y alguna pregunta teórica sobre qué índice usar.",
        c: [
          { t: "Tendencia central", c: [
            { t: "Qué son", d: "Valores centrales que resumen numéricamente la distribución y permiten compararla con otras (autoestima de 100 niños y 100 niñas)." },
            { t: "Los tres índices", d: "Media aritmética, mediana y moda." }
          ]},
          { t: "Media aritmética", n: true, c: [
            { t: "Definición", n: true, d: "Suma de todos los valores observados dividida entre el número de observaciones: X̄ = ΣXᵢ / n. Es el «centro de gravedad» de la distribución (Amón, 1999). Solo para variables cuantitativas (intervalo o razón)." },
            { t: "Con frecuencias", n: true, d: "X̄ = Σnᵢ·Xᵢ / n o X̄ = Σpᵢ·Xᵢ. Con intervalos, Xᵢ es el punto medio. Con frecuencias acumuladas NO se puede: antes hay que sacar las absolutas." },
            { t: "Aprovecha toda la información", d: "Usa todas las puntuaciones." },
            { t: "Propiedad 1", n: true, d: "La suma de las desviaciones respecto a la media es cero: Σ(Xᵢ − X̄) = 0 (con tabla, Σnᵢ(Xᵢ − X̄) = 0)." },
            { t: "Propiedad 2", n: true, d: "Si Yᵢ = Xᵢ + a → Ȳ = X̄ + a. Sumar 5 a diez puntuaciones de media 15 → nueva media 20." },
            { t: "Propiedad 3", n: true, d: "Si Yᵢ = b·Xᵢ → Ȳ = b·X̄. Juntas: Y = bX + a → Ȳ = bX̄ + a (Y = 10X + 5 con X̄ = 8 → Ȳ = 85)." },
            { t: "Media ponderada", n: true, d: "Media de J grupos: X̄p = Σnⱼ·X̄ⱼ / Σnⱼ. No es la media de las medias salvo que todos los grupos tengan el mismo n. También sirve para pesos (prácticas 60 % con media 6 y examen 40 % con media 5 → 5,6)." },
            { t: "Limitaciones", n: true, d: "a) No se puede calcular si hay un intervalo abierto en un extremo (no hay punto medio). b) Es sensible a valores extremos: no se recomienda en distribuciones marcadamente asimétricas." }
          ]},
          { t: "Mediana", n: true, c: [
            { t: "Definición", n: true, d: "Md: «valor que divide la distribución de frecuencias de la variable en dos partes iguales, conteniendo cada una el 50 % de las observaciones». No tiene por qué coincidir con un valor real." },
            { t: "Pocos casos", n: true, d: "Ordenar de menor a mayor. n impar: el valor en la posición (n + 1)/2. n par: media de los valores en posiciones n/2 y n/2 + 1." },
            { t: "Datos en tabla o intervalos", n: true, d: "Intervalo crítico: el primero cuya nₐ ≥ n/2. Md = Lᵢ + [(n/2 − n_d) / n_c]·I. Lᵢ = límite inferior exacto; n_d = frecuencia acumulada por debajo; n_c = frecuencia del intervalo crítico; I = amplitud." },
            { t: "Sin intervalos", d: "Es el mismo cálculo con I = 1 y límites exactos ±0,5 (notas de 40 alumnos: crítico 5,5-6,5 → Md = 5,5 + (20 − 16)/7 = 6,07)." },
            { t: "Interpolación", d: "La fórmula supone que las puntuaciones se reparten de forma homogénea dentro de cada intervalo (regla de tres)." },
            { t: "Ventajas", n: true, d: "No le afectan los valores extremos (solo usa los centrales): mejor en distribuciones asimétricas. Se puede calcular en ordinales y con intervalos abiertos." },
            { t: "Cuándo no se puede", n: true, d: "En variables cualitativas o si el intervalo crítico es el intervalo abierto." }
          ]},
          { t: "Moda", n: true, c: [
            { t: "Definición", n: true, d: "Mo: «el valor o categoría de la variable con mayor frecuencia absoluta»." },
            { t: "Tipos", n: true, d: "Unimodal, bimodal, trimodal… Amodal si todos los valores tienen la misma frecuencia: entonces no se calcula." },
            { t: "Cálculo", n: true, d: "Cualitativa: la categoría más frecuente. Cuantitativa sin agrupar: el valor más frecuente. Agrupada: el punto medio del intervalo modal." },
            { t: "Características", n: true, d: "Cálculo sencillo y fácil de interpretar. Es el único de los tres índices que se puede calcular en variables cualitativas. Con intervalos abiertos se puede, salvo que el intervalo modal sea el abierto." }
          ]},
          { t: "Elección del índice", n: true, c: [
            { t: "Primera opción: la media", d: "En ella se basan muchas técnicas. Se desaconseja si la distribución es asimétrica con pocos valores extremos (3, 4, 5, 13, 15: media 8 y Md 5; si 15 pasa a 74, la media sube a 19,8 y la Md sigue en 5)." },
            { t: "Segunda: la mediana", d: "Cuando la media no se puede o no conviene." },
            { t: "Última: la moda", d: "Si la variable es nominal o la mediana cae en el intervalo abierto." },
            { t: "Cuadro 2.1", n: true, d: "Nominal (cualitativa): Mo. Ordinal (cuasicuantitativa): Mo y Md. Intervalo y razón (cuantitativa discreta o continua): Mo, Md y X̄." },
            { t: "Simétrica y unimodal", n: true, d: "Media, mediana y moda coinciden (edad en un centro de adultos: 42)." }
          ]},
          { t: "Índices de posición", n: true, c: [
            { t: "Qué hacen", d: "Informan de la posición relativa de un sujeto respecto a su grupo de referencia. Requieren al menos nivel ordinal. En Psicología se usan para los baremos de los test." },
            { t: "Percentiles o centiles", n: true, d: "Los 99 valores que dividen la distribución en 100 partes iguales. Pₖ deja por debajo de sí un porcentaje k de observaciones (k = 1…99)." },
            { t: "Cálculo de Pₖ", n: true, d: "Intervalo crítico: el primero con nₐ ≥ n·k/100. Pₖ = Lᵢ + [(n·k/100 − n_d) / n_c]·I." },
            { t: "Percentil de una puntuación", n: true, d: "k = {[(Pₖ − Lᵢ)/I]·n_c + n_d}·100 / n. Se redondea al entero más próximo (91,5 → 92). Si la puntuación es límite entre dos intervalos, cualquiera de los dos da lo mismo (10,5 → P63)." },
            { t: "Cuartiles", n: true, d: "Tres valores que dividen la distribución en cuatro partes iguales: Q₁ = P25, Q₂ = P50 = Md, Q₃ = P75. Sirven para la amplitud intercuartil." },
            { t: "Deciles", n: true, d: "Nueve valores que dividen la distribución en diez partes: D₁ = P10 … D₅ = P50 = Md … D₉ = P90." }
          ]}
        ]
      },
      escalaDesde: 1800,
      linea: [
        { y: 1835, l: "1835", g: "Ciencia", x: true, t: "Quetelet y el «hombre medio»", d: "Populariza la media aritmética para describir poblaciones humanas. Ampliación." },
        { y: 1882, l: "1882-1885", g: "Ciencia", x: true, t: "Galton: mediana, cuartiles y percentiles", d: "Galton populariza los términos mediana, cuartil y percentil para ordenar puntuaciones. Ampliación." },
        { y: 1895, l: "1895", g: "Ciencia", x: true, t: "Karl Pearson acuña «moda»", d: "Nombre del valor más frecuente de una distribución. Ampliación." },
        { y: 1999, l: "1999", g: "Definición", n: true, t: "Amón: la media como centro de gravedad", d: "Desde una perspectiva geométrica, la media aritmética es el «centro de gravedad» de la distribución de frecuencias." },
        { y: 2019, l: "2019", g: "Investigación", t: "Manual, tema 2", d: "Cuadro 2.1: nominal → Mo; ordinal → Mo y Md; intervalo y razón → Mo, Md y X̄. Los percentiles se usarán en Psicometría para los baremos." }
      ]
    },
    // ------------------------------------------------------------------ TEMA 3
    {
      n: 3,
      titulo: "Medidas de variabilidad y forma",
      resumen: "Amplitud total, varianza, desviación típica, cuasivarianza, coeficiente de variación y amplitud intercuartil; asimetría (Pearson y Fisher) y curtosis; diagrama de caja; puntuaciones diferenciales y típicas.",
      mapa: {
        t: "Medidas de variabilidad y forma",
        d: "Tema 3 del manual. Muy preguntado: varianza y desviación típica con tabla agrupada, coeficiente de variación para comparar grupos, amplitud intercuartil y diagrama de caja, índice de Pearson, puntuaciones típicas y transformaciones lineales.",
        c: [
          { t: "Variabilidad o dispersión", c: [
            { t: "Qué es", d: "Grado en que las puntuaciones se asemejan o diferencian entre sí, o se aproximan o alejan de una medida de tendencia central. Menos variabilidad = muestra más homogénea." },
            { t: "Dos tipos de índices", d: "Los que miden cuánto difieren las puntuaciones entre sí (amplitud total, amplitud intercuartil) y los que miden la dispersión respecto a la media (varianza, desviación típica). Para comparar distribuciones: coeficiente de variación." }
          ]},
          { t: "Amplitud total o rango", c: [
            { t: "Fórmula", d: "AT = X_máx − X_mín. Con intervalos: LSE del intervalo máximo menos LIE del mínimo." },
            { t: "Inconveniente", d: "Usa muy poca información y solo es sensible a los valores extremos. Se da como información complementaria." }
          ]},
          { t: "Desviación media", c: [
            { t: "Por qué no el promedio de desviaciones", d: "Σ(Xᵢ − X̄) siempre vale 0." },
            { t: "DM", d: "DM = Σ|Xᵢ − X̄| / n. Se usa muy poco: el valor absoluto la hace poco manejable matemáticamente." }
          ]},
          { t: "Varianza y desviación típica", n: true, c: [
            { t: "Varianza", n: true, d: "S²ₓ: «promedio de los cuadrados de las desviaciones de las puntuaciones con respecto a la media». S² = Σ(Xᵢ − X̄)²/n = ΣXᵢ²/n − X̄²." },
            { t: "Con tabla", n: true, d: "S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄² = Σpᵢ Xᵢ² − X̄². Con intervalos, Xᵢ = punto medio." },
            { t: "Unidades", n: true, d: "La varianza está en las unidades de la variable al cuadrado (metros²). La desviación típica Sₓ = √S², en las mismas unidades que la variable: por eso se usa más." },
            { t: "Propiedades", n: true, d: "1) Usan todas las puntuaciones. 2) Miden la variabilidad respecto a la media: solo si conviene usar la media. 3) Nunca son negativas; valen 0 solo si todas las puntuaciones son iguales. 4) Si Y = bX + a: S²ᵧ = b²S²ₓ y Sᵧ = |b|Sₓ. Sumar una constante no cambia la dispersión." },
            { t: "Cuasivarianza", n: true, d: "S²ₙ₋₁ = Σ(Xᵢ − X̄)²/(n − 1). Su raíz es la cuasidesviación típica. Se usan en inferencia como estimadores de la varianza y desviación típica poblacionales (tema 10)." }
          ]},
          { t: "Coeficiente de variación", n: true, c: [
            { t: "Fórmula", n: true, d: "CV = (Sₓ / X̄)·100. Se expresa en porcentaje y no depende de las unidades: es un índice de variabilidad relativa. Definido para X̄ > 0." },
            { t: "Cuándo", n: true, d: "Para comparar la dispersión de dos conjuntos de puntuaciones, sean de la misma variable o de distintas. La desviación típica solo vale si las dos medias son iguales." },
            { t: "Ejemplo del manual", n: true, d: "Grupo 1: X̄ = 11,5, S = 6,91 → CV = 60,09 %. Grupo 2: X̄ = 7,75, S = 5,36 → CV = 69,16 %. El grupo 2 es más disperso aunque su S sea menor." },
            { t: "Sin datos de dispersión", n: true, d: "Si solo conoces las medias (A = 15 y B = 50), no se puede saber qué grupo es más heterogéneo." }
          ]},
          { t: "Amplitud intercuartil", n: true, c: [
            { t: "Fórmula", n: true, d: "A_IQ = Q₃ − Q₁ = P75 − P25. Informa de la dispersión del 50 % central de las puntuaciones." },
            { t: "Cuándo", n: true, d: "Índice resistente de dispersión para distribuciones asimétricas, junto con la mediana. Ej.: P75 = 13,63 y P25 = 4,35 → A_IQ = 9,28." }
          ]},
          { t: "Asimetría", n: true, c: [
            { t: "Qué indica", d: "Grado en que las puntuaciones se reparten por debajo y por encima de la tendencia central." },
            { t: "Índice de Pearson", n: true, d: "A_P = (X̄ − Mo)/Sₓ. Adimensional y solo para distribuciones unimodales (no se puede con una bimodal). Simétrica: X̄ = Mo y A_P = 0. Positiva: X̄ > Mo, A_P > 0. Negativa: Mo > X̄, A_P < 0." },
            { t: "Índice de Fisher", n: true, d: "A_F = Σnᵢ(Xᵢ − X̄)³ / (n·S³ₓ). Usa todas las puntuaciones: el mejor índice de asimetría. 0 simétrica; > 0 positiva; < 0 negativa. Ejemplo del manual: −0,303 → asimétrica negativa." }
          ]},
          { t: "Curtosis", n: true, c: [
            { t: "Índice", n: true, d: "C_r = Σnᵢ(Xᵢ − X̄)⁴ / (n·S⁴ₓ) − 3. Referencia: la curva normal." },
            { t: "Interpretación", n: true, d: "C_r = 0 mesocúrtica (como la normal); C_r > 0 leptocúrtica (más apuntada); C_r < 0 platicúrtica (más aplastada). Ejemplo del manual: −0,224 → platicúrtica." }
          ]},
          { t: "Diagrama de caja", n: true, c: [
            { t: "Origen y uso", n: true, d: "Gráfico de caja y bigotes (box-plot), propuesto por Tukey (1977). Sirve para estudiar la asimetría de una variable cuantitativa y detectar valores atípicos (outliers)." },
            { t: "Partes", n: true, d: "La caja va de Q₁ a Q₃ (su altura es la A_IQ); la línea interior es la mediana (Q₂). Los bigotes llegan al mínimo y al máximo que no son atípicos. Los atípicos se dibujan como círculos." },
            { t: "Límites de atípicos", n: true, d: "Lᵢ = Q₁ − 1,5·A_IQ; Lₛ = Q₃ + 1,5·A_IQ. Ej.: Q₁ = 4,75, Q₃ = 10,17, A_IQ = 5,42 → Lₛ = 18,3, así que 22 es atípico y el bigote acaba en 17." },
            { t: "Leer la asimetría", n: true, d: "Bigotes iguales y mismos atípicos a cada lado: aproximadamente simétrica. Bigotes iguales pero más atípicos en una cola: asimetría (Pardo, Ruiz y San Martín, 2009). Bigotes de distinta longitud: asimétrica (bigote superior más largo = positiva)." }
          ]},
          { t: "Puntuaciones diferenciales y típicas", n: true, c: [
            { t: "Directas", d: "Las que se obtienen al medir (Xᵢ). Por sí solas no dicen si un valor es alto o bajo." },
            { t: "Diferenciales", n: true, d: "xᵢ = Xᵢ − X̄. Indican si la puntuación está en la media, por debajo o por encima. Media 0 y varianza igual a la de las directas." },
            { t: "Típicas o tipificadas", n: true, d: "zᵢ = (Xᵢ − X̄)/Sₓ: número de desviaciones típicas que se aparta de la media. Tipificación = obtenerlas. Media 0 y varianza 1. Permiten comparar sujetos y variables distintas." },
            { t: "Transformar típicas", n: true, d: "Si V = 14 + 4z → media 14 y varianza 16. Si I = 25 + 10·H (H típica) → media 25 y varianza 100." }
          ]}
        ]
      },
      escalaDesde: 1880,
      linea: [
        { y: 1894, l: "1894", g: "Ciencia", x: true, t: "Pearson acuña «desviación típica»", d: "Karl Pearson introduce el término standard deviation. Ampliación." },
        { y: 1895, l: "1895", g: "Ciencia", x: true, t: "Pearson: asimetría", d: "Pearson propone medir la asimetría con la distancia entre media y moda en unidades de desviación típica. Ampliación." },
        { y: 1905, l: "1905", g: "Ciencia", x: true, t: "Curtosis, leptocúrtica y platicúrtica", d: "Pearson pone nombre al apuntamiento y a sus tipos. Ampliación." },
        { y: 1918, l: "1918", g: "Ciencia", x: true, t: "Fisher acuña «varianza»", d: "R. A. Fisher llama varianza al cuadrado de la desviación típica. Ampliación." },
        { y: 1977, l: "1977", g: "Ciencia", n: true, t: "Tukey: diagrama de caja", d: "Propone el gráfico de caja y bigotes para ver la asimetría y los valores atípicos." },
        { y: 2009, l: "2009", g: "Investigación", t: "Pardo, Ruiz y San Martín", d: "Criterio del manual: bigotes iguales pero más atípicos en una cola también indican asimetría." }
      ]
    },
    // ------------------------------------------------------------------ TEMA 4
    {
      n: 4,
      titulo: "Relación entre variables I",
      resumen: "Relación entre dos variables cualitativas: tabla de contingencia, frecuencias conjuntas, marginales y condicionadas, diagramas de barras, χ², C de contingencia, V de Cramer y φ. Relación entre ordinales: Spearman.",
      mapa: {
        t: "Relación entre variables I",
        d: "Tema 4 del manual. En todos los exámenes cae al menos un cálculo con una tabla de contingencia: χ², C (y su máximo), V de Cramer o φ. También qué tipo de frecuencia es un dato y qué coeficiente usar.",
        c: [
          { t: "Qué índice según las variables", n: true, c: [
            { t: "Dos cualitativas", d: "¿Hay relación entre el sexo y el trastorno? χ² para la independencia y C, V y φ para la fuerza de la asociación." },
            { t: "Dos ordinales", d: "Pocos valores: como las cualitativas. Muchos valores: Spearman." },
            { t: "Dos cuantitativas", d: "Pearson (tema 5) y regresión para predecir." },
            { t: "Dicotómica y cuantitativa", d: "Biserial puntual (tema 5): ¿mide la pregunta lo mismo que el examen?" }
          ]},
          { t: "Asociación", c: [
            { t: "Definición", d: "Hay asociación si existe algún patrón de emparejamiento entre los valores: la distribución de los valores de una variable difiere en función de los valores de la otra (nacionalidad de los turistas y tipo de alojamiento)." },
            { t: "Tres estrategias", d: "Tabla de contingencia, análisis gráfico e índices globales de asociación." }
          ]},
          { t: "Tabla de contingencia", n: true, c: [
            { t: "Qué es", d: "Tabla de doble entrada: distribución de frecuencias clasificada según los valores de las dos variables (una en filas y otra en columnas)." },
            { t: "Frecuencias conjuntas nᵢⱼ", n: true, d: "Número de casos que toman a la vez el valor xᵢ y el yⱼ (14 hombres del grupo control). Su suma es n." },
            { t: "Frecuencias marginales", n: true, d: "Totales de cada valor de una sola variable (23 hombres; 20 del grupo control). Sus sumas dan n. El conjunto es la distribución marginal." },
            { t: "Distribución condicionada", n: true, d: "Observaciones de cada valor de una variable cuando la otra toma un valor concreto (una sola fila o una sola columna). Comparar las condicionadas es lo que muestra si hay relación." },
            { t: "Tres porcentajes", n: true, d: "Del total (nᵢⱼ/n·100); condicionado a X o por fila (sobre el total de la fila; suma 100 en cada fila); condicionado a Y o por columna (sobre el total de la columna)." },
            { t: "Relación simétrica o asimétrica", n: true, d: "Asimétrica: una variable explica la otra (el sexo puede explicar el bachillerato) y los porcentajes se calculan en el sentido de la variable explicativa. Simétrica (sexo y grupo asignado al azar): cualquier porcentaje vale." }
          ]},
          { t: "Diagramas de barras conjuntos", n: true, c: [
            { t: "Cuándo", d: "Al menos una de las dos variables es cualitativa. Una variable en el eje horizontal y la otra con colores (leyenda)." },
            { t: "Barras adosadas", n: true, d: "Para cada valor de X, una barra al lado de otra por cada valor de Y. Comparación rápida. Suele ir en frecuencias o porcentajes del total. En el eje se pone la variable con más valores." },
            { t: "Barras apiladas", n: true, d: "Una barra por cada valor, dividida en colores. La más adecuada para porcentajes condicionados (cada barra suma 100 %)." }
          ]},
          { t: "χ² (chi-cuadrado)", n: true, c: [
            { t: "Para qué", n: true, d: "Comprobar si dos variables cualitativas son independientes, comparando frecuencias empíricas (observadas) con teóricas (esperadas si fueran independientes)." },
            { t: "Fórmula", n: true, d: "χ² = ΣΣ(nₑ − nₜ)² / nₜ, sumando todas las casillas." },
            { t: "Frecuencia teórica", n: true, d: "nₜ = (total de la fila × total de la columna) / n. Ej.: 23·20/40 = 11,5." },
            { t: "Características", n: true, d: "Valores de 0 a +∞; nunca negativo. Vale 0 solo si en todas las casillas nₑ = nₜ. Requiere n grande: frecuencia esperada ≥ 5 en un 80 % de las casillas y ≥ 1 en todas. Sirve para la independencia, no para la intensidad." },
            { t: "Limitaciones", n: true, d: "No tiene máximo, así que es difícil de interpretar. Si se multiplican todas las frecuencias por una constante, χ² aumenta aunque las proporciones sean iguales: solo se compara en tablas del mismo tamaño I × J y con el mismo n." }
          ]},
          { t: "Coeficiente C de contingencia", n: true, c: [
            { t: "Fórmula", n: true, d: "C = √[χ² / (χ² + n)]. Para tablas de cualquier dimensión." },
            { t: "Valores", n: true, d: "≥ 0 y < 1: nunca llega a 1 (haría falta n = 0). 0 si χ² = 0." },
            { t: "C máximo", n: true, d: "Si filas = columnas = k: C_máx = √[(k − 1)/k]. 2 × 2 → 0,707; 3 × 3 → 0,816. Con filas ≠ columnas no se conoce el máximo." },
            { t: "Ejemplo", d: "Sexo × bachillerato sin Artes (2 × 2, n = 34): χ² = 2,846 → C = 0,277 sobre un máximo de 0,707: relación entre baja y moderada." }
          ]},
          { t: "V de Cramer", n: true, c: [
            { t: "Fórmula", n: true, d: "V = √[χ² / (n·(m − 1))], con m = el menor entre el número de filas y de columnas." },
            { t: "Valores", n: true, d: "De 0 (independencia perfecta) a 1 (asociación perfecta)." },
            { t: "Interpretación", n: true, d: "Es raro pasar de 0,6, que se toma como máximo habitual: un 0,3 se interpreta como valor intermedio, no bajo. Sexo × grupo: V = 0,253, bajo pero cerca de intermedio." }
          ]},
          { t: "Coeficiente φ (phi)", n: true, c: [
            { t: "Cuándo", n: true, d: "Dos variables dicotómicas (tabla 2 × 2)." },
            { t: "Fórmula", n: true, d: "φ = (n₁₁·n₂₂ − n₁₂·n₂₁) / √(n₁₊·n₂₊·n₊₁·n₊₂)." },
            { t: "Valores", n: true, d: "Entre −1 y 1. Positivo: tienden a estar en 1 en las dos variables o en 0 en las dos. Negativo: 1 en una y 0 en la otra. Equivale al Pearson con variables dicotómicas y coincide en valor absoluto con la V de Cramer." },
            { t: "Politómicas", d: "Hay una variante para politómicas, pero no tiene máximo y se desaconseja." },
            { t: "Ejemplo", d: "Sexo × grupo: (14·11 − 9·6)/√(23·17·20·20) = 100/395,47 = 0,253." }
          ]},
          { t: "Variables ordinales: Spearman", n: true, c: [
            { t: "Pocos valores", d: "Tablas de contingencia; para la fuerza, índices ordinales como la d de Sommers o Gamma (no entran)." },
            { t: "Muchos valores", d: "Spearman o tau-b de Kendall (en el manual, solo Spearman)." },
            { t: "Cuándo", n: true, d: "Variables ordinales o cuantitativas que no se distribuyen normalmente. Se basa en los rangos, no en los valores." },
            { t: "Cálculo", n: true, d: "Se asignan rangos a cada variable por separado (empates: rango promedio). r_s = 1 − 6Σdᵢ² / [n(n² − 1)], con dᵢ = rango(Xᵢ) − rango(Yᵢ)." },
            { t: "Interpretación", n: true, d: "De −1 a +1. Signo = dirección (directa o inversa); valor absoluto = fuerza. Cerca de 0: apenas relación. Ejemplo del manual: −0,806." },
            { t: "Con Pearson", d: "Sin empates, es idéntico al Pearson aplicado a los rangos. Con empates se recomienda el Pearson sobre los rangos." }
          ]}
        ]
      },
      escalaDesde: 1890,
      linea: [
        { y: 1900, l: "1900", g: "Ciencia", x: true, t: "Pearson: el χ²", d: "Karl Pearson publica la prueba chi-cuadrado. En el mismo año, Yule propone su coeficiente Q de asociación. Ampliación." },
        { y: 1904, l: "1904", g: "Ciencia", x: true, t: "Spearman y el coeficiente C", d: "Charles Spearman propone la correlación por rangos y Pearson el coeficiente de contingencia C. Ampliación." },
        { y: 1912, l: "1912", g: "Ciencia", x: true, t: "Yule: el coeficiente φ", d: "Yule sistematiza las medidas de asociación para tablas 2 × 2, entre ellas φ. Ampliación." },
        { y: 1938, l: "1938", g: "Ciencia", x: true, t: "Tau de Kendall", d: "Alternativa a Spearman que el manual cita pero no desarrolla. Ampliación." },
        { y: 1946, l: "1946", g: "Ciencia", x: true, t: "Cramér: la V", d: "Harald Cramér propone la V, con máximo 1 en cualquier tabla. Ampliación." },
        { y: 2016, l: "Mayo 2016-2017", g: "Investigación", t: "Ranking ATP (ejercicio del manual)", d: "Djokovic, Federer, Murray, Wawrinka y Nadal: para relacionar los dos rankings se usa Spearman (r_s = 0,5)." }
      ]
    },
    // ------------------------------------------------------------------ TEMA 5
    {
      n: 5,
      titulo: "Relación entre variables II",
      resumen: "Dos variables cuantitativas: diagrama de dispersión, covarianza y correlación de Pearson (y sus casos particulares: Spearman, φ y biserial puntual); tabla de coeficientes; regresión lineal simple y múltiple.",
      mapa: {
        t: "Relación entre variables II",
        d: "Tema 5 del manual. Siempre caen covarianza o Pearson con una tabla, una predicción con la recta de regresión y el coeficiente de determinación o la varianza error. También qué coeficiente usar según el tipo de variable.",
        c: [
          { t: "Diagrama de dispersión", n: true, c: [
            { t: "Qué es", d: "También «nube de puntos». Una variable en abscisas y otra en ordenadas; cada par de datos es un punto. Primera aproximación a la relación entre dos cuantitativas." },
            { t: "Relación lineal directa", n: true, d: "Valores altos en X se emparejan con altos en Y, intermedios con intermedios y bajos con bajos (horas de estudio y nota)." },
            { t: "Relación lineal inversa", n: true, d: "Valores altos en X con bajos en Y y viceversa (calorías ingeridas y gravedad de la anorexia)." },
            { t: "Relación lineal nula", d: "No hay emparejamiento sistemático (edad y motivación de estudiantes de la UNED)." },
            { t: "Relación no lineal", n: true, d: "Ley de Yerkes-Dodson: activación (arousal) y rendimiento en U invertida. Hay relación, pero curvilínea: la covarianza y Pearson no la detectan (r = −0,079)." }
          ]},
          { t: "Covarianza", n: true, c: [
            { t: "Fórmula", n: true, d: "Sₓᵧ = Cov(X, Y) = ΣXᵢYᵢ / n − X̄·Ȳ. Variación conjunta de dos variables." },
            { t: "Signo", n: true, d: "Positiva si la relación es directa, negativa si es inversa y en torno a 0 si es nula. Calorías-anorexia: −957; edad-motivación: 0." },
            { t: "Limitación", n: true, d: "No tiene mínimo ni máximo conocidos y depende de las unidades: una covarianza de 2450 no indica más relación que una de 245 si las variables están en unidades distintas." }
          ]},
          { t: "Correlación de Pearson", n: true, c: [
            { t: "Fórmulas", n: true, d: "rₓᵧ = Sₓᵧ / (Sₓ·Sᵧ), o bien rₓᵧ = [nΣXY − ΣXΣY] / {√[nΣX² − (ΣX)²]·√[nΣY² − (ΣY)²]}. Ej.: motivación y rendimiento → 0,746." },
            { t: "Interpretación", n: true, d: "Primero el valor absoluto (fuerza) y luego el signo (dirección). Entre −1 y +1: ±1 correlación lineal perfecta, 0 ausencia de correlación lineal." },
            { t: "Características", n: true, d: "Simétrico (rₓᵧ = rᵧₓ). Su valor absoluto no cambia con transformaciones lineales (Y₂ = 2Y + 3 → la misma r), y si una variable es transformación lineal de la otra, r = ±1. Correlación no implica causalidad (hace falta un diseño experimental). Puede deberse a terceras variables (estatura y razonamiento abstracto en Primaria, por la edad)." },
            { t: "Solo lineal", n: true, d: "Un r cercano a 0 indica que no hay relación lineal, pero no descarta una relación no lineal." }
          ]},
          { t: "Casos particulares de Pearson", n: true, c: [
            { t: "Ordinales: Spearman", n: true, d: "Sale de Pearson aplicado a rangos. Sin empates da lo mismo; con empates hay que usar Pearson sobre los rangos (ejemplo: r_s = 0,703 frente a r = 0,683)." },
            { t: "Dicotómicas: φ", n: true, d: "φ es Pearson con variables codificadas 0 y 1; se calcula más rápido desde la tabla de contingencia (0,253 en ambos casos)." },
            { t: "Dicotómica y cuantitativa: biserial puntual", n: true, d: "r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(p·q). X̄ₚ = media del grupo con 1; X̄_q = media del grupo con 0; Sₓ de todos; p y q = proporciones de 1 y de 0. Muy usada en Psicometría (pregunta acertada o no frente a la nota total)." },
            { t: "Dicotomizada", n: true, d: "Si la variable tiene un continuo latente (peso alto/bajo) se usa la correlación biserial, no la biserial puntual. El sexo es dicotómica, no dicotomizada." }
          ]},
          { t: "Tabla 5.3: qué coeficiente usar", n: true, c: [
            { t: "Cualitativa × cualitativa", n: true, d: "χ², C de contingencia, V de Cramer. Si las dos son dicotómicas, además φ, Q de Yule y Kappa." },
            { t: "Ordinal × cualitativa u ordinal", n: true, d: "χ², C, V; entre ordinales: Spearman, Kendall, Goodman y Kruskal." },
            { t: "Cuantitativa × dicotómica", n: true, d: "Correlación biserial puntual (biserial si es dicotomizada)." },
            { t: "Cuantitativa × cuantitativa", n: true, d: "Covarianza y correlación de Pearson. Si no son normales, Spearman." }
          ]},
          { t: "Regresión lineal simple", n: true, c: [
            { t: "Origen", n: true, d: "Sir Francis Galton (1822-1911): los hijos de padres altos eran más altos que la media, pero no tanto como sus padres (y al revés con los bajos): «regresión a la media»." },
            { t: "Ecuación", n: true, d: "Y'ᵢ = a + bXᵢ. Y' = variable pronosticada o criterio; X = predictora o predictor." },
            { t: "Correlación frente a regresión", n: true, d: "La correlación es simétrica (mismo estatus de las variables); la regresión es asimétrica o direccional: no es igual la recta de Y sobre X que la de X sobre Y." },
            { t: "Tres fases", d: "1) Identificar el modelo (calcular a y b); 2) valorarlo (capacidad predictiva); 3) aplicarlo para predecir." },
            { t: "Pendiente b", n: true, d: "Cuánto cambia Y por cada unidad que aumenta X. b = [nΣXY − ΣXΣY] / [nΣX² − (ΣX)²] = rₓᵧ·Sᵧ/Sₓ. Tiene el signo de r." },
            { t: "Origen a", n: true, d: "Valor de Y cuando X = 0 (donde la recta corta el eje de ordenadas). a = Ȳ − bX̄." },
            { t: "Mínimos cuadrados", n: true, d: "Eᵢ = Yᵢ − Y'ᵢ. Se eligen a y b que hacen mínima la suma de errores al cuadrado: es la recta que mejor se ajusta a la nube de puntos." },
            { t: "Ejemplo", d: "Y' = 0,989 + 0,638X: a un estudiante con motivación 5 se le pronostica un rendimiento de 4,179." }
          ]},
          { t: "Valorar el modelo", n: true, c: [
            { t: "Varianza error", n: true, d: "S²_E = S²ᵧ.ₓ = ΣE²/n − Ē²: varianza de los errores al pronosticar Y desde X. También «error cuadrático medio». Cuanto menor, mejores pronósticos (ejemplo: 2,021)." },
            { t: "Coeficiente de determinación", n: true, d: "r²ₓᵧ: proporción de varianza de Y explicada por X. Entre 0 y 1; no depende de las unidades. 0,746² = 0,557 → el 55,7 % del rendimiento se explica por la motivación." },
            { t: "Propiedades", n: true, d: "Ē = 0; media de Y' = Ȳ; S²ᵧ = S²ᵧ' + S²ᵧ.ₓ; r² = S²ᵧ' / S²ᵧ; 1 − r² = S²ᵧ.ₓ / S²ᵧ (proporción NO explicada)." }
          ]},
          { t: "Regresión lineal múltiple", n: true, c: [
            { t: "Idea", d: "Varias predictoras mejoran la predicción: los modelos múltiples son más realistas." },
            { t: "R² con dos predictoras", n: true, d: "R²ᵧ.₁₂ = (r²ᵧ₁ + r²ᵧ₂ − 2·rᵧ₁·rᵧ₂·r₁₂) / (1 − r²₁₂)." },
            { t: "Ejemplo del manual", d: "Calificación PAU con horas de estudio (r = 0,584) y ansiedad (r = −0,793), r₁₂ = −0,185: R² = 0,827, mucho mayor que 0,341 o 0,629 por separado. Y' = 5,714 + 0,226X₁ − 0,214X₂." },
            { t: "Matriz de correlaciones", d: "Tabla con tantas filas y columnas como variables, con la correlación de cada par en cada casilla." }
          ]}
        ]
      },
      escalaDesde: 1800,
      linea: [
        { y: 1805, l: "1805", g: "Ciencia", x: true, t: "Mínimos cuadrados", d: "Legendre publica el método de mínimos cuadrados, el criterio con el que se calcula la recta de regresión. Ampliación." },
        { y: 1822, l: "1822-1911", g: "Psicología", n: true, t: "Sir Francis Galton", d: "Estudiando la estatura de padres e hijos descubre la «regresión a la media» y busca la ecuación (una recta) para predecir una variable desde otra." },
        { y: 1886, l: "1886", g: "Ciencia", x: true, t: "Galton publica la regresión", d: "«Regression towards mediocrity in hereditary stature». Ampliación." },
        { y: 1896, l: "1896", g: "Ciencia", x: true, t: "Correlación de Pearson", d: "Karl Pearson formaliza el coeficiente de correlación producto-momento. Ampliación." },
        { y: 1908, l: "1908", g: "Psicología", x: true, t: "Ley de Yerkes-Dodson", d: "Activación y rendimiento en U invertida: ejemplo del manual de relación no lineal. La fecha es ampliación." },
        { y: 1999, l: "1999", g: "Investigación", t: "Amón", d: "Referencia del manual para profundizar en la deducción de las fórmulas de mínimos cuadrados." }
      ]
    }
  ]
});
