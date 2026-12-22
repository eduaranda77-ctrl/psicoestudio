// Introducción al Análisis de Datos: contenido de los temas 1 a 10 (descriptiva, probabilidad e inferencia).
// Fuente: manual «Introducción al Análisis de Datos. Aplicaciones en Psicología y Ciencias de la Salud»
// (Suárez Falcón, Recio Saboya, San Luis Costas y Pozo Cabanillas, 2.ª ed., Sanz y Torres, 2019)
// y preguntas de exámenes oficiales anteriores (enero, febrero y septiembre, 2021-2026).
// Nodo del mapa: { t: título, d: detalle, n: true si es pregunta frecuente de examen, x: true si es ampliación (no viene en el manual), c: [hijos] }
// Esta asignatura no tiene línea de tiempo (decisión de Edu, 2026-12-22): la app oculta la pestaña cuando un tema no trae «linea».
window.ASIGNATURAS = window.ASIGNATURAS || [];
window.ASIGNATURAS.push({
 "id": "datos",
 "nombre": "Introducción al Análisis de Datos",
 "corto": "Análisis de Datos",
 "color": "#5b2a86",
 "fuente": "del manual",
 "marca": "Examen",
 "marcaLarga": "pregunta frecuente de examen",
 "nota": "Resumen redactado a partir del manual (Suárez Falcón et al., 2019) y de las preguntas de exámenes oficiales anteriores. El examen tiene unas 25 preguntas de 3 opciones de los 10 temas; casi todas son ejercicios con una tabla o un gráfico. Los ejemplos, tablas y gráficas de los resúmenes y los ejercicios de práctica son propios, salvo los que indican «ejemplo X.Y» del manual.",
 "temas": [
  {
   "n": 1,
   "titulo": "Conceptos básicos y organización de datos",
   "resumen": "Qué es la estadística, población y muestra, parámetro y estadístico, las cuatro escalas de medida de Stevens, tipos de variables, distribuciones de frecuencias, intervalos y límites, gráficos y forma de una distribución.",
   "mapa": {
    "t": "Conceptos básicos y organización de datos",
    "d": "Tema 1 del manual. En casi todos los exámenes caen 2 o 3 preguntas: qué tipo de variable es, qué amplitud tiene el intervalo, qué gráfico usar y qué forma tiene la distribución.",
    "c": [
     {
      "t": "La estadística en Psicología",
      "c": [
       {
        "t": "Teórica y aplicada",
        "d": "La teórica se ocupa de los aspectos matemáticos formales y normativos; la aplicada, de su uso en un campo concreto (bioestadística, psicoestadística, socioestadística). Para la aplicada se propone el nombre «análisis de datos» (Botella, Suero y Ximénez, 2012; Garriga et al., 2009; Merino et al., 2007)."
       },
       {
        "t": "Disraeli",
        "d": "«Hay tres tipos de mentiras: las mentiras, las grandes mentiras y las estadísticas». La estadística da las herramientas para valorar de forma crítica la información."
       },
       {
        "t": "Método científico",
        "d": "Desde la ciencia moderna (s. XVII) es la fuente de conocimiento más usada (Navas, 2001). Es sistemático (etapas definidas) y replicable (otros pueden replicar o refutar los datos). Las ciencias se distinguen por su objeto; la Psicología estudia la conducta."
       },
       {
        "t": "Fases de una investigación",
        "n": true,
        "d": "1) Planteamiento del problema; 2) formulación de hipótesis (solución tentativa); 3) procedimiento de recogida de datos: diseño; 4) análisis de datos; 5) discusión de resultados; 6) informe (Fontes et al., 2010). Esta asignatura se ocupa de las fases 4.ª y 5.ª."
       },
       {
        "t": "Estadística: definición",
        "d": "Rama de las matemáticas que estudia determinadas características de una población: recoge los datos, los agrupa, los organiza en tablas, los representa gráficamente y los analiza para sacar conclusiones."
       },
       {
        "t": "Descriptiva",
        "n": true,
        "d": "Organiza y resume observaciones cuantificadas de una muestra o de la población (tablas, gráficos, valores numéricos). Una variable: tendencia central, variabilidad, asimetría, curtosis (temas 2 y 3). Dos variables: asociación y regresión (temas 4 y 5)."
       },
       {
        "t": "Inferencial",
        "n": true,
        "d": "Hace inferencias sobre una población a partir de los datos de una muestra, basándose en el cálculo de probabilidades (temas 6 a 10)."
       }
      ]
     },
     {
      "t": "Población, muestra, parámetro y estadístico",
      "n": true,
      "c": [
       {
        "t": "Población",
        "n": true,
        "d": "«Conjunto de todos los elementos que cumplen una determinada característica objeto de estudio». Ej.: niños con TDAH de la Comunidad de Madrid."
       },
       {
        "t": "Muestra",
        "n": true,
        "d": "«Subconjunto cualquiera de una población». Se trabaja con muestras por viabilidad; su representatividad se asegura con técnicas de muestreo (tema 9)."
       },
       {
        "t": "Parámetro",
        "n": true,
        "d": "Propiedad descriptiva (una medida) de una población. Letras griegas: μ (media), σ² (varianza), π (proporción)."
       },
       {
        "t": "Estadístico",
        "n": true,
        "d": "Propiedad descriptiva (una medida) de una muestra. Letras latinas: X̄ (media), S² (varianza), P (proporción). Con la inferencia se pronostica el parámetro a partir del estadístico."
       },
       {
        "t": "Trampa típica",
        "n": true,
        "d": "Encuesta del CIS a 1600 españoles mayores de edad: la población son los españoles mayores de edad (no los 1600, que son la muestra) y el 52,5 % que opina que el paro es el problema es un estadístico."
       }
      ]
     },
     {
      "t": "Variables y medición",
      "c": [
       {
        "t": "Variable",
        "d": "«Conjunto de valores resultantes de medir una característica de interés sobre cada elemento individual de una población o muestra». Se nombra con mayúscula latina: Xᵢ, i = 1, 2, …, n."
       },
       {
        "t": "Medición",
        "d": "«Proceso por el cual se asignan números a objetos o sucesos según determinadas reglas». Es previa al análisis. Reto de la Psicología: medir variables no directamente observables."
       },
       {
        "t": "Escala de medida",
        "d": "Conjunto de reglas o modelos para asignar números a las variables. Ej.: escala centígrada (0° congelación, 100° ebullición del agua)."
       },
       {
        "t": "Stevens (1946)",
        "n": true,
        "d": "Cuatro niveles según las relaciones matemáticas que se pueden verificar: nominal, ordinal, de intervalo y de razón."
       }
      ]
     },
     {
      "t": "Las cuatro escalas",
      "n": true,
      "c": [
       {
        "t": "Nominal",
        "n": true,
        "d": "Asignación puramente arbitraria de números o símbolos. Solo igualdad-desigualdad (pertenecer o no a una categoría). Los valores se llaman categorías. Variables cualitativas o categóricas: dicotómicas (2 categorías, sexo) o politómicas (más de 2, estado civil). Ej.: sexo, estado civil, raza, diagnóstico clínico, tipo de fármaco."
       },
       {
        "t": "Ordinal",
        "n": true,
        "d": "Los números indican la extensión relativa en que se posee una característica: igualdad y orden («mayor que», «menor que»), pero no la distancia entre posiciones. Variables cuasicuantitativas. Ej.: severidad leve-moderada-grave, nivel de estudios, nivel socioeconómico, calificación suspenso-aprobado-notable-sobresaliente, ítems tipo Likert, ranking ATP, dureza."
       },
       {
        "t": "De intervalo",
        "n": true,
        "d": "Además, unidad de medida común y constante: tienen sentido las diferencias. El cero es arbitrario (no es ausencia). Ej.: temperatura en °C, inteligencia. Por convención, las puntuaciones de test psicológicos son de intervalo (ansiedad, depresión, motivación, flexibilidad psicológica)."
       },
       {
        "t": "De razón",
        "n": true,
        "d": "Además, cero absoluto (ausencia de la magnitud): tienen sentido los cocientes («el doble que»). Admite igualdad, orden, suma, resta, multiplicación y división. Ej.: longitud, peso, altura, tiempo de reacción, número de aciertos, horas de estudio."
       },
       {
        "t": "Definición operativa",
        "n": true,
        "d": "El nivel depende de cómo se define la variable: «conocimientos de Lengua» = intervalo; «número de aciertos en el examen» = razón. Perseverancia con un test = intervalo; como número de intentos = razón. Discriminación visual sí/no = nominal; veces que discrimina en 20 ensayos = razón."
       },
       {
        "t": "Dicotomizar y politomizar",
        "d": "Categorizar una variable que podría medirse a un nivel superior: dicotomizada (2 categorías, peso alto/bajo de las ratas) o politomizada (3 o más)."
       }
      ]
     },
     {
      "t": "Cuantitativas: discretas y continuas",
      "n": true,
      "c": [
       {
        "t": "Cuantitativas",
        "d": "Las medidas en escala de intervalo y de razón."
       },
       {
        "t": "Continua",
        "n": true,
        "d": "Dados dos valores, siempre se puede encontrar un tercero entre ellos. Ej.: peso (entre 79 y 80 kg caben todos los decimales), miligramos de una hormona en sangre."
       },
       {
        "t": "Discreta",
        "n": true,
        "d": "Adopta valores aislados: entre dos consecutivos no hay ninguno intermedio. Ej.: número de hijos, número de caras al lanzar dos monedas (0, 1, 2)."
       }
      ]
     },
     {
      "t": "Matriz de datos",
      "c": [
       {
        "t": "Codificar",
        "d": "Asignar números a las variables cualitativas y cuasicuantitativas, registrar las cuantitativas y dar un código (blanco o número) a los valores perdidos. Casos en filas y variables en columnas."
       },
       {
        "t": "Depurar",
        "d": "Tratar datos perdidos (no registrados; a veces se imputan) y atípicos (valor muy diferente al resto, por error de grabación o valor extremo; distorsionan los análisis y suelen excluirse). Control de calidad revisando un 5-10 % de los casos."
       },
       {
        "t": "Distribución de frecuencias",
        "d": "Tabla que resume la información de una variable: valores en filas y frecuencias, porcentajes, etc. en columnas. Funciones: organizar, permitir gráficos y facilitar el cálculo de estadísticos."
       }
      ]
     },
     {
      "t": "Frecuencias",
      "n": true,
      "c": [
       {
        "t": "Absoluta nᵢ",
        "d": "Número de veces que se repite cada valor. Su suma es n."
       },
       {
        "t": "Relativa o proporción pᵢ",
        "n": true,
        "d": "pᵢ = nᵢ / n. Ej.: 24 casados de 40 → 0,6."
       },
       {
        "t": "Porcentaje Pᵢ",
        "d": "Pᵢ = pᵢ × 100."
       },
       {
        "t": "Acumuladas",
        "n": true,
        "d": "nₐ: número de veces que se repite cada valor o cualquiera de los inferiores. pₐ = nₐ / n; Pₐ = pₐ × 100. Se acumula siempre del valor más bajo al más alto. No tienen sentido en variables nominales."
       },
       {
        "t": "Truco de examen",
        "n": true,
        "d": "Si un gráfico da frecuencias acumuladas, la absoluta de cada intervalo es la acumulada menos la anterior (15, 36 − 15 = 21, 87 − 36 = 51…)."
       }
      ]
     },
     {
      "t": "Intervalos",
      "n": true,
      "c": [
       {
        "t": "Para qué",
        "d": "Cuando la variable cuantitativa toma muchos valores se agrupa en intervalos. Siempre se pierde información: hay que equilibrar precisión y manejabilidad."
       },
       {
        "t": "Límites aparentes",
        "n": true,
        "d": "Valores que delimitan el intervalo, con la misma unidad que los datos: LIA (valor menor) y LSA (valor mayor). Hay discontinuidad entre un intervalo y el siguiente (1-5, 6-10)."
       },
       {
        "t": "Límites exactos o reales",
        "n": true,
        "d": "Sin discontinuidad. LIE = LIA − media unidad de medida; LSE = LSA + media unidad. Enteros: ±0,5; un decimal: ±0,05; dos decimales: ±0,005 (18,56 → 18,555-18,565)."
       },
       {
        "t": "Punto medio",
        "n": true,
        "d": "PM = (LIE + LSE)/2 = (LIA + LSA)/2. Ej.: 381-400 → 390,5. Es el valor que se usa para calcular índices con datos agrupados."
       },
       {
        "t": "Amplitud",
        "n": true,
        "d": "I = LSE − LIE. Ej.: 381-400 → 400,5 − 380,5 = 20 (no 19). En un gráfico, es la distancia entre dos puntos medios consecutivos."
       },
       {
        "t": "Intervalo abierto",
        "d": "El que no tiene límite inferior o superior («más de 30», «400 o menos»)."
       }
      ]
     },
     {
      "t": "Gráficos",
      "n": true,
      "c": [
       {
        "t": "Cualitativas",
        "n": true,
        "d": "Diagrama de barras (valores en el eje horizontal, frecuencia como altura) y diagrama de sectores (ángulo proporcional a la frecuencia). El único índice adecuado es la moda."
       },
       {
        "t": "Ordinales",
        "d": "Barras o sectores respetando el orden; también barras acumuladas. Índices: mediana, moda y amplitud intercuartil."
       },
       {
        "t": "Cuantitativas discretas",
        "d": "Diagrama de barras y diagrama de líneas."
       },
       {
        "t": "Histograma",
        "n": true,
        "d": "Para cuantitativas continuas agrupadas en intervalos: rectángulos unidos (continuidad) con área proporcional a la frecuencia. En el eje horizontal, los límites exactos o los puntos medios. Puede ser acumulado. El diagrama de barras NO se usa con datos agrupados en intervalos y el de sectores no se usa en cuantitativas."
       },
       {
        "t": "Diagrama de líneas o polígono de frecuencias",
        "d": "Un punto a la altura de la frecuencia en cada valor o punto medio, y se unen. Puede ser acumulativo."
       }
      ]
     },
     {
      "t": "Tendencia central, variabilidad y forma",
      "n": true,
      "c": [
       {
        "t": "Tendencia central",
        "d": "Lugar donde se centra la distribución en la escala (estatura de nacidos en 1950 frente a 1990)."
       },
       {
        "t": "Variabilidad",
        "d": "Grado de concentración de los valores. Homogénea = poca variabilidad (valores cerca del promedio); heterogénea = mucha."
       },
       {
        "t": "Asimetría positiva",
        "n": true,
        "d": "La mayor concentración de puntuaciones está en la parte baja de la escala; cola hacia la derecha. Examen muy difícil."
       },
       {
        "t": "Asimetría negativa",
        "n": true,
        "d": "La mayoría de las puntuaciones están en la parte alta; cola hacia la izquierda. Examen muy fácil."
       },
       {
        "t": "Simétrica",
        "d": "Al dividirla en dos partes iguales, las mitades se superponen. Examen de dificultad intermedia."
       },
       {
        "t": "Curtosis",
        "n": true,
        "d": "Grado de apuntamiento: leptocúrtica (muy apuntada), mesocúrtica (intermedia, como la normal) y platicúrtica (muy aplastada)."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 2,
   "titulo": "Índices de tendencia central y de posición",
   "resumen": "Media aritmética, mediana y moda (cálculo con datos sueltos, tablas e intervalos, propiedades y limitaciones), cuándo usar cada una, y los índices de posición: percentiles, cuartiles y deciles.",
   "mapa": {
    "t": "Índices de tendencia central y de posición",
    "d": "Tema 2 del manual. En el examen casi siempre hay que calcular una media, una mediana o un percentil a partir de una tabla agrupada en intervalos, y alguna pregunta teórica sobre qué índice usar.",
    "c": [
     {
      "t": "Tendencia central",
      "c": [
       {
        "t": "Qué son",
        "d": "Valores centrales que resumen numéricamente la distribución y permiten compararla con otras (autoestima de 100 niños y 100 niñas)."
       },
       {
        "t": "Los tres índices",
        "d": "Media aritmética, mediana y moda."
       }
      ]
     },
     {
      "t": "Media aritmética",
      "n": true,
      "c": [
       {
        "t": "Definición",
        "n": true,
        "d": "Suma de todos los valores observados dividida entre el número de observaciones: X̄ = ΣXᵢ / n. Es el «centro de gravedad» de la distribución (Amón, 1999). Solo para variables cuantitativas (intervalo o razón)."
       },
       {
        "t": "Con frecuencias",
        "n": true,
        "d": "X̄ = Σnᵢ·Xᵢ / n o X̄ = Σpᵢ·Xᵢ. Con intervalos, Xᵢ es el punto medio. Con frecuencias acumuladas NO se puede: antes hay que sacar las absolutas."
       },
       {
        "t": "Aprovecha toda la información",
        "d": "Usa todas las puntuaciones."
       },
       {
        "t": "Propiedad 1",
        "n": true,
        "d": "La suma de las desviaciones respecto a la media es cero: Σ(Xᵢ − X̄) = 0 (con tabla, Σnᵢ(Xᵢ − X̄) = 0)."
       },
       {
        "t": "Propiedad 2",
        "n": true,
        "d": "Si Yᵢ = Xᵢ + a → Ȳ = X̄ + a. Sumar 5 a diez puntuaciones de media 15 → nueva media 20."
       },
       {
        "t": "Propiedad 3",
        "n": true,
        "d": "Si Yᵢ = b·Xᵢ → Ȳ = b·X̄. Juntas: Y = bX + a → Ȳ = bX̄ + a (Y = 10X + 5 con X̄ = 8 → Ȳ = 85)."
       },
       {
        "t": "Media ponderada",
        "n": true,
        "d": "Media de J grupos: X̄p = Σnⱼ·X̄ⱼ / Σnⱼ. No es la media de las medias salvo que todos los grupos tengan el mismo n. También sirve para pesos (prácticas 60 % con media 6 y examen 40 % con media 5 → 5,6)."
       },
       {
        "t": "Limitaciones",
        "n": true,
        "d": "a) No se puede calcular si hay un intervalo abierto en un extremo (no hay punto medio). b) Es sensible a valores extremos: no se recomienda en distribuciones marcadamente asimétricas."
       }
      ]
     },
     {
      "t": "Mediana",
      "n": true,
      "c": [
       {
        "t": "Definición",
        "n": true,
        "d": "Md: «valor que divide la distribución de frecuencias de la variable en dos partes iguales, conteniendo cada una el 50 % de las observaciones». No tiene por qué coincidir con un valor real."
       },
       {
        "t": "Pocos casos",
        "n": true,
        "d": "Ordenar de menor a mayor. n impar: el valor en la posición (n + 1)/2. n par: media de los valores en posiciones n/2 y n/2 + 1."
       },
       {
        "t": "Datos en tabla o intervalos",
        "n": true,
        "d": "Intervalo crítico: el primero cuya nₐ ≥ n/2. Md = Lᵢ + [(n/2 − n_d) / n_c]·I. Lᵢ = límite inferior exacto; n_d = frecuencia acumulada por debajo; n_c = frecuencia del intervalo crítico; I = amplitud."
       },
       {
        "t": "Sin intervalos",
        "d": "Es el mismo cálculo con I = 1 y límites exactos ±0,5 (notas de 40 alumnos: crítico 5,5-6,5 → Md = 5,5 + (20 − 16)/7 = 6,07)."
       },
       {
        "t": "Interpolación",
        "d": "La fórmula supone que las puntuaciones se reparten de forma homogénea dentro de cada intervalo (regla de tres)."
       },
       {
        "t": "Ventajas",
        "n": true,
        "d": "No le afectan los valores extremos (solo usa los centrales): mejor en distribuciones asimétricas. Se puede calcular en ordinales y con intervalos abiertos."
       },
       {
        "t": "Cuándo no se puede",
        "n": true,
        "d": "En variables cualitativas o si el intervalo crítico es el intervalo abierto."
       }
      ]
     },
     {
      "t": "Moda",
      "n": true,
      "c": [
       {
        "t": "Definición",
        "n": true,
        "d": "Mo: «el valor o categoría de la variable con mayor frecuencia absoluta»."
       },
       {
        "t": "Tipos",
        "n": true,
        "d": "Unimodal, bimodal, trimodal… Amodal si todos los valores tienen la misma frecuencia: entonces no se calcula."
       },
       {
        "t": "Cálculo",
        "n": true,
        "d": "Cualitativa: la categoría más frecuente. Cuantitativa sin agrupar: el valor más frecuente. Agrupada: el punto medio del intervalo modal."
       },
       {
        "t": "Características",
        "n": true,
        "d": "Cálculo sencillo y fácil de interpretar. Es el único de los tres índices que se puede calcular en variables cualitativas. Con intervalos abiertos se puede, salvo que el intervalo modal sea el abierto."
       }
      ]
     },
     {
      "t": "Elección del índice",
      "n": true,
      "c": [
       {
        "t": "Primera opción: la media",
        "d": "En ella se basan muchas técnicas. Se desaconseja si la distribución es asimétrica con pocos valores extremos (3, 4, 5, 13, 15: media 8 y Md 5; si 15 pasa a 74, la media sube a 19,8 y la Md sigue en 5)."
       },
       {
        "t": "Segunda: la mediana",
        "d": "Cuando la media no se puede o no conviene."
       },
       {
        "t": "Última: la moda",
        "d": "Si la variable es nominal o la mediana cae en el intervalo abierto."
       },
       {
        "t": "Cuadro 2.1",
        "n": true,
        "d": "Nominal (cualitativa): Mo. Ordinal (cuasicuantitativa): Mo y Md. Intervalo y razón (cuantitativa discreta o continua): Mo, Md y X̄."
       },
       {
        "t": "Simétrica y unimodal",
        "n": true,
        "d": "Media, mediana y moda coinciden (edad en un centro de adultos: 42)."
       }
      ]
     },
     {
      "t": "Índices de posición",
      "n": true,
      "c": [
       {
        "t": "Qué hacen",
        "d": "Informan de la posición relativa de un sujeto respecto a su grupo de referencia. Requieren al menos nivel ordinal. En Psicología se usan para los baremos de los test."
       },
       {
        "t": "Percentiles o centiles",
        "n": true,
        "d": "Los 99 valores que dividen la distribución en 100 partes iguales. Pₖ deja por debajo de sí un porcentaje k de observaciones (k = 1…99)."
       },
       {
        "t": "Cálculo de Pₖ",
        "n": true,
        "d": "Intervalo crítico: el primero con nₐ ≥ n·k/100. Pₖ = Lᵢ + [(n·k/100 − n_d) / n_c]·I."
       },
       {
        "t": "Percentil de una puntuación",
        "n": true,
        "d": "k = {[(Pₖ − Lᵢ)/I]·n_c + n_d}·100 / n. Se redondea al entero más próximo (91,5 → 92). Si la puntuación es límite entre dos intervalos, cualquiera de los dos da lo mismo (10,5 → P63)."
       },
       {
        "t": "Cuartiles",
        "n": true,
        "d": "Tres valores que dividen la distribución en cuatro partes iguales: Q₁ = P25, Q₂ = P50 = Md, Q₃ = P75. Sirven para la amplitud intercuartil."
       },
       {
        "t": "Deciles",
        "n": true,
        "d": "Nueve valores que dividen la distribución en diez partes: D₁ = P10 … D₅ = P50 = Md … D₉ = P90."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 3,
   "titulo": "Medidas de variabilidad y forma",
   "resumen": "Amplitud total, varianza, desviación típica, cuasivarianza, coeficiente de variación y amplitud intercuartil; asimetría (Pearson y Fisher) y curtosis; diagrama de caja; puntuaciones diferenciales y típicas.",
   "mapa": {
    "t": "Medidas de variabilidad y forma",
    "d": "Tema 3 del manual. Muy preguntado: varianza y desviación típica con tabla agrupada, coeficiente de variación para comparar grupos, amplitud intercuartil y diagrama de caja, índice de Pearson, puntuaciones típicas y transformaciones lineales.",
    "c": [
     {
      "t": "Variabilidad o dispersión",
      "c": [
       {
        "t": "Qué es",
        "d": "Grado en que las puntuaciones se asemejan o diferencian entre sí, o se aproximan o alejan de una medida de tendencia central. Menos variabilidad = muestra más homogénea."
       },
       {
        "t": "Dos tipos de índices",
        "d": "Los que miden cuánto difieren las puntuaciones entre sí (amplitud total, amplitud intercuartil) y los que miden la dispersión respecto a la media (varianza, desviación típica). Para comparar distribuciones: coeficiente de variación."
       }
      ]
     },
     {
      "t": "Amplitud total o rango",
      "c": [
       {
        "t": "Fórmula",
        "d": "AT = X_máx − X_mín. Con intervalos: LSE del intervalo máximo menos LIE del mínimo."
       },
       {
        "t": "Inconveniente",
        "d": "Usa muy poca información y solo es sensible a los valores extremos. Se da como información complementaria."
       }
      ]
     },
     {
      "t": "Desviación media",
      "c": [
       {
        "t": "Por qué no el promedio de desviaciones",
        "d": "Σ(Xᵢ − X̄) siempre vale 0."
       },
       {
        "t": "DM",
        "d": "DM = Σ|Xᵢ − X̄| / n. Se usa muy poco: el valor absoluto la hace poco manejable matemáticamente."
       }
      ]
     },
     {
      "t": "Varianza y desviación típica",
      "n": true,
      "c": [
       {
        "t": "Varianza",
        "n": true,
        "d": "S²ₓ: «promedio de los cuadrados de las desviaciones de las puntuaciones con respecto a la media». S² = Σ(Xᵢ − X̄)²/n = ΣXᵢ²/n − X̄²."
       },
       {
        "t": "Con tabla",
        "n": true,
        "d": "S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄² = Σpᵢ Xᵢ² − X̄². Con intervalos, Xᵢ = punto medio."
       },
       {
        "t": "Unidades",
        "n": true,
        "d": "La varianza está en las unidades de la variable al cuadrado (metros²). La desviación típica Sₓ = √S², en las mismas unidades que la variable: por eso se usa más."
       },
       {
        "t": "Propiedades",
        "n": true,
        "d": "1) Usan todas las puntuaciones. 2) Miden la variabilidad respecto a la media: solo si conviene usar la media. 3) Nunca son negativas; valen 0 solo si todas las puntuaciones son iguales. 4) Si Y = bX + a: S²ᵧ = b²S²ₓ y Sᵧ = |b|Sₓ. Sumar una constante no cambia la dispersión."
       },
       {
        "t": "Cuasivarianza",
        "n": true,
        "d": "S²ₙ₋₁ = Σ(Xᵢ − X̄)²/(n − 1). Su raíz es la cuasidesviación típica. Se usan en inferencia como estimadores de la varianza y desviación típica poblacionales (tema 10)."
       }
      ]
     },
     {
      "t": "Coeficiente de variación",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "n": true,
        "d": "CV = (Sₓ / X̄)·100. Se expresa en porcentaje y no depende de las unidades: es un índice de variabilidad relativa. Definido para X̄ > 0."
       },
       {
        "t": "Cuándo",
        "n": true,
        "d": "Para comparar la dispersión de dos conjuntos de puntuaciones, sean de la misma variable o de distintas. La desviación típica solo vale si las dos medias son iguales."
       },
       {
        "t": "Ejemplo del manual",
        "n": true,
        "d": "Grupo 1: X̄ = 11,5, S = 6,91 → CV = 60,09 %. Grupo 2: X̄ = 7,75, S = 5,36 → CV = 69,16 %. El grupo 2 es más disperso aunque su S sea menor."
       },
       {
        "t": "Sin datos de dispersión",
        "n": true,
        "d": "Si solo conoces las medias (A = 15 y B = 50), no se puede saber qué grupo es más heterogéneo."
       }
      ]
     },
     {
      "t": "Amplitud intercuartil",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "n": true,
        "d": "A_IQ = Q₃ − Q₁ = P75 − P25. Informa de la dispersión del 50 % central de las puntuaciones."
       },
       {
        "t": "Cuándo",
        "n": true,
        "d": "Índice resistente de dispersión para distribuciones asimétricas, junto con la mediana. Ej.: P75 = 13,63 y P25 = 4,35 → A_IQ = 9,28."
       }
      ]
     },
     {
      "t": "Asimetría",
      "n": true,
      "c": [
       {
        "t": "Qué indica",
        "d": "Grado en que las puntuaciones se reparten por debajo y por encima de la tendencia central."
       },
       {
        "t": "Índice de Pearson",
        "n": true,
        "d": "A_P = (X̄ − Mo)/Sₓ. Adimensional y solo para distribuciones unimodales (no se puede con una bimodal). Simétrica: X̄ = Mo y A_P = 0. Positiva: X̄ > Mo, A_P > 0. Negativa: Mo > X̄, A_P < 0."
       },
       {
        "t": "Índice de Fisher",
        "n": true,
        "d": "A_F = Σnᵢ(Xᵢ − X̄)³ / (n·S³ₓ). Usa todas las puntuaciones: el mejor índice de asimetría. 0 simétrica; > 0 positiva; < 0 negativa. Ejemplo del manual: −0,303 → asimétrica negativa."
       }
      ]
     },
     {
      "t": "Curtosis",
      "n": true,
      "c": [
       {
        "t": "Índice",
        "n": true,
        "d": "C_r = Σnᵢ(Xᵢ − X̄)⁴ / (n·S⁴ₓ) − 3. Referencia: la curva normal."
       },
       {
        "t": "Interpretación",
        "n": true,
        "d": "C_r = 0 mesocúrtica (como la normal); C_r > 0 leptocúrtica (más apuntada); C_r < 0 platicúrtica (más aplastada). Ejemplo del manual: −0,224 → platicúrtica."
       }
      ]
     },
     {
      "t": "Diagrama de caja",
      "n": true,
      "c": [
       {
        "t": "Origen y uso",
        "n": true,
        "d": "Gráfico de caja y bigotes (box-plot), propuesto por Tukey (1977). Sirve para estudiar la asimetría de una variable cuantitativa y detectar valores atípicos (outliers)."
       },
       {
        "t": "Partes",
        "n": true,
        "d": "La caja va de Q₁ a Q₃ (su altura es la A_IQ); la línea interior es la mediana (Q₂). Los bigotes llegan al mínimo y al máximo que no son atípicos. Los atípicos se dibujan como círculos."
       },
       {
        "t": "Límites de atípicos",
        "n": true,
        "d": "Lᵢ = Q₁ − 1,5·A_IQ; Lₛ = Q₃ + 1,5·A_IQ. Ej.: Q₁ = 4,75, Q₃ = 10,17, A_IQ = 5,42 → Lₛ = 18,3, así que 22 es atípico y el bigote acaba en 17."
       },
       {
        "t": "Leer la asimetría",
        "n": true,
        "d": "Bigotes iguales y mismos atípicos a cada lado: aproximadamente simétrica. Bigotes iguales pero más atípicos en una cola: asimetría (Pardo, Ruiz y San Martín, 2009). Bigotes de distinta longitud: asimétrica (bigote superior más largo = positiva)."
       }
      ]
     },
     {
      "t": "Puntuaciones diferenciales y típicas",
      "n": true,
      "c": [
       {
        "t": "Directas",
        "d": "Las que se obtienen al medir (Xᵢ). Por sí solas no dicen si un valor es alto o bajo."
       },
       {
        "t": "Diferenciales",
        "n": true,
        "d": "xᵢ = Xᵢ − X̄. Indican si la puntuación está en la media, por debajo o por encima. Media 0 y varianza igual a la de las directas."
       },
       {
        "t": "Típicas o tipificadas",
        "n": true,
        "d": "zᵢ = (Xᵢ − X̄)/Sₓ: número de desviaciones típicas que se aparta de la media. Tipificación = obtenerlas. Media 0 y varianza 1. Permiten comparar sujetos y variables distintas."
       },
       {
        "t": "Transformar típicas",
        "n": true,
        "d": "Si V = 14 + 4z → media 14 y varianza 16. Si I = 25 + 10·H (H típica) → media 25 y varianza 100."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 4,
   "titulo": "Relación entre variables I",
   "resumen": "Relación entre dos variables cualitativas: tabla de contingencia, frecuencias conjuntas, marginales y condicionadas, diagramas de barras, χ², C de contingencia, V de Cramer y φ. Relación entre ordinales: Spearman.",
   "mapa": {
    "t": "Relación entre variables I",
    "d": "Tema 4 del manual. En todos los exámenes cae al menos un cálculo con una tabla de contingencia: χ², C (y su máximo), V de Cramer o φ. También qué tipo de frecuencia es un dato y qué coeficiente usar.",
    "c": [
     {
      "t": "Qué índice según las variables",
      "n": true,
      "c": [
       {
        "t": "Dos cualitativas",
        "d": "¿Hay relación entre el sexo y el trastorno? χ² para la independencia y C, V y φ para la fuerza de la asociación."
       },
       {
        "t": "Dos ordinales",
        "d": "Pocos valores: como las cualitativas. Muchos valores: Spearman."
       },
       {
        "t": "Dos cuantitativas",
        "d": "Pearson (tema 5) y regresión para predecir."
       },
       {
        "t": "Dicotómica y cuantitativa",
        "d": "Biserial puntual (tema 5): ¿mide la pregunta lo mismo que el examen?"
       }
      ]
     },
     {
      "t": "Asociación",
      "c": [
       {
        "t": "Definición",
        "d": "Hay asociación si existe algún patrón de emparejamiento entre los valores: la distribución de los valores de una variable difiere en función de los valores de la otra (nacionalidad de los turistas y tipo de alojamiento)."
       },
       {
        "t": "Tres estrategias",
        "d": "Tabla de contingencia, análisis gráfico e índices globales de asociación."
       }
      ]
     },
     {
      "t": "Tabla de contingencia",
      "n": true,
      "c": [
       {
        "t": "Qué es",
        "d": "Tabla de doble entrada: distribución de frecuencias clasificada según los valores de las dos variables (una en filas y otra en columnas)."
       },
       {
        "t": "Frecuencias conjuntas nᵢⱼ",
        "n": true,
        "d": "Número de casos que toman a la vez el valor xᵢ y el yⱼ (14 hombres del grupo control). Su suma es n."
       },
       {
        "t": "Frecuencias marginales",
        "n": true,
        "d": "Totales de cada valor de una sola variable (23 hombres; 20 del grupo control). Sus sumas dan n. El conjunto es la distribución marginal."
       },
       {
        "t": "Distribución condicionada",
        "n": true,
        "d": "Observaciones de cada valor de una variable cuando la otra toma un valor concreto (una sola fila o una sola columna). Comparar las condicionadas es lo que muestra si hay relación."
       },
       {
        "t": "Tres porcentajes",
        "n": true,
        "d": "Del total (nᵢⱼ/n·100); condicionado a X o por fila (sobre el total de la fila; suma 100 en cada fila); condicionado a Y o por columna (sobre el total de la columna)."
       },
       {
        "t": "Relación simétrica o asimétrica",
        "n": true,
        "d": "Asimétrica: una variable explica la otra (el sexo puede explicar el bachillerato) y los porcentajes se calculan en el sentido de la variable explicativa. Simétrica (sexo y grupo asignado al azar): cualquier porcentaje vale."
       }
      ]
     },
     {
      "t": "Diagramas de barras conjuntos",
      "n": true,
      "c": [
       {
        "t": "Cuándo",
        "d": "Al menos una de las dos variables es cualitativa. Una variable en el eje horizontal y la otra con colores (leyenda)."
       },
       {
        "t": "Barras adosadas",
        "n": true,
        "d": "Para cada valor de X, una barra al lado de otra por cada valor de Y. Comparación rápida. Suele ir en frecuencias o porcentajes del total. En el eje se pone la variable con más valores."
       },
       {
        "t": "Barras apiladas",
        "n": true,
        "d": "Una barra por cada valor, dividida en colores. La más adecuada para porcentajes condicionados (cada barra suma 100 %)."
       }
      ]
     },
     {
      "t": "χ² (chi-cuadrado)",
      "n": true,
      "c": [
       {
        "t": "Para qué",
        "n": true,
        "d": "Comprobar si dos variables cualitativas son independientes, comparando frecuencias empíricas (observadas) con teóricas (esperadas si fueran independientes)."
       },
       {
        "t": "Fórmula",
        "n": true,
        "d": "χ² = ΣΣ(nₑ − nₜ)² / nₜ, sumando todas las casillas."
       },
       {
        "t": "Frecuencia teórica",
        "n": true,
        "d": "nₜ = (total de la fila × total de la columna) / n. Ej.: 23·20/40 = 11,5."
       },
       {
        "t": "Características",
        "n": true,
        "d": "Valores de 0 a +∞; nunca negativo. Vale 0 solo si en todas las casillas nₑ = nₜ. Requiere n grande: frecuencia esperada ≥ 5 en un 80 % de las casillas y ≥ 1 en todas. Sirve para la independencia, no para la intensidad."
       },
       {
        "t": "Limitaciones",
        "n": true,
        "d": "No tiene máximo, así que es difícil de interpretar. Si se multiplican todas las frecuencias por una constante, χ² aumenta aunque las proporciones sean iguales: solo se compara en tablas del mismo tamaño I × J y con el mismo n."
       }
      ]
     },
     {
      "t": "Coeficiente C de contingencia",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "n": true,
        "d": "C = √[χ² / (χ² + n)]. Para tablas de cualquier dimensión."
       },
       {
        "t": "Valores",
        "n": true,
        "d": "≥ 0 y < 1: nunca llega a 1 (haría falta n = 0). 0 si χ² = 0."
       },
       {
        "t": "C máximo",
        "n": true,
        "d": "Si filas = columnas = k: C_máx = √[(k − 1)/k]. 2 × 2 → 0,707; 3 × 3 → 0,816. Con filas ≠ columnas no se conoce el máximo."
       },
       {
        "t": "Ejemplo",
        "d": "Sexo × bachillerato sin Artes (2 × 2, n = 34): χ² = 2,846 → C = 0,277 sobre un máximo de 0,707: relación entre baja y moderada."
       }
      ]
     },
     {
      "t": "V de Cramer",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "n": true,
        "d": "V = √[χ² / (n·(m − 1))], con m = el menor entre el número de filas y de columnas."
       },
       {
        "t": "Valores",
        "n": true,
        "d": "De 0 (independencia perfecta) a 1 (asociación perfecta)."
       },
       {
        "t": "Interpretación",
        "n": true,
        "d": "Es raro pasar de 0,6, que se toma como máximo habitual: un 0,3 se interpreta como valor intermedio, no bajo. Sexo × grupo: V = 0,253, bajo pero cerca de intermedio."
       }
      ]
     },
     {
      "t": "Coeficiente φ (phi)",
      "n": true,
      "c": [
       {
        "t": "Cuándo",
        "n": true,
        "d": "Dos variables dicotómicas (tabla 2 × 2)."
       },
       {
        "t": "Fórmula",
        "n": true,
        "d": "φ = (n₁₁·n₂₂ − n₁₂·n₂₁) / √(n₁₊·n₂₊·n₊₁·n₊₂)."
       },
       {
        "t": "Valores",
        "n": true,
        "d": "Entre −1 y 1. Positivo: tienden a estar en 1 en las dos variables o en 0 en las dos. Negativo: 1 en una y 0 en la otra. Equivale al Pearson con variables dicotómicas y coincide en valor absoluto con la V de Cramer."
       },
       {
        "t": "Politómicas",
        "d": "Hay una variante para politómicas, pero no tiene máximo y se desaconseja."
       },
       {
        "t": "Ejemplo",
        "d": "Sexo × grupo: (14·11 − 9·6)/√(23·17·20·20) = 100/395,47 = 0,253."
       }
      ]
     },
     {
      "t": "Variables ordinales: Spearman",
      "n": true,
      "c": [
       {
        "t": "Pocos valores",
        "d": "Tablas de contingencia; para la fuerza, índices ordinales como la d de Sommers o Gamma (no entran)."
       },
       {
        "t": "Muchos valores",
        "d": "Spearman o tau-b de Kendall (en el manual, solo Spearman)."
       },
       {
        "t": "Cuándo",
        "n": true,
        "d": "Variables ordinales o cuantitativas que no se distribuyen normalmente. Se basa en los rangos, no en los valores."
       },
       {
        "t": "Cálculo",
        "n": true,
        "d": "Se asignan rangos a cada variable por separado (empates: rango promedio). r_s = 1 − 6Σdᵢ² / [n(n² − 1)], con dᵢ = rango(Xᵢ) − rango(Yᵢ)."
       },
       {
        "t": "Interpretación",
        "n": true,
        "d": "De −1 a +1. Signo = dirección (directa o inversa); valor absoluto = fuerza. Cerca de 0: apenas relación. Ejemplo del manual: −0,806."
       },
       {
        "t": "Con Pearson",
        "d": "Sin empates, es idéntico al Pearson aplicado a los rangos. Con empates se recomienda el Pearson sobre los rangos."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 5,
   "titulo": "Relación entre variables II",
   "resumen": "Dos variables cuantitativas: diagrama de dispersión, covarianza y correlación de Pearson (y sus casos particulares: Spearman, φ y biserial puntual); tabla de coeficientes; regresión lineal simple y múltiple.",
   "mapa": {
    "t": "Relación entre variables II",
    "d": "Tema 5 del manual. Siempre caen covarianza o Pearson con una tabla, una predicción con la recta de regresión y el coeficiente de determinación o la varianza error. También qué coeficiente usar según el tipo de variable.",
    "c": [
     {
      "t": "Diagrama de dispersión",
      "n": true,
      "c": [
       {
        "t": "Qué es",
        "d": "También «nube de puntos». Una variable en abscisas y otra en ordenadas; cada par de datos es un punto. Primera aproximación a la relación entre dos cuantitativas."
       },
       {
        "t": "Relación lineal directa",
        "n": true,
        "d": "Valores altos en X se emparejan con altos en Y, intermedios con intermedios y bajos con bajos (horas de estudio y nota)."
       },
       {
        "t": "Relación lineal inversa",
        "n": true,
        "d": "Valores altos en X con bajos en Y y viceversa (calorías ingeridas y gravedad de la anorexia)."
       },
       {
        "t": "Relación lineal nula",
        "d": "No hay emparejamiento sistemático (edad y motivación de estudiantes de la UNED)."
       },
       {
        "t": "Relación no lineal",
        "n": true,
        "d": "Ley de Yerkes-Dodson: activación (arousal) y rendimiento en U invertida. Hay relación, pero curvilínea: la covarianza y Pearson no la detectan (r = −0,079)."
       }
      ]
     },
     {
      "t": "Covarianza",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "n": true,
        "d": "Sₓᵧ = Cov(X, Y) = ΣXᵢYᵢ / n − X̄·Ȳ. Variación conjunta de dos variables."
       },
       {
        "t": "Signo",
        "n": true,
        "d": "Positiva si la relación es directa, negativa si es inversa y en torno a 0 si es nula. Calorías-anorexia: −957; edad-motivación: 0."
       },
       {
        "t": "Limitación",
        "n": true,
        "d": "No tiene mínimo ni máximo conocidos y depende de las unidades: una covarianza de 2450 no indica más relación que una de 245 si las variables están en unidades distintas."
       }
      ]
     },
     {
      "t": "Correlación de Pearson",
      "n": true,
      "c": [
       {
        "t": "Fórmulas",
        "n": true,
        "d": "rₓᵧ = Sₓᵧ / (Sₓ·Sᵧ), o bien rₓᵧ = [nΣXY − ΣXΣY] / {√[nΣX² − (ΣX)²]·√[nΣY² − (ΣY)²]}. Ej.: motivación y rendimiento → 0,746."
       },
       {
        "t": "Interpretación",
        "n": true,
        "d": "Primero el valor absoluto (fuerza) y luego el signo (dirección). Entre −1 y +1: ±1 correlación lineal perfecta, 0 ausencia de correlación lineal."
       },
       {
        "t": "Características",
        "n": true,
        "d": "Simétrico (rₓᵧ = rᵧₓ). Su valor absoluto no cambia con transformaciones lineales (Y₂ = 2Y + 3 → la misma r), y si una variable es transformación lineal de la otra, r = ±1. Correlación no implica causalidad (hace falta un diseño experimental). Puede deberse a terceras variables (estatura y razonamiento abstracto en Primaria, por la edad)."
       },
       {
        "t": "Solo lineal",
        "n": true,
        "d": "Un r cercano a 0 indica que no hay relación lineal, pero no descarta una relación no lineal."
       }
      ]
     },
     {
      "t": "Casos particulares de Pearson",
      "n": true,
      "c": [
       {
        "t": "Ordinales: Spearman",
        "n": true,
        "d": "Sale de Pearson aplicado a rangos. Sin empates da lo mismo; con empates hay que usar Pearson sobre los rangos (ejemplo: r_s = 0,703 frente a r = 0,683)."
       },
       {
        "t": "Dicotómicas: φ",
        "n": true,
        "d": "φ es Pearson con variables codificadas 0 y 1; se calcula más rápido desde la tabla de contingencia (0,253 en ambos casos)."
       },
       {
        "t": "Dicotómica y cuantitativa: biserial puntual",
        "n": true,
        "d": "r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(p·q). X̄ₚ = media del grupo con 1; X̄_q = media del grupo con 0; Sₓ de todos; p y q = proporciones de 1 y de 0. Muy usada en Psicometría (pregunta acertada o no frente a la nota total)."
       },
       {
        "t": "Dicotomizada",
        "n": true,
        "d": "Si la variable tiene un continuo latente (peso alto/bajo) se usa la correlación biserial, no la biserial puntual. El sexo es dicotómica, no dicotomizada."
       }
      ]
     },
     {
      "t": "Tabla 5.3: qué coeficiente usar",
      "n": true,
      "c": [
       {
        "t": "Cualitativa × cualitativa",
        "n": true,
        "d": "χ², C de contingencia, V de Cramer. Si las dos son dicotómicas, además φ, Q de Yule y Kappa."
       },
       {
        "t": "Ordinal × cualitativa u ordinal",
        "n": true,
        "d": "χ², C, V; entre ordinales: Spearman, Kendall, Goodman y Kruskal."
       },
       {
        "t": "Cuantitativa × dicotómica",
        "n": true,
        "d": "Correlación biserial puntual (biserial si es dicotomizada)."
       },
       {
        "t": "Cuantitativa × cuantitativa",
        "n": true,
        "d": "Covarianza y correlación de Pearson. Si no son normales, Spearman."
       }
      ]
     },
     {
      "t": "Regresión lineal simple",
      "n": true,
      "c": [
       {
        "t": "Origen",
        "n": true,
        "d": "Sir Francis Galton (1822-1911): los hijos de padres altos eran más altos que la media, pero no tanto como sus padres (y al revés con los bajos): «regresión a la media»."
       },
       {
        "t": "Ecuación",
        "n": true,
        "d": "Y'ᵢ = a + bXᵢ. Y' = variable pronosticada o criterio; X = predictora o predictor."
       },
       {
        "t": "Correlación frente a regresión",
        "n": true,
        "d": "La correlación es simétrica (mismo estatus de las variables); la regresión es asimétrica o direccional: no es igual la recta de Y sobre X que la de X sobre Y."
       },
       {
        "t": "Tres fases",
        "d": "1) Identificar el modelo (calcular a y b); 2) valorarlo (capacidad predictiva); 3) aplicarlo para predecir."
       },
       {
        "t": "Pendiente b",
        "n": true,
        "d": "Cuánto cambia Y por cada unidad que aumenta X. b = [nΣXY − ΣXΣY] / [nΣX² − (ΣX)²] = rₓᵧ·Sᵧ/Sₓ. Tiene el signo de r."
       },
       {
        "t": "Origen a",
        "n": true,
        "d": "Valor de Y cuando X = 0 (donde la recta corta el eje de ordenadas). a = Ȳ − bX̄."
       },
       {
        "t": "Mínimos cuadrados",
        "n": true,
        "d": "Eᵢ = Yᵢ − Y'ᵢ. Se eligen a y b que hacen mínima la suma de errores al cuadrado: es la recta que mejor se ajusta a la nube de puntos."
       },
       {
        "t": "Ejemplo",
        "d": "Y' = 0,989 + 0,638X: a un estudiante con motivación 5 se le pronostica un rendimiento de 4,179."
       }
      ]
     },
     {
      "t": "Valorar el modelo",
      "n": true,
      "c": [
       {
        "t": "Varianza error",
        "n": true,
        "d": "S²_E = S²ᵧ.ₓ = ΣE²/n − Ē²: varianza de los errores al pronosticar Y desde X. También «error cuadrático medio». Cuanto menor, mejores pronósticos (ejemplo: 2,021)."
       },
       {
        "t": "Coeficiente de determinación",
        "n": true,
        "d": "r²ₓᵧ: proporción de varianza de Y explicada por X. Entre 0 y 1; no depende de las unidades. 0,746² = 0,557 → el 55,7 % del rendimiento se explica por la motivación."
       },
       {
        "t": "Propiedades",
        "n": true,
        "d": "Ē = 0; media de Y' = Ȳ; S²ᵧ = S²ᵧ' + S²ᵧ.ₓ; r² = S²ᵧ' / S²ᵧ; 1 − r² = S²ᵧ.ₓ / S²ᵧ (proporción NO explicada)."
       }
      ]
     },
     {
      "t": "Regresión lineal múltiple",
      "n": true,
      "c": [
       {
        "t": "Idea",
        "d": "Varias predictoras mejoran la predicción: los modelos múltiples son más realistas."
       },
       {
        "t": "R² con dos predictoras",
        "n": true,
        "d": "R²ᵧ.₁₂ = (r²ᵧ₁ + r²ᵧ₂ − 2·rᵧ₁·rᵧ₂·r₁₂) / (1 − r²₁₂)."
       },
       {
        "t": "Ejemplo del manual",
        "d": "Calificación PAU con horas de estudio (r = 0,584) y ansiedad (r = −0,793), r₁₂ = −0,185: R² = 0,827, mucho mayor que 0,341 o 0,629 por separado. Y' = 5,714 + 0,226X₁ − 0,214X₂."
       },
       {
        "t": "Matriz de correlaciones",
        "d": "Tabla con tantas filas y columnas como variables, con la correlación de cada par en cada casilla."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 6,
   "titulo": "Nociones básicas de probabilidad",
   "resumen": "Experimento aleatorio, espacio muestral y sucesos; operaciones con sucesos; definiciones clásica, estadística y axiomática de la probabilidad; teoremas de la suma y del producto; probabilidad condicionada, probabilidad total y Bayes; prevalencia, incidencia, riesgo, sensibilidad, especificidad y valores predictivos.",
   "mapa": {
    "t": "Nociones básicas de probabilidad",
    "d": "Tema 6 del manual. Es el tema con más preguntas de cálculo de la segunda parte: casi todos los exámenes traen una tabla de doble entrada o un diagrama de árbol (probabilidad condicionada, total y Bayes) y, a menudo, una prueba diagnóstica (sensibilidad, especificidad).",
    "c": [
     {
      "t": "Experimento aleatorio",
      "d": "«Proceso que se puede repetir indefinidamente en las mismas condiciones y cuyo resultado no se puede predecir con certeza».",
      "c": [
       {
        "t": "Tres características",
        "d": "Se conocen de antemano todos los resultados posibles; no se puede predecir cuál saldrá (depende del azar); se puede repetir infinitas veces en idénticas condiciones."
       },
       {
        "t": "Si solo hay un resultado posible",
        "d": "No es aleatorio: se puede predecir con certeza."
       },
       {
        "t": "Probabilidad y Estadística",
        "d": "La Probabilidad aporta los modelos matemáticos (las distribuciones) para estudiar la incertidumbre; la Estadística adapta esos modelos a los datos reales."
       }
      ]
     },
     {
      "t": "Espacio muestral y sucesos",
      "d": "Espacio muestral E = conjunto de todos los resultados posibles. Suceso = subconjunto de E (letras mayúsculas: A, B…).",
      "n": true,
      "c": [
       {
        "t": "Diagrama de árbol",
        "d": "Forma sistemática de construir el espacio muestral: tres lanzamientos de una moneda dan 2³ = 8 resultados."
       },
       {
        "t": "Elemental o simple",
        "d": "Un solo resultado de E (sacar un 6)."
       },
       {
        "t": "Compuesto",
        "d": "Dos o más resultados (sacar par = {2, 4, 6})."
       },
       {
        "t": "Seguro",
        "d": "Contiene todos los elementos de E; siempre ocurre; P = 1."
       },
       {
        "t": "Imposible",
        "d": "No contiene ningún elemento (∅); nunca ocurre; P = 0."
       },
       {
        "t": "Posible",
        "d": "Contiene algún elemento de E, así que puede ocurrir."
       }
      ]
     },
     {
      "t": "Operaciones con sucesos",
      "d": "Las mismas de la teoría de conjuntos; se dibujan con diagramas de Venn (E = rectángulo, sucesos = círculos).",
      "n": true,
      "c": [
       {
        "t": "Unión A ∪ B",
        "d": "Resultados que están en A, en B o en ambos («A o B»)."
       },
       {
        "t": "Intersección A ∩ B",
        "d": "Resultados que están en A y en B a la vez («A y B»)."
       },
       {
        "t": "Incompatibles o excluyentes",
        "d": "A ∩ B = ∅: no pueden ocurrir a la vez (par e impar).",
        "n": true
       },
       {
        "t": "Complementario Ā",
        "d": "Los resultados que no están en A. P(Ā) = 1 − P(A)."
       }
      ]
     },
     {
      "t": "Definiciones de probabilidad",
      "d": "Valor entre 0 y 1 que cuantifica la posibilidad de que ocurra un suceso.",
      "n": true,
      "c": [
       {
        "t": "Clásica o a priori (Laplace)",
        "d": "P(A) = casos favorables / casos posibles, suponiendo sucesos EQUIPROBABLES. «A priori» porque se conoce antes de hacer el experimento.",
        "n": true
       },
       {
        "t": "Estadística o a posteriori",
        "d": "Límite de la frecuencia relativa nA/n cuando n tiende a infinito (ley del azar o de regularidad estadística). No exige equiprobabilidad."
       },
       {
        "t": "Axiomática (Kolmogórov, 1933)",
        "d": "1) 0 ≤ P(A) ≤ 1; 2) P(E) = 1; 3) si A₁…Aₖ son incompatibles dos a dos, P(∪Aᵢ) = ΣP(Aᵢ). Recoge las anteriores y permite el desarrollo matemático."
       }
      ]
     },
     {
      "t": "Teorema de la suma",
      "d": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si A y B son incompatibles: P(A ∪ B) = P(A) + P(B).",
      "n": true
     },
     {
      "t": "Probabilidad condicionada",
      "d": "P(A|B) = P(A ∩ B)/P(B), con P(B) ≠ 0: probabilidad de A sabiendo que ha ocurrido B.",
      "n": true,
      "c": [
       {
        "t": "Con una tabla",
        "d": "Se divide la casilla entre el total de la fila o columna de la condición: P(C|V) = 35/140 = 0,25."
       },
       {
        "t": "Independencia",
        "d": "A y B son independientes si P(A|B) = P(A) y P(B|A) = P(B). Si no, son dependientes.",
        "n": true
       }
      ]
     },
     {
      "t": "Teorema del producto",
      "d": "P(A ∩ B) = P(A)·P(B|A). Si son independientes: P(A ∩ B) = P(A)·P(B).",
      "n": true,
      "c": [
       {
        "t": "Con reposición",
        "d": "La bola vuelve a la urna: las extracciones son independientes (5/10 · 5/10 = 0,25)."
       },
       {
        "t": "Sin reposición",
        "d": "No vuelve: la segunda depende de la primera (5/10 · 4/9 = 0,22)."
       }
      ]
     },
     {
      "t": "Probabilidad total",
      "d": "Si A₁…Aₖ forman una partición de E (incompatibles y exhaustivos), P(B) = Σ P(Aᵢ)·P(B|Aᵢ). En el árbol: se multiplican las ramas y se suman los caminos que llevan a B.",
      "n": true
     },
     {
      "t": "Teorema de Bayes",
      "d": "P(Aᵢ|B) = P(Aᵢ)·P(B|Aᵢ) / Σ P(Aⱼ)·P(B|Aⱼ). Da la probabilidad de la «causa» sabiendo el «efecto»: el camino que interesa dividido entre la probabilidad total.",
      "n": true
     },
     {
      "t": "Aplicaciones en Psicología de la Salud",
      "d": "Probabilidades condicionadas en epidemiología y en la calidad de las pruebas diagnósticas.",
      "n": true,
      "c": [
       {
        "t": "Prevalencia",
        "d": "Proporción de casos EXISTENTES de una enfermedad en un momento determinado.",
        "n": true
       },
       {
        "t": "Incidencia",
        "d": "Proporción de casos NUEVOS en una población durante un período determinado."
       },
       {
        "t": "Factor de riesgo",
        "d": "Probabilidad de enfermedad en expuestos P(E+|X+) frente a no expuestos P(E+|X−)."
       },
       {
        "t": "Sensibilidad P(+|T)",
        "d": "Probabilidad de que los que TIENEN el trastorno den positivo (detecta verdaderos positivos).",
        "n": true
       },
       {
        "t": "Especificidad P(−|NT)",
        "d": "Probabilidad de que los que NO tienen el trastorno den negativo (detecta verdaderos negativos).",
        "n": true
       },
       {
        "t": "Valor predictivo positivo P(T|+)",
        "d": "De los que dan positivo, cuántos tienen el trastorno. Baja con los falsos positivos.",
        "n": true
       },
       {
        "t": "Valor predictivo negativo P(NT|−)",
        "d": "De los que dan negativo, cuántos están sanos. Baja con los falsos negativos."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 7,
   "titulo": "Variables aleatorias y modelos discretos de probabilidad",
   "resumen": "Concepto y tipos de variable aleatoria; función de probabilidad y función de distribución de una variable discreta; media (esperanza) y varianza; distribución de Bernoulli y distribución binomial (fórmula y Tablas I y II).",
   "mapa": {
    "t": "Variables aleatorias y modelos discretos",
    "d": "Tema 7 del manual. Suele caer 1 pregunta (a veces 2): calcular E(X) o la varianza a partir de f(x), reconocer una función de probabilidad o de distribución correcta, o una probabilidad binomial con la tabla.",
    "c": [
     {
      "t": "Variable aleatoria",
      "d": "«Función que asigna un número real, y solo uno, a cada resultado posible de un espacio muestral E de un experimento aleatorio».",
      "n": true,
      "c": [
       {
        "t": "Ejemplo",
        "d": "Tres lanzamientos de una moneda; X = número de caras: toma los valores 0, 1, 2 y 3."
       },
       {
        "t": "Notación",
        "d": "Mayúsculas (X, Y) para la variable; minúsculas con subíndice (x₁, x₂) para sus valores."
       },
       {
        "t": "El azar",
        "d": "Interviene en el resultado del experimento, no en la variable (la función)."
       }
      ]
     },
     {
      "t": "Tipos",
      "d": "Discreta: un conjunto finito o infinito numerable de valores (número de caras). Continua: infinitos valores no numerables (tiempo de reacción, estatura, CI)."
     },
     {
      "t": "Función de probabilidad f(x)",
      "d": "f(x) = P(X = x): asigna a cada valor su probabilidad. Cumple f(x) ≥ 0 y Σf(x) = 1. Se dibuja con un diagrama de barras.",
      "n": true
     },
     {
      "t": "Función de distribución F(x)",
      "d": "F(x) = P(X ≤ x): probabilidad acumulada hasta x. Es no decreciente, va de 0 a 1 y se dibuja en escalera. f(xₖ) = F(xₖ) − F(xₖ₋₁).",
      "n": true
     },
     {
      "t": "Media o esperanza E(X)",
      "d": "μ = E(X) = Σ x·f(x): promedio teórico si el experimento se repitiera infinitas veces.",
      "n": true
     },
     {
      "t": "Varianza y desviación típica",
      "d": "σ² = Σ (x − μ)²·f(x) = E(X²) − [E(X)]². σ = √σ².",
      "n": true
     },
     {
      "t": "Distribución de Bernoulli",
      "d": "Un solo ensayo con dos resultados: éxito (1) con probabilidad p y fracaso (0) con q = 1 − p. X → Ber(p).",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "d": "f(x) = pˣ·q¹⁻ˣ, x = 0, 1."
       },
       {
        "t": "Media y varianza",
        "d": "μ = p; σ² = p·q; σ = √(pq)."
       },
       {
        "t": "Ejemplo",
        "d": "Sacar un 5 al lanzar un dado: p = 1/6, μ = 1/6, σ² = 5/36."
       }
      ]
     },
     {
      "t": "Distribución binomial",
      "d": "Número de éxitos en n ensayos Bernoulli INDEPENDIENTES con la misma p. X → B(n, p). Bernoulli = B(1, p).",
      "n": true,
      "c": [
       {
        "t": "Fórmula",
        "d": "f(x) = (n sobre x)·pˣ·qⁿ⁻ˣ, con (n sobre x) = n!/[x!(n − x)!]; 0! = 1."
       },
       {
        "t": "Media y varianza",
        "d": "μ = n·p; σ² = n·p·q; σ = √(npq).",
        "n": true
       },
       {
        "t": "Tablas I y II",
        "d": "Tabla I: función de probabilidad f(x); Tabla II: función de distribución F(x) (acumulada). Recogen n de 1 a 20 y p hasta 0,5.",
        "n": true
       },
       {
        "t": "Si p > 0,5",
        "d": "Se intercambian éxito y fracaso: «3 de 5 con p = 0,6» = «2 de 5 con p = 0,4» = 0,3456."
       },
       {
        "t": "Si n > 20",
        "d": "Se aproxima a la normal (tema 8)."
       }
      ]
     },
     {
      "t": "Otras distribuciones discretas",
      "d": "Poisson («sucesos raros»: muchos ensayos y p muy pequeña) y multinomial (más de dos resultados). No se desarrollan."
     }
    ]
   }
  },
  {
   "n": 8,
   "titulo": "Modelos continuos de probabilidad",
   "resumen": "Función de densidad y de distribución de una variable continua; la distribución normal (propiedades, tipificación, Tablas III y IV, aproximación de la binomial con corrección por continuidad) y las distribuciones χ² de Pearson, t de Student y F de Fisher-Snedecor.",
   "mapa": {
    "t": "Modelos continuos de probabilidad",
    "d": "Tema 8 del manual. Caen 2 o 3 preguntas: probabilidades y percentiles con la normal (tipificar y mirar la tabla) y leer las tablas de χ², t y F (sobre todo el percentil bajo de F con la propiedad recíproca).",
    "c": [
     {
      "t": "Variable continua",
      "d": "La probabilidad de un valor concreto es 0: las probabilidades se asignan a INTERVALOS.",
      "c": [
       {
        "t": "Función de densidad f(x)",
        "d": "Cumple f(x) ≥ 0 y área total bajo la curva = 1. f(x) NO es una probabilidad: el área (la integral) entre a y b sí lo es."
       },
       {
        "t": "Función de distribución F(x)",
        "d": "F(x) = P(X ≤ x). F(−∞) = 0, F(+∞) = 1 y P(a ≤ X ≤ b) = F(b) − F(a).",
        "n": true
       },
       {
        "t": "Media y varianza",
        "d": "Como en las discretas, pero con integrales; para las distribuciones del tema hay fórmulas directas."
       }
      ]
     },
     {
      "t": "Distribución normal",
      "d": "Campana de Gauss, definida por De Moivre al buscar las probabilidades acumuladas de la binomial con n grande. X → N(μ, σ).",
      "n": true,
      "c": [
       {
        "t": "Propiedades",
        "d": "Simétrica respecto a μ (media = mediana = moda); dos puntos de inflexión a una σ de la media; asintótica al eje X (de −∞ a +∞).",
        "n": true
       },
       {
        "t": "Familia de curvas",
        "d": "Una para cada μ y σ: cuanto menor σ, más apuntada."
       },
       {
        "t": "Transformación lineal",
        "d": "Si Y = bX + a, Y también es normal, con μᵧ = bμₓ + a y σᵧ = |b|·σₓ."
       },
       {
        "t": "Normal tipificada",
        "d": "z = (X − μ)/σ → N(0, 1).",
        "n": true
       }
      ]
     },
     {
      "t": "Tablas III y IV",
      "d": "Dan la probabilidad que deja POR DEBAJO cada z (de −3,59 a +3,59). Tabla III: z negativas; Tabla IV: positivas. P(z ≤ −0,25) = 0,4013; P(z ≤ 0,25) = 0,5987.",
      "n": true,
      "c": [
       {
        "t": "Por debajo de z",
        "d": "Se lee directamente."
       },
       {
        "t": "Por encima de z",
        "d": "1 − lo que deja por debajo: P(z > 0,5) = 1 − 0,6915 = 0,3085."
       },
       {
        "t": "Entre dos z",
        "d": "Se restan: P(−0,25 ≤ z ≤ 0,5) = 0,6915 − 0,4013 = 0,2902."
       },
       {
        "t": "Percentil",
        "d": "Se busca la probabilidad dentro de la tabla y se despeja X = μ + z·σ: P₇₅ con N(6, 2) → z = 0,67 → 7,34.",
        "n": true
       },
       {
        "t": "Valores clave",
        "d": "±1,96 deja el 95 % central; ±2,58 el 99 %; ±1,64 el 90 %; ±0,84 el 60 %; z = 1 deja por debajo 0,8413."
       }
      ]
     },
     {
      "t": "Aproximación de la binomial a la normal",
      "d": "Si n > 20 (las tablas no llegan): μ = np, σ = √(npq). Mejora cuanto mayor es n y más cerca de 0,5 está p.",
      "n": true,
      "c": [
       {
        "t": "Corrección por continuidad",
        "d": "Cada valor x se toma como el intervalo (x − 0,5; x + 0,5): P(X = 12) = P(11,5 ≤ X ≤ 12,5).",
        "n": true
       },
       {
        "t": "Ejemplo",
        "d": "20 monedas, P(12 caras): tabla binomial 0,1201; aproximación normal 0,12."
       }
      ]
     },
     {
      "t": "χ² de Pearson",
      "d": "Suma de n variables N(0, 1) independientes al cuadrado: X → χ²ₙ (n = grados de libertad).",
      "n": true,
      "c": [
       {
        "t": "Parámetros",
        "d": "μ = n; σ² = 2n."
       },
       {
        "t": "Propiedades",
        "d": "Nunca es negativa; asimétrica positiva; con más gl se parece a la normal; con n > 30 ≈ N(n, √(2n))."
       },
       {
        "t": "Uso",
        "d": "Pruebas de bondad de ajuste."
       },
       {
        "t": "Tabla V",
        "d": "Probabilidades en la primera fila, gl en la primera columna, valores de χ² dentro: con 5 gl, 11,07 es el percentil 95.",
        "n": true
       }
      ]
     },
     {
      "t": "t de Student",
      "d": "Cociente entre una N(0, 1) y la raíz de una χ²ₙ dividida por sus gl. La descubrió Gosset, que firmaba «Student».",
      "n": true,
      "c": [
       {
        "t": "Parámetros",
        "d": "μ = 0; σ² = n/(n − 2)."
       },
       {
        "t": "Propiedades",
        "d": "Simétrica en torno a 0; menos apuntada que la N(0, 1); de −∞ a +∞; asintótica; con más gl se acerca a la normal."
       },
       {
        "t": "Tabla VI",
        "d": "Solo da valores positivos; los negativos por simetría: P(t₅ ≤ −2,571) = 1 − 0,975 = 0,025.",
        "n": true
       }
      ]
     },
     {
      "t": "F de Fisher-Snedecor",
      "d": "Cociente de dos χ² independientes divididas por sus gl: F con n₁ (numerador) y n₂ (denominador) gl. Se usa en el análisis de varianza.",
      "n": true,
      "c": [
       {
        "t": "Propiedades",
        "d": "Asimétrica positiva; nunca negativa."
       },
       {
        "t": "Propiedad recíproca",
        "d": "ₚFₙ₁,ₙ₂ = 1 / ₁₋ₚFₙ₂,ₙ₁: el percentil 5 de F₅,₁₀ = 1/(percentil 95 de F₁₀,₅) = 1/4,735 = 0,211.",
        "n": true
       },
       {
        "t": "Tabla VII",
        "d": "Solo percentiles 90; 95; 97,5; 99 y 99,5: los bajos se sacan con la propiedad recíproca."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 9,
   "titulo": "Muestreo y distribución muestral de un estadístico",
   "resumen": "Población, censo, muestra y muestreo; tipos y métodos de muestreo probabilístico y no probabilístico; distribución muestral de un estadístico; distribución muestral de la media (σ conocida, σ desconocida y Teorema del Límite Central), de la proporción y de la varianza.",
   "mapa": {
    "t": "Muestreo y distribución muestral",
    "d": "Tema 9 del manual. Caen 2 o 3 preguntas: identificar el tipo de muestreo en un caso, calcular el error típico de la media o de la proporción, y probabilidades de la media muestral.",
    "c": [
     {
      "t": "Conceptos básicos",
      "d": "",
      "c": [
       {
        "t": "Población",
        "d": "Colección, finita o infinita, de elementos con características comunes. Sus índices son parámetros (constantes)."
       },
       {
        "t": "Censo",
        "d": "Estudio de todos los elementos de la población."
       },
       {
        "t": "Muestra",
        "d": "Parte de la población; es representativa si reúne sus mismas características. Sus índices son estadísticos (variables aleatorias)."
       },
       {
        "t": "Muestreo",
        "d": "Conjunto de procedimientos y reglas para extraer muestras garantizando su representatividad."
       },
       {
        "t": "Pasos",
        "d": "Definir los casos → delimitar la población → elegir el método → calcular el tamaño (tema 10) → aplicar → obtener la muestra."
       }
      ]
     },
     {
      "t": "Muestreo probabilístico",
      "d": "Se conoce la probabilidad de cada elemento de ser elegido y el marco muestral (listado). Garantiza la representatividad y permite inferir.",
      "n": true,
      "c": [
       {
        "t": "Aleatorio simple",
        "d": "Todos los elementos tienen la misma probabilidad y todas las muestras son equiprobables. Con reposición: Nⁿ muestras posibles, extracciones independientes. Sin reposición: no independientes.",
        "n": true
       },
       {
        "t": "Sistemático",
        "d": "Población ordenada: intervalo k = N/n, se elige al azar el primero (entre 1 y k) y luego de k en k. Riesgo: periodicidades.",
        "n": true
       },
       {
        "t": "Estratificado",
        "d": "Estratos homogéneos por dentro y heterogéneos entre sí; se muestrea en cada uno. Afijación simple (igual n por estrato) o proporcional (según su peso).",
        "n": true
       },
       {
        "t": "Por conglomerados",
        "d": "Se eligen al azar GRUPOS (aulas, áreas sanitarias) y se estudian todos sus elementos. Bietápico o polietápico si se sigue muestreando dentro; por áreas si son zonas.",
        "n": true
       }
      ]
     },
     {
      "t": "Muestreo no probabilístico",
      "d": "No se conoce la probabilidad de cada elemento: no garantiza la representatividad ni permite generalizar.",
      "n": true,
      "c": [
       {
        "t": "Por cuotas (accidental)",
        "d": "Se fijan cuotas por características y se eligen los primeros que las cumplen. Parecido al estratificado, pero sin azar."
       },
       {
        "t": "Opinático o intencional",
        "d": "Se incluyen grupos supuestamente típicos (Ohio en las elecciones de EE. UU.)."
       },
       {
        "t": "Casual o incidental",
        "d": "Los individuos a los que se tiene fácil acceso (los propios alumnos).",
        "n": true
       },
       {
        "t": "Bola de nieve",
        "d": "Unos participantes llevan a otros; para poblaciones marginales o difíciles de localizar."
       }
      ]
     },
     {
      "t": "Distribución muestral",
      "d": "Distribución de probabilidad de todos los valores que puede tomar un estadístico en todas las muestras posibles del mismo tamaño.",
      "n": true,
      "c": [
       {
        "t": "Error típico",
        "d": "Desviación típica de la distribución muestral.",
        "n": true
       },
       {
        "t": "Ejemplo",
        "d": "Población {2, 4, 6}, muestras de 2 con reposición: 9 muestras, medias 2 a 6, E(X̄) = 4 = μ."
       }
      ]
     },
     {
      "t": "Distribución muestral de la media",
      "d": "E(X̄) = μ y σ_X̄ = σ/√n: a más n, menos variabilidad.",
      "n": true,
      "c": [
       {
        "t": "X normal, σ conocida",
        "d": "X̄ → N(μ, σ/√n); z = (X̄ − μ)/(σ/√n).",
        "n": true
       },
       {
        "t": "X normal, σ desconocida",
        "d": "Se usa Sₙ₋₁/√n y la t de Student con n − 1 gl.",
        "n": true
       },
       {
        "t": "Teorema del Límite Central",
        "d": "Con n ≥ 30, la media se aproxima a N(μ, σ/√n) SEA CUAL SEA la distribución de X.",
        "n": true
       },
       {
        "t": "Población finita sin reposición",
        "d": "El error típico se multiplica por √[(N − n)/(N − 1)]."
       }
      ]
     },
     {
      "t": "Distribución muestral de la proporción",
      "d": "E(P) = π y σ_P = √[π(1 − π)/n].",
      "n": true,
      "c": [
       {
        "t": "Muestras pequeñas",
        "d": "Binomial (tablas)."
       },
       {
        "t": "Muestras grandes",
        "d": "n ≥ 30 (o nπ ≥ 5 y n(1 − π) ≥ 5): P → N(π, √[π(1 − π)/n]).",
        "n": true
       }
      ]
     },
     {
      "t": "Distribución muestral de la varianza",
      "d": "Si X es normal, nS²/σ² y (n − 1)S²ₙ₋₁/σ² siguen una χ² con n − 1 gl.",
      "c": [
       {
        "t": "Valores esperados",
        "d": "E(S²) = σ²(n − 1)/n (sesgada); E(S²ₙ₋₁) = σ² (insesgada)."
       },
       {
        "t": "Muestras grandes (n > 100)",
        "d": "Se aproxima a la normal: z = [(n − 1)S²ₙ₋₁/σ² − (n − 1)]/√[2(n − 1)]."
       }
      ]
     }
    ]
   }
  },
  {
   "n": 10,
   "titulo": "Estimación de parámetros y cálculo del tamaño muestral",
   "resumen": "Inferencia estadística paramétrica; propiedades de los estimadores (insesgado, eficiente, consistente y suficiente) y métodos de obtención; estimación puntual y por intervalos; intervalos de confianza para la media (σ conocida y desconocida), la proporción y la varianza; nivel de confianza; factores que afectan al intervalo; tamaño muestral para la media y la proporción.",
   "mapa": {
    "t": "Estimación y tamaño muestral",
    "d": "Tema 10 del manual. Es el que más preguntas aporta de la segunda parte (3 o 4 por examen): calcular un intervalo de confianza (media o proporción), el tamaño muestral y conceptos de estimadores y del nivel de confianza.",
    "c": [
     {
      "t": "Inferencia estadística",
      "d": "Métodos que permiten inducir, a partir de la muestra, cómo es la población, con un riesgo de error medible en probabilidad (de lo particular a lo general).",
      "c": [
       {
        "t": "Paramétrica",
        "d": "Distribución conocida en la población, muestreo aleatorio simple y datos al menos de intervalo."
       },
       {
        "t": "No paramétrica",
        "d": "La distribución no se ajusta a ninguna conocida o la escala es inferior a la de intervalo."
       },
       {
        "t": "Dos procedimientos",
        "d": "Estimación de parámetros (de la muestra a la población) y contraste de hipótesis (se afirma algo de la población y se contrasta con la muestra)."
       }
      ]
     },
     {
      "t": "Tipos de estimación",
      "d": "Puntual, por intervalos, bayesiana (parámetros como variables con distribución a priori) y bootstrap (remuestreo por ordenador). Se estudian las dos primeras."
     },
     {
      "t": "Propiedades de un buen estimador",
      "d": "Carencia de sesgo, eficiencia, consistencia y suficiencia.",
      "n": true,
      "c": [
       {
        "t": "Insesgado",
        "d": "E(θ̂) = θ: la media de su distribución muestral coincide con el parámetro. La media, la proporción y la cuasivarianza son insesgadas; la varianza S² es sesgada (factor (n − 1)/n).",
        "n": true
       },
       {
        "t": "Eficiente",
        "d": "Entre dos insesgados, el de menor varianza (error típico). ER = σ²θ̂₁/σ²θ̂₂: si ER > 1, el del denominador es más eficiente. La media es más eficiente que la mediana (ER = 1,253²). La varianza es más eficiente que la cuasivarianza.",
        "n": true
       },
       {
        "t": "Consistente",
        "d": "Al crecer n, el estimador se acerca al parámetro con probabilidad que tiende a 1."
       },
       {
        "t": "Suficiente",
        "d": "Usa toda la información de la muestra (la media usa todos los valores; el promedio de los extremos, no)."
       },
       {
        "t": "Resumen",
        "d": "Media y proporción: insesgadas, consistentes y suficientes. Cuasivarianza: insesgada, consistente y suficiente, aunque menos eficiente que S²."
       }
      ]
     },
     {
      "t": "Métodos de obtención",
      "d": "Mínimos cuadrados (minimiza Σ(Xᵢ − θ)²; útil en regresión) y máxima verosimilitud (el valor que hace más verosímil la muestra observada)."
     },
     {
      "t": "Estimación puntual",
      "d": "Un único valor: θ̂ = estadístico (μ̂ = X̄, π̂ = P, σ̂² = S²ₙ₋₁). Inconveniente: no informa del error ni de la fiabilidad."
     },
     {
      "t": "Estimación por intervalos",
      "d": "Rango de valores (intervalo de confianza) que contiene el parámetro con un nivel de confianza 1 − α. IC = estimador ± Eₘₐₓ.",
      "n": true,
      "c": [
       {
        "t": "Nivel de confianza 1 − α",
        "d": "Lo fija el investigador (0,95 o 0,99). α = nivel de significación o riesgo, repartido α/2 en cada cola."
       },
       {
        "t": "Significado",
        "d": "Si se repitiera con muchas muestras, el (1 − α)·100 % de los intervalos contendría al parámetro. Se habla de confianza, no de probabilidad, porque el intervalo ya calculado es fijo.",
        "n": true
       },
       {
        "t": "A más confianza, menos precisión",
        "d": "Con 0,99 el intervalo es más ancho que con 0,95.",
        "n": true
       },
       {
        "t": "Error máximo Eₘₐₓ",
        "d": "Semiamplitud del intervalo = valor crítico × error típico."
       }
      ]
     },
     {
      "t": "Intervalos de confianza",
      "d": "",
      "n": true,
      "c": [
       {
        "t": "Media, σ conocida",
        "d": "X̄ ± z₁₋α/₂·σ/√n (también si X no es normal pero n > 30).",
        "n": true
       },
       {
        "t": "Media, σ desconocida",
        "d": "X̄ ± tₙ₋₁;₁₋α/₂·Sₙ₋₁/√n (con n ≥ 30 y X no normal, se puede usar z).",
        "n": true
       },
       {
        "t": "Proporción",
        "d": "P ± z₁₋α/₂·√[P(1 − P)/n], con muestras grandes.",
        "n": true
       },
       {
        "t": "Varianza",
        "d": "[(n − 1)S²ₙ₋₁/χ²ₙ₋₁;₁₋α/₂ ; (n − 1)S²ₙ₋₁/χ²ₙ₋₁;α/₂]. Con n > 100: S²ₙ₋₁ ± z·S²ₙ₋₁·√(2/n)."
       }
      ]
     },
     {
      "t": "Factores que afectan al intervalo",
      "d": "Nivel de confianza (más confianza → más amplio); error típico; tamaño muestral (más n → más estrecho y preciso); homogeneidad (menos varianza → más estrecho).",
      "n": true
     },
     {
      "t": "Tamaño muestral",
      "d": "Se despeja n del error máximo. Se redondea SIEMPRE al entero superior.",
      "n": true,
      "c": [
       {
        "t": "Media, σ conocida",
        "d": "n = z²σ²/E²ₘₐₓ. Población finita: n = z²σ²N/[E²(N − 1) + z²σ²].",
        "n": true
       },
       {
        "t": "Media, σ desconocida",
        "d": "n = t²S²ₙ₋₁/E²: por iteraciones o, más sencillo, aproximando con z."
       },
       {
        "t": "Proporción",
        "d": "n = z²P(1 − P)/E²ₘₐₓ. Si no se conoce P, se toma P = 0,5 (varianza máxima). Población finita: n = z²P(1 − P)N/[E²(N − 1) + z²P(1 − P)].",
        "n": true
       },
       {
        "t": "Factores",
        "d": "En la estimación: el parámetro, el error máximo, el nivel de confianza, la precisión y la variabilidad de la población."
       }
      ]
     }
    ]
   }
  }
 ]
});
