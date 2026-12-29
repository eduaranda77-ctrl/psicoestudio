// Resúmenes de Introducción al Análisis de Datos, redactados a partir del manual (Suárez Falcón et al., 2019)
// y de las preguntas de exámenes oficiales (2021-2026).
// Norma: cubrir TODOS los conocimientos mínimos del tema y todos los datos que han salido en exámenes oficiales (definiciones literales, fórmulas, ejemplos).
// Cada sección empieza con «💡 La idea» (explicación con conectores) y lleva ejemplos resueltos (ej), tablas (tabla), fórmulas (f) y gráficas (graf).
// Clave: "<asignatura>-<tema>". Cada sección: h (título que dice la idea), m (rama del mapa mental), p (párrafos), k (términos clave), ojo (aviso).
// En el texto, **así** se muestra en negrita.
// Cada apartado sigue el orden y el título del manual: n (número), t (título), g (epígrafes superiores), h (idea clave).
// En p[], {sub:[n, t], h} abre un subapartado del manual.
window.RESUMENES = window.RESUMENES || {};

window.RESUMENES["datos-1"] = {
 "clave": [
  "**Población**: «conjunto de todos los elementos que cumplen una determinada característica objeto de estudio». **Muestra**: «subconjunto cualquiera de una población». **Parámetro** = medida de la población (letras **griegas**: μ, σ², π). **Estadístico** = medida de la muestra (letras **latinas**: X̄, S², P).",
  "Escalas de **Stevens (1946)**: **nominal** (igualdad), **ordinal** (+ orden), **de intervalo** (+ unidad constante, cero **arbitrario**) y **de razón** (+ cero **absoluto**). Las puntuaciones de **test psicológicos** se consideran **de intervalo**.",
  "Variables: **cualitativas** (nominales: dicotómicas o politómicas), **cuasicuantitativas** (ordinales) y **cuantitativas** (intervalo y razón: **discretas** o **continuas**).",
  "**Límites exactos** = aparentes ∓ **media unidad de medida**. **Amplitud** = LSE − LIE. **Punto medio** = semisuma de los límites.",
  "Gráficos: cualitativas → **barras o sectores**; cuantitativas en intervalos → **histograma**. **Asimetría positiva** = puntuaciones concentradas en la parte **baja**; **negativa** = en la parte **alta**. Curtosis: **lepto** (apuntada), **meso**, **plati** (aplastada)."
 ],
 "secciones": [
  {
   "n": "1.1",
   "t": "Introducción",
   "h": "La estadística resume datos (descriptiva) y generaliza de la muestra a la población (inferencial)",
   "m": "0.0",
   "p": [
    "💡 **La idea:** la estadística tiene dos tareas. Por un lado, **resume** lo que hemos observado (estadística descriptiva, temas 1 a 5); por otro, **generaliza**, es decir, pasa de lo que vemos en una muestra a lo que probablemente ocurre en toda la población (estadística inferencial, temas 6 a 10). Para generalizar necesita la probabilidad, y por eso la segunda parte del curso empieza con ella.",
    "Por cierto, a Disraeli se le atribuye: «hay tres tipos de mentiras: las mentiras, las grandes mentiras y las estadísticas». Saber estadística permite valorar críticamente la información.",
    {
     "ej": {
      "t": "Ejemplo para situarse",
      "d": "Queremos saber cuántas horas duermen los estudiantes de la UNED. Como no podemos preguntar a todos, encuestamos a 200 elegidos al azar.",
      "pasos": [
       "Si decimos «estos 200 duermen de media 6,8 horas», solo **describimos** la muestra: es estadística descriptiva.",
       "En cambio, si decimos «los estudiantes de la UNED duermen entre 6,6 y 7,0 horas con un 95 % de confianza», estamos **infiriendo**: es estadística inferencial (tema 10)."
      ]
     }
    }
   ],
   "k": [
    "Descriptiva",
    "Inferencial"
   ]
  },
  {
   "n": "1.2",
   "t": "La investigación en Psicología",
   "h": "Del problema al informe: el método científico, paso a paso",
   "m": "0.0",
   "p": [
    "Para situar la asignatura, conviene recordar que desde la ciencia moderna (**siglo XVII**) el **método científico** es la fuente de conocimiento más usada (Navas, 2001). Es **sistemático** (etapas definidas) y **replicable** (otros pueden replicar o refutar los datos). Fases (Fontes et al., 2010): **planteamiento del problema** → **hipótesis** (solución tentativa) → **procedimiento de recogida de datos: diseño** → **análisis de datos** → **discusión de resultados** → **informe**. Esta asignatura se ocupa de la **cuarta y la quinta**."
   ],
   "k": [
    "Análisis de datos",
    "Método científico",
    "Sistemático y replicable",
    "Fases 4.ª y 5.ª"
   ]
  },
  {
   "n": "1.3",
   "t": "Concepto y funciones de la estadística: descripción e inferencia",
   "h": "La población es lo que interesa; la muestra, lo que se estudia; el parámetro se estima con el estadístico",
   "m": "0.1",
   "p": [
    "En cuanto a la definición, la **Estadística** es «la rama de las matemáticas que se encarga del estudio de determinadas características en una población, recogiendo los datos, agrupándolos, organizándolos en tablas, representándolos gráficamente y analizándolos para sacar conclusiones». La **descriptiva** organiza y resume observaciones (de una variable: tendencia central, variabilidad, asimetría y curtosis; de dos: asociación y regresión). La **inferencial** generaliza de la muestra a la población basándose en el **cálculo de probabilidades**.",
    "Se distingue la **estadística teórica** (aspectos matemáticos formales y normativos) de la **aplicada** (su uso en un campo: bioestadística, psicoestadística, socioestadística). Para la aplicada se ha propuesto el nombre de **análisis de datos** (Botella, Suero y Ximénez, 2012; Garriga et al., 2009; Merino et al., 2007). En Psicología se usa para medir variables psicológicas y para la evaluación (diagnóstica, de tratamientos, de programas).",
    "💡 **La idea:** la **población** es todo el grupo que nos interesa y la **muestra** es la parte que realmente medimos. Del mismo modo, lo que calculamos en la población se llama **parámetro** (letra griega) y lo que calculamos en la muestra, **estadístico** (letra latina). Por tanto, el estadístico sirve para estimar el parámetro, que casi nunca conocemos.",
    "**Población**: «conjunto de todos los elementos que cumplen una determinada característica objeto de estudio» (personas, animales o cosas; ej.: niños con TDAH de la Comunidad de Madrid). **Muestra**: «subconjunto cualquiera de una población». Se usan muestras por **viabilidad**; su representatividad se asegura con el muestreo (tema 9).",
    "Paralelamente, **parámetro**: «propiedad descriptiva (una medida) de una población»; se denota con **letras griegas** (μ media, σ² varianza, π proporción). **Estadístico**: «propiedad descriptiva (una medida) de una muestra»; **letras latinas** (X̄, S², P). La inferencia pronostica el parámetro (lo que realmente interesa) a partir del estadístico.",
    {
     "tabla": {
      "cap": "Cómo se escribe cada índice según sea de la población o de la muestra",
      "cab": [
       "Índice",
       "Parámetro (población)",
       "Estadístico (muestra)"
      ],
      "filas": [
       [
        "Media",
        "μ",
        "X̄"
       ],
       [
        "Varianza",
        "σ²",
        "S²"
       ],
       [
        "Desviación típica",
        "σ",
        "S"
       ],
       [
        "Proporción",
        "π",
        "P"
       ],
       [
        "Correlación",
        "ρ",
        "r"
       ]
      ]
     }
    }
   ],
   "k": [
    "Población",
    "Muestra",
    "Parámetro (griegas)",
    "Estadístico (latinas)"
   ],
   "ojo": "Pregunta trampa repetida: en un estudio con **2000 estudiantes de Psicología de la UNED** la población son **los estudiantes de Psicología de la UNED**, no los 2000 (eso es la muestra). En la encuesta del CIS a 1600 mayores de edad, la población es la **española mayor de edad** y el 52,5 % es un **estadístico**."
  },
  {
   "n": "1.4",
   "t": "Variables: medición y clasificación",
   "m": "0.3",
   "p": [
    {
     "sub": [
      "",
      "Medir es asignar números según reglas, y el nivel de medida dice qué operaciones tienen sentido"
     ]
    },
    "💡 **La idea:** medir no es solo poner números; es ponerlos siguiendo una regla. Además, según la regla que usemos, los números permiten unas operaciones u otras. Por ejemplo, con el número de la camiseta de un jugador no tiene sentido sacar la media, mientras que con su estatura sí.",
    "**Variable**: «conjunto de valores resultantes de medir una característica de interés sobre cada elemento individual de una población o muestra». Se nombra con letras latinas mayúsculas: Xᵢ, i = 1, 2, …, n.",
    "A continuación, **medición**: «proceso por el cual se asignan números a objetos o sucesos según determinadas reglas». Es previa al análisis. El reto de la Psicología es medir variables **no directamente observables** (la timidez frente a la estatura). **Escala de medida**: conjunto de reglas o modelos para asignar números (la escala centígrada: 0° congelación y 100° ebullición).",
    "Por eso, **Stevens (1946)** distingue cuatro niveles según las relaciones matemáticas que se pueden verificar empíricamente: **nominal** (igualdad o desigualdad), **ordinal** (además orden), **de intervalo** (además unidad y diferencias) y **de razón** (además cociente).",
    {
     "pasos": [
      "**Nominal**: igualdad",
      "**Ordinal**: + orden",
      "**Intervalo**: + unidad y diferencias",
      "**Razón**: + cociente"
     ]
    },
    {
     "sub": [
      "",
      "Cada escala añade una propiedad: igualdad, orden, unidad constante y cero absoluto"
     ]
    },
    "💡 **La idea:** las cuatro escalas son como una escalera: cada una conserva lo de la anterior y añade algo. Así, la nominal solo distingue (igual o distinto); la ordinal además ordena; la de intervalo además tiene una unidad constante, de modo que las diferencias se pueden comparar; y, finalmente, la de razón añade un cero absoluto, por lo que también tienen sentido los cocientes («el doble que»).",
    "**Nominal**: asignación **puramente arbitraria** de números o símbolos; solo la relación de **igualdad-desigualdad** (pertenecer o no a una categoría). Sus valores se llaman **categorías**. Son **variables cualitativas o categóricas**: **dicotómicas** si tienen **solo dos** categorías (sexo, grupo) y **politómicas** si tienen más (estado civil, bachillerato, tipo de fármaco). Ej. de la tabla 1.1: sexo, estado civil, raza, diagnóstico clínico. La variable **ID** también es nominal.",
    "En segundo lugar, **ordinal**: los números indican la **extensión relativa** en que se posee la característica; permiten **ordenar** («mayor que», «menor que») pero **sin indicar la distancia** entre posiciones. Variables **cuasicuantitativas**. Ej.: severidad (leve, moderado, grave), nivel de estudios de la madre, nivel socioeconómico (bajo, medio, alto), grado de claustrofobia, calificación (suspenso, aprobado, notable, sobresaliente), ítems tipo «totalmente en desacuerdo… totalmente de acuerdo», ranking de la ATP, dureza, grado de satisfacción.",
    "En tercer lugar, **de intervalo**: ordena según la magnitud y tiene **intervalos iguales** entre unidades: **unidad de medida común y constante**, por lo que tienen sentido las **diferencias** (de 80 a 90 hay lo mismo que de 150 a 160). El **origen es arbitrario**: un 0 no es ausencia, y 160 no es «el doble de inteligente» que 80. Ej.: temperatura en °C, inteligencia. **Por convención, las puntuaciones de los test psicológicos son de intervalo** (ansiedad, depresión, motivación, resiliencia, flexibilidad psicológica).",
    "Por último, **de razón**: además, **cero absoluto** (ausencia de la magnitud); admite igualdad, orden, suma, resta, **multiplicación y división** («la rata de 350 g pesa el doble que la de 175»). Ej.: longitud, peso, altura, **tiempo de reacción**, número de aciertos, horas de estudio.",
    "Ahora bien, **la definición operativa decide el nivel**: «conocimientos de Lengua» = intervalo, pero «número de aciertos en el examen» = razón; perseverancia con un test = intervalo, como número de intentos = razón; discriminación visual sí/no = nominal, número de veces que discrimina en 20 ensayos = razón. **Dicotomizar o politomizar** es categorizar una variable que podría medirse a un nivel superior (ratas de peso alto/bajo).",
    {
     "tabla": {
      "cap": "Ejemplos de cada escala y qué se puede decir con ella",
      "cab": [
       "Escala",
       "Ejemplo",
       "¿Qué podemos afirmar?"
      ],
      "filas": [
       [
        "Nominal",
        "Sexo, grupo sanguíneo, diagnóstico",
        "Que dos casos son iguales o distintos"
       ],
       [
        "Ordinal",
        "Nivel de estudios, puesto en una carrera",
        "Además, quién tiene más (pero no cuánto más)"
       ],
       [
        "Intervalo",
        "Temperatura en ºC, puntuación en un test de CI",
        "Además, que la diferencia 20-30 es igual a 30-40"
       ],
       [
        "Razón",
        "Tiempo de reacción, peso, nº de errores",
        "Además, que 4 segundos es el doble que 2"
       ]
      ]
     }
    },
    {
     "ej": {
      "t": "¿Por qué 20 ºC no es «el doble de calor» que 10 ºC?",
      "d": "Porque el 0 ºC es arbitrario (no significa ausencia de temperatura).",
      "pasos": [
       "Pasamos a ºF: 10 ºC = 50 ºF y 20 ºC = 68 ºF.",
       "Ahora el cociente es 68/50 = 1,36 y ya no es 2. Por tanto, en una escala de intervalo los cocientes cambian al cambiar la unidad, mientras que las diferencias se mantienen proporcionales."
      ],
      "sol": "Conclusión: «el doble» solo tiene sentido en la escala de razón."
     }
    },
    {
     "sub": [
      "",
      "Las cuantitativas pueden ser continuas o discretas"
     ]
    },
    "💡 **La idea:** dentro de las cuantitativas, una variable es **discreta** si entre dos valores seguidos no cabe ninguno (número de hijos: 1, 2, 3…) y **continua** si siempre cabe otro valor intermedio (tiempo: 1,5 s; 1,52 s; 1,523 s…). Por eso, aunque redondeemos el tiempo a segundos, sigue siendo continuo.",
    "Las variables medidas en escala de **intervalo y de razón** son **cuantitativas**. Según los valores que pueden tomar son **continuas** («dados dos valores, siempre se puede encontrar un tercer valor que esté incluido entre los dos primeros»: peso, miligramos de una hormona) o **discretas** (adoptan **valores aislados**: número de hijos; número de caras al lanzar dos monedas, que solo puede ser 0, 1 o 2).",
    {
     "tabla": {
      "cap": "Clasificación de variables con ejemplos",
      "cab": [
       "Variable",
       "Tipo",
       "Escala"
      ],
      "filas": [
       [
        "Número de cigarrillos al día",
        "Cuantitativa discreta",
        "Razón"
       ],
       [
        "Tiempo de reacción",
        "Cuantitativa continua",
        "Razón"
       ],
       [
        "Puntuación en un test de ansiedad",
        "Cuantitativa",
        "Intervalo"
       ],
       [
        "Nivel socioeconómico (bajo, medio, alto)",
        "Cuasicuantitativa",
        "Ordinal"
       ],
       [
        "Estado civil",
        "Cualitativa politómica",
        "Nominal"
       ],
       [
        "Aprobado / suspenso",
        "Cualitativa dicotómica",
        "Nominal"
       ]
      ]
     }
    }
   ],
   "k": [
    "Variable",
    "Medición",
    "Escala de medida",
    "Stevens 1946",
    "Nominal",
    "Dicotómica",
    "Politómica",
    "Ordinal = cuasicuantitativa",
    "Intervalo: cero arbitrario",
    "Razón: cero absoluto",
    "Definición operativa",
    "Continua",
    "Discreta"
   ],
   "ojo": "Lo que más cae en el examen es decir el tipo de variable de una tabla. Test psicológico → **intervalo** (cuantitativa); tiempo de reacción o aciertos → **razón**; bajo/medio/alto → **ordinal**; tipos de fármaco → **politómica** (nominal). Y la escala nominal **admite dos o más valores** (las dicotómicas son solo un caso)."
  },
  {
   "n": "1.5",
   "t": "Descripción de variables: distribución de frecuencias y representaciones gráficas",
   "h": "Primero se codifica y depura la matriz; después se cuentan las frecuencias",
   "m": "0.7",
   "p": [
    "💡 **La idea:** antes de calcular nada, los datos se ordenan en una **matriz** (filas = personas, columnas = variables), se codifican y se revisan. A continuación se resumen en una **distribución de frecuencias**, que es simplemente una tabla que dice cuántas veces aparece cada valor.",
    "La **matriz de datos** tiene los **casos en filas** y las **variables en columnas**. **Codificar** es asignar números a las variables cualitativas y cuasicuantitativas, registrar las cuantitativas y dar un código (un blanco o un número) a los **valores perdidos**. En las nominales vale cualquier número distinto por categoría; en las ordinales los números deben **respetar el orden**.",
    "Después, **depurar** es tratar los **datos perdidos** (no registrados; en cuantitativas a veces se **imputan** a partir de otros casos) y los **atípicos** («valor muy diferente al resto», por errores de grabación o valores extremos; distorsionan los análisis y suelen excluirse). Se recomienda revisar un **5-10 %** de los casos.",
    "Una vez depurada la matriz, una **distribución de frecuencias** es una tabla que resume la información de una variable: valores en filas y número de ocurrencias, porcentajes, etc. en columnas. Además de organizar, sirve para hacer gráficos y facilita el cálculo de estadísticos.",
    {
     "tabla": {
      "cap": "Matriz de datos de 5 estudiantes (cada fila es un caso; cada columna, una variable)",
      "cab": [
       "Caso",
       "Sexo (1 = M, 2 = V)",
       "Edad",
       "Horas de estudio",
       "Ansiedad"
      ],
      "filas": [
       [
        1,
        1,
        19,
        12,
        22
       ],
       [
        2,
        2,
        21,
        8,
        17
       ],
       [
        3,
        1,
        18,
        10,
        "—"
       ],
       [
        4,
        1,
        20,
        15,
        31
       ],
       [
        5,
        2,
        19,
        9,
        24
       ]
      ]
     }
    },
    "Fíjate en el caso 3: no tiene dato de ansiedad, así que es un **dato perdido**. Por tanto, antes de analizar hay que decidir qué hacer con él (depurar la matriz).",
    "💡 **La idea:** la **frecuencia absoluta** (nᵢ) cuenta cuántas veces sale un valor; la **relativa** (pᵢ = nᵢ/n) dice qué proporción supone; y las **acumuladas** van sumando de arriba abajo, de modo que responden a «¿cuántos tienen este valor o menos?». Por eso las acumuladas solo tienen sentido si los valores se pueden ordenar.",
    "**Frecuencia absoluta (nᵢ)**: número de veces que se repite cada valor; su suma es n. **Proporción o frecuencia relativa (pᵢ)** = nᵢ/n. **Porcentaje (Pᵢ)** = pᵢ × 100. Ej. (bachillerato): Ciencias 13 (0,325), Humanidades 21 (0,525), Artes 6 (0,15).",
    "A partir de ellas se obtienen las acumuladas. **Frecuencia absoluta acumulada (nₐ)**: «número de veces que se repite cada valor o cualquiera de los valores inferiores». **Proporción acumulada** pₐ = nₐ/n y **porcentaje acumulado** Pₐ = pₐ × 100. Se acumula **desde el valor más bajo**. En las **nominales no tiene sentido** acumular, porque no hay orden. Ej.: 29 personas tienen nivel de estudios de Bachillerato o inferior.",
    {
     "ej": {
      "t": "Construimos una tabla de frecuencias paso a paso",
      "d": "Preguntamos a 20 estudiantes cuántos hermanos tienen: 0, 1, 1, 2, 0, 1, 3, 1, 2, 1, 0, 1, 2, 4, 1, 1, 0, 2, 1, 3.",
      "pasos": [
       "Primero contamos cuántas veces aparece cada valor: el 0 sale 4 veces, el 1 sale 9, el 2 sale 4, el 3 sale 2 y el 4 sale 1. Comprobamos que suman n = 20.",
       "Después dividimos cada nᵢ entre 20 para obtener pᵢ (por ejemplo, 9/20 = 0,45) y multiplicamos por 100 para el porcentaje (45 %).",
       "Por último, acumulamos: nₐ del valor 2 = 4 + 9 + 4 = 17, es decir, 17 estudiantes tienen 2 hermanos o menos."
      ]
     }
    },
    {
     "tabla": {
      "cap": "Distribución de frecuencias del número de hermanos (n = 20)",
      "cab": [
       "Xᵢ",
       "nᵢ",
       "pᵢ",
       "%",
       "nₐ",
       "pₐ"
      ],
      "filas": [
       [
        0,
        4,
        0.2,
        20,
        4,
        0.2
       ],
       [
        1,
        9,
        0.45,
        45,
        13,
        0.65
       ],
       [
        2,
        4,
        0.2,
        20,
        17,
        0.85
       ],
       [
        3,
        2,
        0.1,
        10,
        19,
        0.95
       ],
       [
        4,
        1,
        0.05,
        5,
        20,
        1
       ]
      ],
      "pie": [
       "Total",
       20,
       1,
       100,
       "",
       ""
      ]
     }
    },
    {
     "graf": {
      "tipo": "barras",
      "x": [
       0,
       1,
       2,
       3,
       4
      ],
      "y": [
       4,
       9,
       4,
       2,
       1
      ],
      "tx": "Número de hermanos",
      "ty": "nᵢ",
      "cap": "Diagrama de barras: la variable es discreta, así que las barras van separadas"
     }
    },
    {
     "sub": [
      "1.5.1",
      "Descripción de variables cualitativas"
     ],
     "h": "El gráfico depende del tipo de variable: barras separadas o sectores"
    },
    "💡 **La idea:** el gráfico depende del tipo de variable. Así, para cualitativas usamos barras separadas o sectores; para cuantitativas discretas, barras (o líneas); y para cuantitativas agrupadas en intervalos, el **histograma**, cuyas barras van pegadas porque los intervalos son continuos. Además, si unimos los puntos medios de lo alto de cada barra obtenemos el **polígono de frecuencias**.",
    "**Cualitativas**: **diagrama de barras** (valores en el eje horizontal, altura = frecuencia o porcentaje) y **diagrama de sectores** (ángulo central proporcional a la frecuencia). El único índice apropiado es la **moda**.",
    {
     "graf": {
      "tipo": "barras",
      "x": [
       "Psicología",
       "Derecho",
       "Educación",
       "Historia"
      ],
      "y": [
       45,
       25,
       20,
       10
      ],
      "tx": "Carrera (variable nominal)",
      "ty": "%",
      "cap": "Variable cualitativa → diagrama de barras con las barras separadas"
     }
    },
    {
     "sub": [
      "1.5.2",
      "Descripción de variables ordinales o cuasicuantitativas"
     ],
     "h": "Lo mismo, pero respetando el orden y con acumuladas"
    },
    "En cuanto a las **ordinales**: barras o sectores **respetando el orden**; también **barras acumuladas**. Índices: mediana, moda y amplitud intercuartil.",
    {
     "sub": [
      "1.5.3",
      "Descripción de variables cuantitativas"
     ],
     "h": "Al agrupar en intervalos se usan los límites exactos, el punto medio y la amplitud"
    },
    "💡 **La idea:** cuando hay muchos valores distintos, se agrupan en **intervalos**. Sin embargo, como la variable suele ser continua, los límites que escribimos (los aparentes, 15-19) no cierran el hueco entre intervalos; por eso se usan los **límites exactos**, que se obtienen restando y sumando media unidad de medida (14,5-19,5). En consecuencia, la amplitud es 19,5 − 14,5 = 5 y el punto medio, 17.",
    "Con muchos valores se agrupa en **intervalos** («cada uno de los grupos de valores que ocupan una fila»). Agrupar **siempre pierde información**: se busca el equilibrio entre precisión y manejabilidad (el manual usa amplitud 5 para la ansiedad: 1-5, 6-10, …, 26-30).",
    "Para cada intervalo se definen, primero, los **límites aparentes**: delimitan el intervalo con la misma unidad que los datos; LIA es el valor menor y LSA el mayor. Hay **discontinuidad** entre intervalos. **Límites exactos o reales**: «no presentan discontinuidad»; **LIE = LIA − media unidad de medida** y **LSE = LSA + media unidad**. Datos enteros: ±0,5 (1-5 → 0,5-5,5); un decimal: ±0,05; dos decimales: ±0,005 (3,01-3,05 → 3,005-3,055; el valor 18,56 → 18,555-18,565).",
    "Por último, el **punto medio**: PM = (LIE + LSE)/2 = (LIA + LSA)/2 (381-400 → 390,5). **Amplitud del intervalo**: «diferencia entre el límite superior exacto y el límite inferior exacto» (381-400 → 400,5 − 380,5 = **20**). **Intervalo abierto**: sin límite inferior o superior («más de 30»).",
    {
     "tabla": {
      "cap": "Ejemplo: puntuaciones de ansiedad de 40 personas agrupadas en intervalos de amplitud 5",
      "cab": [
       "Intervalo",
       "Límites exactos",
       "PM",
       "nᵢ",
       "pᵢ",
       "nₐ",
       "pₐ"
      ],
      "filas": [
       [
        "10-14",
        "9,5-14,5",
        12,
        3,
        0.075,
        3,
        0.075
       ],
       [
        "15-19",
        "14,5-19,5",
        17,
        7,
        0.175,
        10,
        0.25
       ],
       [
        "20-24",
        "19,5-24,5",
        22,
        12,
        0.3,
        22,
        0.55
       ],
       [
        "25-29",
        "24,5-29,5",
        27,
        10,
        0.25,
        32,
        0.8
       ],
       [
        "30-34",
        "29,5-34,5",
        32,
        6,
        0.15,
        38,
        0.95
       ],
       [
        "35-39",
        "34,5-39,5",
        37,
        2,
        0.05,
        40,
        1
       ]
      ],
      "pie": [
       "Total",
       "",
       "",
       40,
       1,
       "",
       ""
      ]
     }
    },
    {
     "ej": {
      "t": "Cómo se leen las columnas de la tabla",
      "pasos": [
       "El intervalo 20-24 tiene límites exactos 19,5 y 24,5, así que su amplitud es I = 5 y su punto medio, PM = (19,5 + 24,5)/2 = 22.",
       "Tiene nᵢ = 12 personas, es decir, una proporción de 12/40 = 0,30 (30 %).",
       "Además, nₐ = 22 significa que 22 personas puntúan 24 o menos (en límites exactos, por debajo de 24,5)."
      ]
     }
    },
    "Finalmente, en las **cuantitativas**: discretas → **diagrama de barras** y **de líneas**. Continuas agrupadas en intervalos → **histograma**: extensión del diagrama de barras con los **rectángulos unidos** (continuidad), cada uno con **área proporcional a su frecuencia**; en el eje van los **límites exactos** o los **puntos medios**; puede ser acumulado. El **diagrama de líneas** o **polígono de frecuencias** sitúa un punto a la altura de la frecuencia en cada valor o punto medio y los une.",
    {
     "graf": {
      "tipo": "hist",
      "lim": [
       9.5,
       14.5,
       19.5,
       24.5,
       29.5,
       34.5,
       39.5
      ],
      "y": [
       3,
       7,
       12,
       10,
       6,
       2
      ],
      "poli": true,
      "tx": "Ansiedad (límites exactos)",
      "ty": "nᵢ",
      "cap": "Variable cuantitativa en intervalos → histograma (barras pegadas) y, en rojo, el polígono de frecuencias"
     }
    },
    {
     "graf": {
      "tipo": "linea",
      "x": [
       14.5,
       19.5,
       24.5,
       29.5,
       34.5,
       39.5
      ],
      "y": [
       3,
       10,
       22,
       32,
       38,
       40
      ],
      "tx": "Ansiedad (límite exacto superior)",
      "ty": "nₐ",
      "cap": "Polígono de frecuencias acumuladas: se dibuja sobre los límites exactos superiores y siempre sube"
     }
    }
   ],
   "k": [
    "Matriz de datos",
    "Codificar",
    "Valores perdidos",
    "Atípicos",
    "Distribución de frecuencias",
    "nᵢ",
    "pᵢ = nᵢ/n",
    "Pᵢ",
    "nₐ, pₐ, Pₐ",
    "Límites aparentes",
    "Límites exactos",
    "Media unidad de medida",
    "Punto medio",
    "Amplitud",
    "Intervalo abierto",
    "Barras",
    "Sectores",
    "Histograma",
    "Polígono de frecuencias"
   ],
   "ojo": "Si te dan un gráfico de **frecuencias acumuladas**, la absoluta de cada intervalo es su acumulada menos la anterior. Con 150 personas y acumuladas 15, 36, 87, 123, 150, la frecuencia relativa del tercer intervalo es (87 − 36)/150 = **0,34**. · La amplitud se calcula con los **límites exactos**: 381-400 tiene amplitud **20**, no 19. Si solo ves un gráfico, la amplitud es la **distancia entre dos puntos medios** consecutivos (11, 14, 17… → amplitud 3, intervalo 10-12, límites exactos 9,5-12,5). · Para una variable continua (tiempo de reacción, miligramos de hormona) la respuesta es **histograma**: el diagrama de barras no se usa con datos agrupados en intervalos y el de sectores no se usa en cuantitativas."
  },
  {
   "n": "1.6",
   "t": "Tendencia central, variabilidad y forma de una variable: aproximación gráfica",
   "h": "Toda distribución se describe por su tendencia central, su variabilidad y su forma",
   "m": "0.9",
   "p": [
    "💡 **La idea:** para describir una distribución basta con tres preguntas: ¿dónde está el centro? (tendencia central, tema 2); ¿cuánto se separan los datos? (variabilidad, tema 3); y ¿qué forma tiene? (asimetría y curtosis). En particular, en la **asimetría positiva** la mayoría saca puntuaciones bajas y unos pocos se van a la derecha (la «cola» va hacia los valores altos); en la **negativa**, al revés.",
    "Con **curvas suavizadas** (histogramas con muchas observaciones e intervalos cada vez más pequeños) se ven tres propiedades. **Tendencia central**: dónde se centra la distribución (los nacidos en 1990 son más altos que los de 1950, aunque las curvas se solapan). **Variabilidad**: grado de concentración; **homogénea** = poca variabilidad (valores cerca del promedio), **heterogénea** = mucha (niños de altas capacidades frente a niños de colegios de toda España).",
    "En primer lugar, la **asimetría**: grado en que los datos se reparten equilibradamente por encima y por debajo de la tendencia central. **Simétrica**: las dos mitades se superponen. **Asimétrica positiva**: «la mayor concentración de puntuaciones se produce en la **parte baja** de la escala» (examen muy difícil). **Asimétrica negativa**: «la mayor parte de las puntuaciones se sitúan en la **parte alta**» (examen muy fácil).",
    "En segundo lugar, la **curtosis**: grado de apuntamiento. **Leptocúrtica** = muy apuntada; **mesocúrtica** = intermedia; **platicúrtica** = muy aplastada.",
    {
     "graf": {
      "tipo": "hist",
      "lim": [
       0,
       2,
       4,
       6,
       8,
       10,
       12
      ],
      "y": [
       12,
       9,
       5,
       3,
       2,
       1
      ],
      "tx": "Número de errores",
      "ty": "nᵢ",
      "cap": "Asimetría POSITIVA: los datos se amontonan en los valores bajos y la cola va hacia la derecha"
     }
    },
    {
     "graf": {
      "tipo": "hist",
      "lim": [
       0,
       2,
       4,
       6,
       8,
       10,
       12
      ],
      "y": [
       1,
       2,
       3,
       5,
       9,
       12
      ],
      "tx": "Nota en un examen fácil",
      "ty": "nᵢ",
      "cap": "Asimetría NEGATIVA: los datos se amontonan en los valores altos y la cola va hacia la izquierda"
     }
    }
   ],
   "k": [
    "Homogénea",
    "Heterogénea",
    "Asimetría positiva",
    "Asimetría negativa",
    "Leptocúrtica",
    "Mesocúrtica",
    "Platicúrtica"
   ],
   "ojo": "Asimetría **positiva** = muchas notas **bajas** y cola a la derecha. Ej. de examen: notas de 0 a 10 con media 5 y el 75 % entre 1 y 3 → **asimétrica positiva**. Curtosis **igual a cero** = **mesocúrtica**."
  }
 ],
 "examen": [
  "Del Tema 1 caen **2 o 3 preguntas** por examen (unas 25 preguntas de 3 opciones de los 10 temas). En el banco oficial de PsicotestUNED hay 31 de este tema (2021-2026).",
  "Lo más repetido (unas 10 veces): **qué tipo de variable es** una de la tabla del examen: test psicológico → **intervalo/cuantitativa**; tiempo de reacción → **razón**; bajo-medio-alto o suspenso-sobresaliente → **ordinal**; tipo de fármaco → **politómica**; número de hijos → **discreta**.",
  "Segundo en frecuencia (5 veces): **la amplitud del intervalo** de una tabla (LSE − LIE; o la distancia entre puntos medios).",
  "También: **qué gráfico** usar (cuantitativa continua → **histograma**), **la forma** (concentración abajo → **asimétrica positiva**), **curtosis 0 = mesocúrtica**, **población frente a muestra** y **parámetro frente a estadístico**, y porcentajes **acumulados** leídos de una tabla.",
  "Truco: para los límites exactos suma y resta **media unidad** del último decimal (enteros ±0,5)."
 ]
};

window.RESUMENES["datos-2"] = {
 "clave": [
  "**Media**: X̄ = ΣXᵢ/n = Σnᵢ Xᵢ/n = Σpᵢ Xᵢ (con intervalos, punto medio). Solo **cuantitativas**. Propiedades: **Σ(Xᵢ − X̄) = 0**; si Y = bX + a, **Ȳ = bX̄ + a**; **media ponderada** = Σnⱼ X̄ⱼ / Σnⱼ.",
  "**Mediana**: divide la distribución en dos mitades del 50 %. Con intervalos: **Md = Lᵢ + [(n/2 − n_d)/n_c]·I**. No le afectan los extremos: mejor en **asimétricas**. No en cualitativas.",
  "**Moda**: valor o categoría de **mayor frecuencia absoluta**; con intervalos, el **punto medio del intervalo modal**. Única para **cualitativas**. Puede haber varias o ninguna (amodal).",
  "Nominal → **Mo**; ordinal → **Mo y Md**; intervalo/razón → **Mo, Md y X̄**. Si es **simétrica y unimodal**, las tres **coinciden**.",
  "**Pₖ = Lᵢ + [(n·k/100 − n_d)/n_c]·I**. **Q₁ = P25, Q₂ = P50 = Md = D₅, Q₃ = P75**; Dᵢ = P(10·i)."
 ],
 "secciones": [
  {
   "n": "2.1",
   "t": "Introducción",
   "m": "0.0",
   "p": [
    "💡 **La idea:** un índice de tendencia central es **un solo número** que representa a todo el grupo. Hay tres: la **media** (el reparto equitativo), la **mediana** (el valor del centro) y la **moda** (el valor más repetido). Por tanto, la pregunta de examen suele ser cuál conviene en cada caso.",
    "Cuando hay muchas observaciones se resume la tendencia central con un valor que represente al conjunto: las **medidas, índices o estadísticos de tendencia central**. Además permiten **comparar** grupos (autoestima de 100 niños y 100 niñas). Los tres principales son la **media aritmética**, la **mediana** y la **moda**."
   ],
   "k": [
    "Tendencia central",
    "Media",
    "Mediana",
    "Moda"
   ]
  },
  {
   "n": "2.2",
   "t": "Índices de tendencia central",
   "h": "Resumen la distribución en un solo valor",
   "m": "0.2",
   "p": [
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "Media",
       "l": [
        "El **reparto equitativo**",
        "Usa **todos** los valores"
       ]
      },
      {
       "c": "#0f8f6e",
       "t": "Mediana",
       "l": [
        "El valor del **centro**",
        "Deja el 50 % a cada lado"
       ]
      },
      {
       "c": "#d9731a",
       "t": "Moda",
       "l": [
        "El valor **más repetido**",
        "La única para **cualitativas**"
       ]
      }
     ]
    },
    {
     "sub": [
      "2.2.1",
      "Media aritmética"
     ]
    },
    {
     "sub": [
      "",
      "La media es la suma de los valores entre n y aprovecha toda la información"
     ]
    },
    "💡 **La idea:** la media es lo que le tocaría a cada uno si repartiéramos el total a partes iguales. Por ejemplo, si cinco estudiantes sacan 4, 6, 7, 7 y 9, la suma es 33 y la media, 33/5 = 6,6.",
    "La **media aritmética** (promedio) es el índice más conocido y usado, por su sencillez y porque es la base de muchas técnicas. Es el valor central alrededor del cual están la mayoría de las observaciones; geométricamente, el **«centro de gravedad»** de la distribución (**Amón, 1999**). **Solo se calcula en variables cuantitativas** (intervalo o razón).",
    "Su definición literal es esta: «la suma de todos los valores observados de la variable divididos por el número total de observaciones»: **X̄ = ΣXᵢ/n**. Con una tabla: **X̄ = Σnᵢ Xᵢ / n** o **X̄ = Σpᵢ Xᵢ**; con intervalos, Xᵢ es el **punto medio**. Ej. (notas de 40 alumnos): Σnᵢ Xᵢ = 236 → X̄ = 5,9. **Con las frecuencias acumuladas no se puede calcular**: primero hay que obtener las absolutas. Aprovecha **toda la información** (usa todas las puntuaciones).",
    {
     "ej": {
      "t": "Media con una tabla de frecuencias",
      "d": "Con la tabla del número de hermanos (tema 1): 0 (4 veces), 1 (9), 2 (4), 3 (2) y 4 (1).",
      "pasos": [
       "Multiplicamos cada valor por su frecuencia: 0·4 + 1·9 + 2·4 + 3·2 + 4·1 = 0 + 9 + 8 + 6 + 4 = 27.",
       "Dividimos entre n = 20: X̄ = 27/20 = 1,35 hermanos."
      ],
      "sol": "X̄ = 1,35. Fíjate en que la media no tiene por qué ser un valor que exista (nadie tiene 1,35 hermanos)."
     }
    },
    {
     "ej": {
      "t": "Media con intervalos: se usa el punto medio",
      "d": "Con la tabla de ansiedad (40 personas).",
      "tabla": {
       "cab": [
        "PM",
        "nᵢ",
        "nᵢ·PM"
       ],
       "filas": [
        [
         12,
         3,
         36
        ],
        [
         17,
         7,
         119
        ],
        [
         22,
         12,
         264
        ],
        [
         27,
         10,
         270
        ],
        [
         32,
         6,
         192
        ],
        [
         37,
         2,
         74
        ]
       ],
       "pie": [
        "Σ",
        40,
        955
       ]
      },
      "pasos": [
       "Como no sabemos el valor exacto de cada persona, suponemos que todas valen el punto medio de su intervalo.",
       "Por tanto, X̄ = Σ nᵢ·PM / n = 955/40 = 23,875."
      ]
     }
    },
    {
     "sub": [
      "",
      "Cuatro propiedades de la media que se preguntan como ejercicios"
     ]
    },
    "💡 **La idea:** estas propiedades permiten calcular medias sin rehacer todos los datos. Así, si a todos les sumamos 2 puntos, la media sube 2; si multiplicamos por 10, la media se multiplica por 10; y si juntamos dos grupos, la media total es una media **ponderada** (pesa más el grupo más grande).",
    "**1. La suma de las desviaciones respecto a la media es cero**: Σ(Xᵢ − X̄) = 0 (con tabla, **Σnᵢ(Xᵢ − X̄) = 0**; si olvidas multiplicar por nᵢ no sale 0).",
    "En segundo lugar, **2. Sumar una constante**: si Yᵢ = Xᵢ + a, entonces **Ȳ = X̄ + a** (diez puntuaciones con media 15 a las que se suma 5 → media 20). **3. Multiplicar por una constante**: si Yᵢ = b·Xᵢ, **Ȳ = b·X̄**. Juntas: Y = 10X + 5 con X̄ = 8 → Ȳ = 85. En Psicología se usan estas transformaciones para evitar negativos y decimales.",
    "Por último, **4. Media de J muestras o media ponderada**: **X̄p = (n₁X̄₁ + n₂X̄₂ + … + n_J X̄_J) / (n₁ + … + n_J)**. **No es la media de las medias**, salvo que todos los grupos tengan el **mismo n**. Ej.: Ciencias (13; 6,15), Humanidades (21; 5,71), Artes (6; 6,0) → 5,9. También sirve para combinar pruebas con **pesos**: prácticas 60 % con media 6 y examen 40 % con media 5 → 0,6·6 + 0,4·5 = **5,6**.",
    {
     "ej": {
      "t": "Transformación lineal y media ponderada",
      "pasos": [
       "Un examen tiene X̄ = 6. El profesor suma 1 punto a todos y después multiplica por 1,5 para pasarlo a otra escala: Y = 1,5·(X + 1), luego Ȳ = 1,5·(6 + 1) = 10,5.",
       "En el grupo A (n = 10) la media es 6 y en el B (n = 30) es 8. La media conjunta NO es (6 + 8)/2 = 7, sino (10·6 + 30·8)/40 = 300/40 = 7,5, porque el grupo B pesa el triple."
      ]
     }
    },
    {
     "sub": [
      "",
      "La media no sirve con intervalos abiertos ni en distribuciones muy asimétricas"
     ]
    },
    "💡 **La idea:** la media tiene un punto débil: como usa todos los valores, un solo dato extremo la arrastra. Por ejemplo, con las notas 4, 6, 7, 7 y 9 la media es 6,6; en cambio, si el 9 fuese un 40 (un error al teclear), la media subiría a 12,8 aunque nadie haya cambiado de nota. Además, con un intervalo abierto («más de 50») no conocemos el punto medio, así que tampoco podemos calcularla.",
    "**a)** Con datos agrupados, **no se puede calcular si el intervalo máximo no tiene límite superior y/o el mínimo no tiene límite inferior** (no hay punto medio). **b)** Es **sensible a unas pocas observaciones extremas**, típicas de distribuciones **marcadamente asimétricas**. Si los extremos son errores se eliminan; si aportan información, se usa un índice menos sensible como la **mediana**.",
    {
     "ojo": "La media **no se puede calcular** con un intervalo **abierto** en un extremo, y la arrastran los **valores extremos**: en ese caso, la **mediana**."
    },
    {
     "sub": [
      "2.2.2",
      "La mediana"
     ],
     "h": "La mediana deja el 50 % de las observaciones a cada lado"
    },
    "💡 **La idea:** la mediana es el valor que queda en el centro cuando ordenamos los datos: la mitad está por debajo y la otra mitad por encima. A diferencia de la media, apenas se mueve con valores extremos (con 4, 6, 7, 7, 40 la mediana sigue siendo 7).",
    "**Mediana (Md)**: «valor que divide la distribución de frecuencias de la variable en dos partes iguales, conteniendo cada una el 50 % de las observaciones». Solo intervienen los valores centrales, así que **no le afectan los extremos**: es más apropiada en **distribuciones asimétricas**. Se calcula en todo tipo de variables **excepto las cualitativas**. No tiene por qué coincidir con un valor real.",
    "Para calcularla con **pocos casos**: se ordenan de menor a mayor. Si **n es impar**, la Md es el valor en la posición **(n + 1)/2** (3, 4, 5, 13, 15 → Md = 5). Si **n es par**, es la **media de los valores en las posiciones n/2 y n/2 + 1**.",
    "Con una tabla agrupada, en cambio, el **intervalo crítico** es el primero (empezando por los valores bajos) cuya **nₐ ≥ n/2** (o pₐ ≥ 0,50). **Md = Lᵢ + [(n/2 − n_d)/n_c]·I**, con Lᵢ = límite inferior **exacto** del intervalo crítico, n_d = frecuencia acumulada **por debajo** del intervalo crítico, n_c = frecuencia absoluta del intervalo crítico e I = amplitud. Ej. (ansiedad de 40 alumnos): n/2 = 20, crítico 6-10, Md = 5,5 + [(20 − 13)/12]·5 = **8,42**. La fórmula se basa en **interpolación**: supone que las puntuaciones se reparten de forma **homogénea** dentro del intervalo.",
    "Del mismo modo, **sin intervalos** es el mismo cálculo con **I = 1** y límites exactos ±0,5. **No se puede calcular** en variables **cualitativas** ni cuando el **intervalo crítico es el abierto** (no se conoce su amplitud).",
    {
     "ej": {
      "t": "Mediana con intervalos (tabla de ansiedad)",
      "pasos": [
       "Buscamos la mitad: n/2 = 40/2 = 20.",
       "El intervalo crítico es el primero cuya nₐ llega a 20: el 20-24 (nₐ = 22). Sus datos: Lᵢ = 19,5; I = 5; nᵢ = 12; y por debajo hay n_d = 10.",
       "Aplicamos Md = Lᵢ + [(n/2 − n_d)/nᵢ]·I = 19,5 + [(20 − 10)/12]·5 = 19,5 + 4,17 = 23,67."
      ],
      "sol": "Md ≈ 23,67: la mitad de las personas puntúa menos de 23,67 en ansiedad."
     }
    },
    {
     "sub": [
      "2.2.3",
      "La moda"
     ],
     "h": "La moda es el valor más frecuente y la única para variables cualitativas"
    },
    "💡 **La idea:** la moda es el valor que más se repite; por eso es el único índice que sirve para variables nominales (¿qué carrera es la más elegida?). En intervalos, la moda es el punto medio del intervalo con más frecuencia: en la tabla de ansiedad, el 20-24, así que Mo = 22. Además, puede haber dos modas (bimodal) o más.",
    "**Moda (Mo)**: «el valor o categoría de la variable con mayor frecuencia absoluta». Si hay un único valor con la frecuencia máxima la distribución es **unimodal**; con dos, **bimodal**; con tres, **trimodal**. Si todos tienen la misma frecuencia es **amodal** y no se calcula.",
    "En cuanto a su cálculo, en una **cualitativa**, la categoría más frecuente (Humanidades, 21); en una **cuantitativa sin agrupar**, el valor más frecuente (notas de aprobados: Mo = 7; con todas las notas hay dos modas, 4 y 7); **agrupada en intervalos**, el **punto medio del intervalo modal** (1-5 con 13 casos → Mo = 3).",
    "Por último, estas son sus características: **a)** cálculo sencillo y fácil interpretación; **b)** de los tres índices, **es el único que se puede calcular en variables cualitativas**; **c)** con intervalos abiertos se puede calcular, **salvo que el intervalo modal sea el abierto**.",
    {
     "ojo": "Con intervalos abiertos la moda **sí** se calcula, **salvo** que el intervalo modal sea el abierto."
    },
    {
     "sub": [
      "2.2.4",
      "Elección de un índice de tendencia central"
     ],
     "h": "Se elige primero la media, si no se puede la mediana y, en último lugar, la moda"
    },
    "💡 **La idea:** el orden de preferencia es media → mediana → moda. Primero la media, porque usa toda la información; sin embargo, si la variable es ordinal, la distribución es muy asimétrica o hay intervalos abiertos, pasamos a la mediana; y si la variable es nominal, solo queda la moda.",
    "Primera opción: la **media**, porque en ella se basan muchas técnicas. Se desaconseja si la distribución es **asimétrica con pocos valores extremos**: con 3, 4, 5, 13, 15 la media es 8 y la mediana 5; si 15 pasa a 74, la media sube a **19,8** y la mediana sigue en **5**. Tampoco tiene sentido en variables nominales u ordinales ni con intervalos abiertos en los extremos.",
    "Si no es posible, la segunda opción es la **mediana** (resistente a extremos; vale en ordinales y con intervalos abiertos). No se puede si la variable es nominal o si cae en el intervalo abierto. Entonces queda la **moda**, que a su vez no se puede si la distribución es amodal o el intervalo modal es el abierto. Con software se recomienda calcular los tres cuando proceda.",
    "En resumen, según el **cuadro 2.1**: **nominal** (cualitativa) → Mo; **ordinal** (cuasicuantitativa) → Mo, Md; **de intervalo o razón** (cuantitativa discreta o continua) → Mo, Md, X̄. Cuando la distribución es **simétrica y unimodal**, **media, mediana y moda coinciden** (edad en un centro de adultos: 42).",
    {
     "tabla": {
      "cap": "Qué índice usar",
      "cab": [
       "Situación",
       "Índice"
      ],
      "filas": [
       [
        "Variable nominal (carrera, diagnóstico)",
        "Moda"
       ],
       [
        "Variable ordinal (nivel de estudios)",
        "Mediana (y moda)"
       ],
       [
        "Cuantitativa simétrica sin intervalos abiertos",
        "Media"
       ],
       [
        "Cuantitativa muy asimétrica (sueldos, tiempos)",
        "Mediana"
       ],
       [
        "Hay un intervalo abierto («más de…»)",
        "Mediana"
       ]
      ]
     }
    },
    {
     "graf": {
      "tipo": "hist",
      "lim": [
       0,
       2,
       4,
       6,
       8,
       10,
       12
      ],
      "y": [
       12,
       9,
       5,
       3,
       2,
       1
      ],
      "tx": "Asimetría positiva",
      "ty": "nᵢ",
      "cap": "En la asimetría positiva la cola tira de la media hacia la derecha: Mo < Md < X̄"
     }
    }
   ],
   "k": [
    "Centro de gravedad",
    "Amón 1999",
    "Σnᵢ Xᵢ / n",
    "Σpᵢ Xᵢ",
    "Punto medio",
    "Σ(Xᵢ − X̄) = 0",
    "Ȳ = bX̄ + a",
    "Media ponderada",
    "Intervalo abierto",
    "Valores extremos",
    "(n + 1)/2",
    "Intervalo crítico",
    "Md = Lᵢ + [(n/2 − n_d)/n_c]·I",
    "Interpolación",
    "Unimodal",
    "Bimodal",
    "Amodal",
    "Intervalo modal",
    "Cuadro 2.1",
    "Simétrica y unimodal",
    "Media ≠ mediana → atípicos"
   ],
   "ojo": "Las acumuladas se cuentan **siempre desde el valor más bajo**, aunque la tabla venga ordenada de mayor a menor. Y Lᵢ es el límite **exacto** (6-10 → 5,5). · La moda es un índice de **tendencia central** (no de posición ni de variabilidad), y es el índice **para cualitativas**, pero no el único posible en otras variables. · Si en un examen la media y la mediana de unos tiempos de reacción son **muy distintas**, la conclusión es que hay **valores atípicos** (asimetría)."
  },
  {
   "n": "2.3",
   "t": "Índices de posición",
   "m": "0.5",
   "p": [
    "💡 **La idea:** los índices de posición dicen en qué lugar del grupo queda alguien. Por ejemplo, si tu puntuación es el percentil 80 (P₈₀), el 80 % saca menos que tú. Así pues, los cuartiles son tres percentiles concretos: Q₁ = P₂₅, Q₂ = P₅₀ = mediana y Q₃ = P₇₅; y los deciles van de 10 en 10.",
    "Los **índices de posición** «informan acerca de la posición relativa de un sujeto con respecto a su grupo de referencia» (¿qué puntuación supera al 50 % de la clase?, ¿qué porcentaje está por debajo de un 15?). Dividen la distribución en partes con igual número de observaciones. **Requieren al menos nivel ordinal**. En Psicología se usan en los **baremos** de los test (Psicometría).",
    {
     "sub": [
      "2.3.1",
      "Percentiles"
     ]
    },
    "Empezamos por los **percentiles o centiles**: «los 99 valores que dividen en 100 partes iguales la distribución». El **percentil k (Pₖ)** «deja por debajo de sí un porcentaje k de observaciones», k = 1, …, 99 (si 8,5 deja por debajo al 95 %, P95 = 8,5).",
    "Para calcular Pₖ, el intervalo crítico = el primero con **nₐ ≥ n·k/100**; **Pₖ = Lᵢ + [(n·k/100 − n_d)/n_c]·I**. Ej.: P75 de la ansiedad: 40·75/100 = 30 → crítico 11-15 → P75 = 10,5 + [(30 − 25)/8]·5 = **13,63**; P25: 10 → crítico 1-5 → P25 = 0,5 + (10/13)·5 = **4,35**.",
    "También se puede hacer al revés. **Percentil de una puntuación**: se despeja k: **k = {[(Pₖ − Lᵢ)/I]·n_c + n_d}·100/n**. Si sale con decimales se redondea al **entero más próximo** (primer decimal ≥ 5 → hacia arriba; 91,5 → **P92** para X = 20). Si la puntuación es a la vez límite exacto superior de un intervalo e inferior del siguiente, **se puede usar cualquiera de los dos** y sale igual (10,5 → **P63**).",
    {
     "ej": {
      "t": "Percentil 25 y percentil 75 con la tabla de ansiedad",
      "pasos": [
       "P₂₅: buscamos n·25/100 = 10. El primer intervalo con nₐ ≥ 10 es el 15-19 (Lᵢ = 14,5; n_d = 3; nᵢ = 7). P₂₅ = 14,5 + [(10 − 3)/7]·5 = 19,5.",
       "P₇₅: buscamos 40·75/100 = 30. El intervalo crítico es el 25-29 (Lᵢ = 24,5; n_d = 22; nᵢ = 10). P₇₅ = 24,5 + [(30 − 22)/10]·5 = 28,5.",
       "En consecuencia, el 50 % central de las personas puntúa entre 19,5 y 28,5."
      ]
     }
    },
    {
     "ej": {
      "t": "Al revés: ¿qué percentil ocupa una puntuación de 27?",
      "pasos": [
       "27 está en el intervalo 25-29 (Lᵢ = 24,5; n_d = 22; nᵢ = 10; I = 5).",
       "Personas por debajo de 27: n_d + [(27 − 24,5)/5]·nᵢ = 22 + 0,5·10 = 27.",
       "k = 27/40·100 = 67,5. Es decir, una puntuación de 27 deja por debajo al 67,5 % del grupo."
      ]
     }
    },
    {
     "sub": [
      "2.3.2",
      "Cuartiles y deciles"
     ]
    },
    "Por último, los **cuartiles**: «tres valores de la distribución que dividen en cuatro partes de igual frecuencia»: **Q₁ = P25**, **Q₂ = P50 = Md**, **Q₃ = P75**. **Deciles**: «nueve valores que dividen en diez partes iguales»: D₁ = P10, D₂ = P20, …, **D₅ = P50 = Md**, …, D₉ = P90. Todos se calculan con la fórmula de los percentiles (con I = 1 si no hay intervalos)."
   ],
   "k": [
    "Percentil",
    "Pₖ = Lᵢ + [(nk/100 − n_d)/n_c]·I",
    "Cuartiles",
    "Deciles",
    "Baremos"
   ],
   "ojo": "El **quinto decil** equivale a la **mediana** (y a Q₂ y P50). En el examen suelen pedir el **Q₁**, el **P75** o qué percentil corresponde a una puntuación de una tabla."
  }
 ],
 "examen": [
  "Del Tema 2 caen **2 o 3 preguntas** por examen, casi siempre de cálculo con la **Tabla 1** del examen (32 preguntas en el banco oficial).",
  "Lo más repetido: **media** de una tabla agrupada, **mediana**, **primer cuartil** y **P75**, **qué percentil corresponde a una puntuación** y la **moda** de un grupo.",
  "Teoría que cae: la moda es un índice de **tendencia central**; el índice para **ordinales** no es la media; el **5.º decil = mediana**; sumar una constante suma la constante a la media; la **media ponderada** de dos grupos.",
  "Si media y mediana son **muy distintas** → hay **valores atípicos**.",
  "Repasa la fórmula de Pₖ y que Lᵢ es el límite **exacto** y n_d la acumulada **anterior** al intervalo crítico."
 ]
};

window.RESUMENES["datos-3"] = {
 "clave": [
  "**Varianza**: promedio de las desviaciones al cuadrado respecto a la media: **S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄²**. **Desviación típica** S = √S² (mismas unidades que la variable). Si **Y = bX + a → S²ᵧ = b²S²ₓ** y Sᵧ = |b|Sₓ.",
  "**Coeficiente de variación** CV = (S/X̄)·100: el índice para **comparar la dispersión** de grupos o variables. **Amplitud intercuartil** A_IQ = Q₃ − Q₁: para distribuciones **asimétricas**.",
  "**Pearson** A_P = (X̄ − Mo)/S (adimensional, solo **unimodales**). **Fisher** A_F = Σnᵢ(Xᵢ − X̄)³/(nS³), el mejor. > 0 positiva; < 0 negativa; 0 simétrica.",
  "**Curtosis** C_r = Σnᵢ(Xᵢ − X̄)⁴/(nS⁴) − 3: 0 meso, > 0 lepto, < 0 plati.",
  "**Diagrama de caja** (Tukey, 1977): caja Q₁-Q₃, línea en la Md; atípicos fuera de Q₁ − 1,5·A_IQ y Q₃ + 1,5·A_IQ. **Diferenciales** x = X − X̄ (media 0, misma varianza); **típicas** z = (X − X̄)/S (media 0, varianza 1)."
 ],
 "secciones": [
  {
   "n": "3.1",
   "t": "Introducción",
   "h": "La variabilidad dice cuánto se parecen o se alejan las puntuaciones",
   "m": "0.0",
   "p": [
    "💡 **La idea:** dos grupos pueden tener la misma media y, sin embargo, ser muy distintos. Por ejemplo, las notas 5, 5, 5, 5, 5 y las notas 1, 3, 5, 7, 9 tienen media 5; en cambio, en el primer grupo todos son iguales y en el segundo están muy repartidos. La variabilidad mide precisamente eso.",
    "La **variabilidad o dispersión** «hace referencia al grado en que las puntuaciones se asemejan o diferencian entre sí, o se aproximan o alejan de una medida de tendencia central». Es tan importante como la tendencia central: dos distribuciones con la misma media pueden diferir mucho en dispersión. **Menos variabilidad = muestra más homogénea**; si todas las puntuaciones fueran iguales no habría variabilidad.",
    {
     "graf": {
      "tipo": "disp",
      "p": [
       [
        1,
        1
       ],
       [
        3,
        1
       ],
       [
        5,
        1
       ],
       [
        7,
        1
       ],
       [
        9,
        1
       ],
       [
        5,
        2
       ],
       [
        5,
        2.15
       ],
       [
        5,
        2.3
       ],
       [
        5,
        2.45
       ],
       [
        5,
        2.6
       ]
      ],
      "tx": "Nota",
      "ty": "Grupo",
      "cap": "Abajo, el grupo disperso (1, 3, 5, 7, 9); arriba, el grupo homogéneo (todos 5). La media es la misma: 5"
     }
    }
   ],
   "k": [
    "Dispersión",
    "Homogénea",
    "Heterogénea"
   ]
  },
  {
   "n": "3.2",
   "t": "Medidas de variabilidad",
   "h": "Unas miden la distancia entre las puntuaciones y otras, la distancia a la media",
   "m": "0.3",
   "p": [
    "Además, hay índices que miden cuánto difieren las puntuaciones **entre sí** (**amplitud total** y **amplitud intercuartil**) y otros que miden la dispersión **respecto a la media** (**varianza** y **desviación típica**). Para **comparar** distribuciones se usa el **coeficiente de variación**.",
    {
     "sub": [
      "3.2.1",
      "Amplitud total o rango"
     ],
     "h": "La amplitud total solo mira los dos extremos"
    },
    "💡 **La idea:** la amplitud total es lo más sencillo: el mayor menos el menor. Por ejemplo, con 2, 4, 4, 6, 9 la AT = 9 − 2 = 7. Sin embargo, como solo mira dos datos, un único valor extremo la dispara.",
    "**Amplitud total, rango o recorrido** (AT): distancia entre la puntuación máxima y la mínima, **AT = X_máx − X_mín** (notas de 1 a 10 → 9). Con intervalos: LSE del intervalo máximo menos LIE del mínimo. Es muy sencilla pero **usa muy poca información** y **solo es sensible a los valores extremos**; se recomienda como información complementaria.",
    {
     "ojo": "La amplitud total usa **muy poca información** y solo es sensible a los **valores extremos**."
    },
    {
     "sub": [
      "3.2.2",
      "Varianza y desviación típica"
     ]
    },
    {
     "sub": [
      "",
      "La desviación media evita que las desviaciones se anulen con el valor absoluto"
     ]
    },
    "💡 **La idea:** si sumamos las distancias a la media, las positivas y las negativas se anulan y siempre sale 0. Por eso la desviación media toma las distancias en valor absoluto. Por ejemplo, con 2, 4, 4, 6, 9 (X̄ = 5) las distancias son 3, 1, 1, 1 y 4, y su promedio es 10/5 = 2.",
    "El promedio de las desviaciones Σ(Xᵢ − X̄)/n no sirve porque **siempre vale 0**. Una solución es el valor absoluto: **desviación media DM = Σ|Xᵢ − X̄|/n**. Se usa muy poco porque el valor absoluto es **poco manejable matemáticamente**. La otra solución, elevar al cuadrado, da la varianza.",
    {
     "clave": "Σ(Xᵢ − X̄) **siempre vale 0**. Dos salidas: el **valor absoluto** (desviación media) o **elevar al cuadrado** (varianza)."
    },
    {
     "sub": [
      "",
      "La varianza y la desviación típica son los índices de dispersión de referencia"
     ]
    },
    "💡 **La idea:** la varianza evita el problema de los signos elevando las distancias al cuadrado. Después, como el resultado queda en unidades al cuadrado, se hace la raíz y se obtiene la **desviación típica**, que ya está en la unidad de la variable. Por tanto, la desviación típica es, más o menos, «cuánto se aleja un dato típico de la media».",
    "**Varianza (S²ₓ)**: «promedio de los cuadrados de las desviaciones de las puntuaciones con respecto a la media»: **S² = Σ(Xᵢ − X̄)²/n**, o de forma abreviada **S² = ΣXᵢ²/n − X̄²**. Primero se elevan al cuadrado las diferencias y después se promedian. Ej.: 5, 13, 4, 15, 3 (X̄ = 8) → S² = 124/5 = **24,8**.",
    "Si los datos vienen en una tabla, **S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄² = Σpᵢ Xᵢ² − X̄²** (con intervalos, Xᵢ = punto medio). Ej.: notas (X̄ = 5,9): 1540/40 − 5,9² = 38,5 − 34,81 = **3,69**; ansiedad del grupo 1 (X̄ = 11,5): 3600/20 − 132,25 = **47,75**.",
    "Por otra parte, la varianza está en las **unidades de la variable al cuadrado** (metros²). La **desviación típica** es «la raíz cuadrada positiva de la varianza»: **Sₓ = √S²ₓ**, y se expresa en las **mismas unidades que la variable**; por eso se usa más.",
    "En cuanto a sus propiedades, 1) usan **todas** las puntuaciones; 2) miden la variabilidad **respecto a la media**, así que solo deben usarse si es apropiado usar la media; 3) **nunca son negativas** y solo valen **0 si todas las puntuaciones son iguales**; 4) con **Y = bX + a**: **S²ᵧ = b²S²ₓ** y **Sᵧ = |b|·Sₓ** (sumar o restar una constante no cambia la dispersión; multiplicar la multiplica por b² en la varianza y por |b| en la desviación típica).",
    "Por último, la **cuasivarianza**: **S²ₙ₋₁ = Σ(Xᵢ − X̄)²/(n − 1)**, y su raíz, la **cuasidesviación típica**. Se usan en **inferencia** como estimadores de la varianza y la desviación típica de la **población** (tema 10).",
    {
     "ej": {
      "t": "Varianza y desviación típica paso a paso",
      "d": "Datos: 2, 4, 4, 6, 9.",
      "tabla": {
       "cab": [
        "Xᵢ",
        "Xᵢ − X̄",
        "(Xᵢ − X̄)²",
        "Xᵢ²"
       ],
       "filas": [
        [
         2,
         -3,
         9,
         4
        ],
        [
         4,
         -1,
         1,
         16
        ],
        [
         4,
         -1,
         1,
         16
        ],
        [
         6,
         1,
         1,
         36
        ],
        [
         9,
         4,
         16,
         81
        ]
       ],
       "pie": [
        "Σ = 25",
        0,
        28,
        153
       ]
      },
      "pasos": [
       "Media: X̄ = 25/5 = 5. Comprobamos que la suma de las desviaciones es 0.",
       "Varianza: S² = 28/5 = 5,6. Con la otra fórmula: S² = 153/5 − 5² = 30,6 − 25 = 5,6 (sale lo mismo).",
       "Desviación típica: S = √5,6 = 2,37.",
       "Cuasivarianza: S²ₙ₋₁ = 28/4 = 7, y cuasidesviación típica Sₙ₋₁ = √7 = 2,65 (siempre algo mayor que S)."
      ]
     }
    },
    {
     "sub": [
      "3.2.3",
      "Coeficiente de variación"
     ],
     "h": "Para comparar la dispersión de grupos o variables se usa el coeficiente de variación"
    },
    "💡 **La idea:** la desviación típica depende de la unidad (no es lo mismo 7 kg que 7 cm), así que para comparar la dispersión de variables distintas se divide entre la media: CV = (S/X̄)·100. Por tanto, el CV es un porcentaje sin unidades.",
    "Las variables suelen medirse en unidades distintas, así que no se pueden comparar sus varianzas o desviaciones típicas. Hace falta un **índice de variabilidad relativa** que no dependa de las unidades: el **coeficiente de variación**, **CV = (Sₓ/X̄)·100**, en **porcentaje**. Está definido para **X̄ > 0** y conviene darlo junto a la media y la desviación típica.",
    "Por otro lado, **también para dos grupos en la misma variable** hace falta el CV; la desviación típica solo vale si **las medias son iguales**. Ej. del manual (ansiedad): grupo 1 con X̄ = 11,5 y S = 6,91 → **CV = 60,09 %**; grupo 2 con X̄ = 7,75 y S = 5,36 → **CV = 69,16 %**. El grupo 2 (tratamiento) es **más disperso**, aunque su desviación típica sea menor: mirando S se habría concluido lo contrario.",
    {
     "ej": {
      "t": "¿Qué es más variable, el peso o la estatura?",
      "pasos": [
       "Peso: X̄ = 70 kg y S = 7 kg → CV = 7/70·100 = 10 %.",
       "Estatura: X̄ = 170 cm y S = 6,8 cm → CV = 6,8/170·100 = 4 %.",
       "En consecuencia, el peso es relativamente más variable, aunque las dos desviaciones típicas parezcan parecidas."
      ]
     }
    },
    {
     "sub": [
      "3.2.4",
      "Amplitud intercuartil"
     ],
     "h": "La amplitud intercuartil es la dispersión del 50 % central y va con la mediana"
    },
    "💡 **La idea:** la amplitud intercuartil (A_IQ = Q₃ − Q₁) mide la dispersión del 50 % central, de modo que ignora los extremos. Por eso acompaña a la mediana cuando la distribución es asimétrica. Por ejemplo, en la tabla de ansiedad Q₁ = 19,5 y Q₃ = 28,5, así que A_IQ = 9.",
    "Cuando la distribución es **asimétrica** no se aconsejan la media ni la varianza. El **índice resistente** de dispersión que acompaña a la **mediana** es la **amplitud o rango intercuartil**: **A_IQ = Q₃ − Q₁ = P75 − P25**. No informa de todas las puntuaciones, sino del **50 % comprendido entre el P25 y el P75**. Ej.: 13,63 − 4,35 = **9,28**.",
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "Distribución simétrica",
       "l": [
        "Media",
        "Varianza / desviación típica"
       ]
      },
      {
       "c": "#d9731a",
       "t": "Distribución asimétrica",
       "l": [
        "Mediana",
        "**A_IQ = Q₃ − Q₁** (50 % central)"
       ]
      }
     ]
    }
   ],
   "k": [
    "AT = Xmáx − Xmín",
    "DM = Σ|Xᵢ − X̄|/n",
    "S² = ΣX²/n − X̄²",
    "Desviación típica",
    "S²ᵧ = b²S²ₓ",
    "Cuasivarianza (n − 1)",
    "CV = S/X̄·100",
    "Variabilidad relativa",
    "Medias distintas",
    "A_IQ = Q₃ − Q₁",
    "Índice resistente"
   ],
   "ojo": "Si te dan la varianza (64) y preguntan la desviación típica, es la raíz (**8**). Y no confundas: varianza = unidades **al cuadrado**; desviación típica = **mismas unidades**. · Típico de examen: χ con media 80 y DT 20 (CV = 25 %) frente a Y con media 60 y DT 10 (CV = 16,7 %) → **más dispersión en χ**. Si solo te dan las **medias** de dos grupos, **no se puede saber** cuál es más heterogéneo."
  },
  {
   "n": "3.3.1",
   "t": "Asimetría de una distribución",
   "g": [
    [
     "3.3",
     "Medidas de forma"
    ]
   ],
   "h": "La asimetría se mide con el índice de Pearson o con el de Fisher",
   "m": "0.6",
   "p": [
    "💡 **La idea:** el índice de asimetría de Pearson compara la media con la moda: As = (X̄ − Mo)/S. Si la media queda a la derecha de la moda (As > 0), la cola va hacia la derecha: asimetría positiva. En cambio, si As < 0, es negativa; y si As = 0, simétrica.",
    "La asimetría indica el grado en que las puntuaciones se reparten por debajo y por encima de la tendencia central. **Índice de Pearson**: se basa en la relación entre la **media y la moda**: **A_P = (X̄ − Mo)/Sₓ**. Es **adimensional** (sin unidades) y se aplica a **distribuciones unimodales**. Simétrica: X̄ = Mo → **A_P = 0**. **Positiva**: X̄ > Mo → **A_P > 0**. **Negativa**: Mo > X̄ → **A_P < 0**. Ej.: X̄ = 9,625, Mo = 3, S = 6,54 → A_P = **1,01** (positiva).",
    "Otra opción es el **índice de Fisher**: se basa en las distancias a la media **elevadas al cubo**: **A_F = Σnᵢ(Xᵢ − X̄)³ / (n·S³ₓ)**. Tiene en cuenta **todas** las puntuaciones, por lo que **puede considerarse el mejor índice de asimetría**. A_F = 0 simétrica; **< 0 negativa**; **> 0 positiva**. Ej.: notas de Lengua (X̄ = 5,9; S = 1,92): −85,68/(40·7,078) = **−0,303** → asimétrica negativa.",
    {
     "ej": {
      "t": "Pearson con la tabla de ansiedad",
      "pasos": [
       "X̄ = 23,875; Mo = 22. Calculamos S con los puntos medios: Σnᵢ·PM² = 3·144 + 7·289 + 12·484 + 10·729 + 6·1024 + 2·1369 = 24 435; S² = 24 435/40 − 23,875² = 610,875 − 570,016 = 40,86; S = 6,39.",
       "As = (23,875 − 22)/6,39 = 0,29 > 0.",
       "Por tanto, la distribución tiene una ligera asimetría positiva."
      ]
     }
    }
   ],
   "k": [
    "A_P = (X̄ − Mo)/S",
    "Adimensional",
    "Unimodales",
    "Fisher: cubo",
    "Mejor índice"
   ],
   "ojo": "El índice de Pearson **no se puede calcular si la distribución es bimodal**. Si una pregunta dice «concentración en la parte baja», el signo es **positivo** (X̄ > Mo)."
  },
  {
   "n": "3.3.2",
   "t": "Apuntamiento o curtosis de una distribución",
   "h": "La curtosis compara el apuntamiento con el de la curva normal",
   "m": "0.7",
   "p": [
    "💡 **La idea:** la curtosis compara lo apuntada que está la distribución con la curva normal. Así, si está más apuntada es **leptocúrtica** (índice > 0); si es igual, **mesocúrtica** (= 0); y si está más aplastada, **platicúrtica** (< 0).",
    "Tomando como referencia la **curva normal** (tema 8), el **índice de curtosis** usa las distancias a la media **a la cuarta potencia**: **C_r = Σnᵢ(Xᵢ − X̄)⁴ / (n·S⁴ₓ) − 3**. **C_r = 0 → mesocúrtica** (apuntamiento similar a la normal); **C_r > 0 → leptocúrtica** (más apuntada); **C_r < 0 → platicúrtica** (más aplastada). Ej.: 1508,866/(40·13,59) − 3 = 2,776 − 3 = **−0,224** → platicúrtica.",
    {
     "graf": {
      "tipo": "curva",
      "f": "t",
      "gl": 2,
      "desde": -4,
      "hasta": 4,
      "cap": "Comparada con la normal, una curva más «baja y ancha» de centro es platicúrtica; una más alta y estrecha, leptocúrtica (aquí, a modo de ejemplo, una curva t de colas anchas)"
     }
    }
   ],
   "k": [
    "C_r … − 3",
    "Mesocúrtica = 0",
    "Leptocúrtica > 0",
    "Platicúrtica < 0"
   ]
  },
  {
   "n": "3.4",
   "t": "Diagrama de caja",
   "h": "El diagrama de caja muestra la asimetría y los valores atípicos",
   "m": "0.8",
   "p": [
    "💡 **La idea:** el diagrama de caja resume cinco números: mínimo, Q₁, mediana, Q₃ y máximo. Así, la caja contiene el 50 % central; la raya de dentro es la mediana; y los bigotes llegan hasta los datos más extremos que no son atípicos. Por tanto, si la mediana no está en el centro de la caja o un bigote es más largo, hay asimetría.",
    "El **diagrama de caja** o **de caja y bigotes** (box-plot, box and whiskers) fue propuesto por **Tukey (1977)**. Sirve para estudiar la **asimetría** de una variable cuantitativa y detectar **valores atípicos** (outliers), con datos sin agrupar.",
    "Concretamente, la **caja** va de Q₁ a Q₃: su altura es la **amplitud intercuartil**. Dentro, una línea marca la **mediana** (Q₂). Los **bigotes** llegan a los valores **mínimo y máximo** que no son atípicos. **Límites**: **Lᵢ = Q₁ − 1,5·A_IQ** y **Lₛ = Q₃ + 1,5·A_IQ**; lo que queda fuera es atípico y se dibuja como un **círculo pequeño**. Puede ir en vertical u horizontal.",
    "Por ejemplo, en el manual: grupo 1 (Q₁ = 5,5; Md = 12; Q₃ = 15,5; A_IQ = 10; Lₛ = 30,5; Lᵢ = −9,5; máx 30, mín 3) → sin atípicos. Grupo 2 (Q₁ = 4,75; Md = 7,5; Q₃ = 10,17; A_IQ = 5,42; Lₛ = 18,3) → **22 es atípico** y el bigote acaba en **17**. En los dos el bigote superior es más largo → asimetría.",
    "En definitiva, para **leer la asimetría**: bigotes de la misma longitud y mismo número de atípicos a ambos lados → **aproximadamente simétrica**; bigotes iguales pero **más atípicos en una cola** → asimetría (**Pardo, Ruiz y San Martín, 2009**); **bigotes de distinta longitud** → asimétrica (bigote superior más largo = asimetría positiva).",
    {
     "graf": {
      "tipo": "caja",
      "min": 10,
      "q1": 19.5,
      "md": 23.67,
      "q3": 28.5,
      "max": 39,
      "eje": [
       5,
       45
      ],
      "xt": [
       5,
       10,
       15,
       20,
       25,
       30,
       35,
       40,
       45
      ],
      "cap": "Diagrama de caja de la ansiedad: Q₁ = 19,5; Md = 23,67; Q₃ = 28,5. El bigote derecho es más largo, lo que indica asimetría positiva"
     }
    },
    {
     "ej": {
      "t": "¿Hay valores atípicos?",
      "pasos": [
       "A_IQ = 28,5 − 19,5 = 9.",
       "Límite inferior: Q₁ − 1,5·A_IQ = 19,5 − 13,5 = 6. Límite superior: Q₃ + 1,5·A_IQ = 28,5 + 13,5 = 42.",
       "Como el mínimo (10) y el máximo (39) quedan dentro de 6-42, no hay atípicos."
      ]
     }
    }
   ],
   "k": [
    "Tukey 1977",
    "Caja = A_IQ",
    "Q₁ − 1,5·A_IQ",
    "Q₃ + 1,5·A_IQ",
    "Atípicos"
   ],
   "ojo": "En los exámenes suelen dar un diagrama de caja y pedir la **A_IQ** (lado de la caja: Q₃ − Q₁), la **mediana**, si hay **atípicos** o la **forma** de la distribución."
  },
  {
   "n": "3.5",
   "t": "Puntuaciones típicas",
   "h": "Las puntuaciones típicas permiten comparar sujetos y variables distintas",
   "m": "0.9",
   "p": [
    "💡 **La idea:** un 7 no dice nada por sí solo: depende de cómo le haya ido al grupo. Por eso se calcula la puntuación **típica** z = (X − X̄)/S, que dice a cuántas desviaciones típicas de la media está alguien. Así, z = 0 es justo la media; z = 1, una desviación típica por encima; y z = −2, dos por debajo.",
    "Las **puntuaciones directas** (Xᵢ) dan poca información: no sabemos si un valor es alto o bajo sin el promedio del grupo. La **puntuación diferencial** es **xᵢ = Xᵢ − X̄** (minúscula): indica si la puntuación coincide con la media, es inferior o superior. Propiedades: **a) su media es 0**; **b) su varianza es igual a la de las directas**.",
    "Ahora bien, dos diferenciales iguales pueden significar cosas distintas según la varianza, así que se usan las **puntuaciones típicas o tipificadas**: **zᵢ = xᵢ/Sₓ = (Xᵢ − X̄)/Sₓ**. **Tipificación** es el proceso de obtenerlas. Una típica indica **el número de desviaciones típicas que se aparta de la media**. Propiedades: **a) media 0**; **b) varianza 1**. Reflejan las relaciones con **independencia de la unidad de medida**: permiten comparar a un sujeto en dos variables y a sujetos distintos en pruebas distintas.",
    "Por último, **transformar típicas**: si V = a + b·z, la media es **a** y la varianza **b²** (V = 14 + 4z → media 14 y varianza **16**; I = 25 + 10·H → media 25 y varianza **100**).",
    {
     "ej": {
      "t": "¿Quién lo hizo mejor?",
      "d": "Ana saca 7 en Estadística (X̄ = 5, S = 1) y Luis saca 8 en Lengua (X̄ = 7, S = 2).",
      "pasos": [
       "Ana: z = (7 − 5)/1 = 2.",
       "Luis: z = (8 − 7)/2 = 0,5.",
       "Por tanto, aunque Luis tenga más nota, Ana está mucho mejor situada en su grupo."
      ],
      "sol": "Además, las típicas siempre tienen media 0 y desviación típica 1."
     }
    }
   ],
   "k": [
    "Diferencial x = X − X̄",
    "Típica z",
    "Media 0, varianza 1",
    "Tipificación"
   ],
   "ojo": "Afirmación FALSA típica: «la varianza de las puntuaciones diferenciales es siempre 1». La de las **diferenciales** es igual a la de las directas; la de las **típicas** es 1."
  }
 ],
 "examen": [
  "Del Tema 3 caen **2 o 3 preguntas** por examen (30 en el banco oficial).",
  "Lo más repetido: **amplitud intercuartil** (con tabla o leída de un **diagrama de caja**), **varianza o desviación típica** de una tabla, **coeficiente de variación** para decidir qué grupo o variable es más disperso, **forma** de la distribución y **puntuación típica**.",
  "Teoría que cae: características del índice de **Pearson** (adimensional, unimodales), **curtosis 0 = mesocúrtica**, propiedades de las **diferenciales** (media 0) y **típicas** (media 0, varianza 1), y **transformaciones lineales** de típicas (I = 25 + 10H → media 25, varianza 100).",
  "Si solo te dan medias, **no se puede saber** qué grupo es más heterogéneo."
 ]
};

window.RESUMENES["datos-4"] = {
 "clave": [
  "**Tabla de contingencia**: frecuencias **conjuntas** (nᵢⱼ, dos características a la vez), **marginales** (totales de una sola variable) y distribuciones **condicionadas** (una fila o una columna). Porcentajes del **total**, **por fila** y **por columna**.",
  "**χ² = ΣΣ(nₑ − nₜ)²/nₜ**, con **nₜ = total fila × total columna / n**. De 0 a +∞; **0 = independencia**; no mide la intensidad y depende de n.",
  "**C = √[χ²/(χ² + n)]**, entre 0 y < 1; **C_máx = √[(k − 1)/k]** si filas = columnas (2 × 2 → **0,707**).",
  "**V = √[χ²/(n(m − 1))]**, de 0 a 1 (0,6 ≈ máximo habitual). **φ = (n₁₁n₂₂ − n₁₂n₂₁)/√(n₁₊n₂₊n₊₁n₊₂)**, de −1 a 1, solo **dicotómicas**; = V en valor absoluto.",
  "**Spearman**: r_s = 1 − 6Σd²/[n(n² − 1)], para **ordinales** o cuantitativas **no normales**; de −1 a +1."
 ],
 "secciones": [
  {
   "n": "4.1",
   "t": "Introducción",
   "h": "El tipo de las dos variables decide cómo se estudia su relación",
   "m": "0.0",
   "p": [
    "💡 **La idea:** para estudiar si dos variables van juntas, primero hay que mirar de qué tipo son. Así, si las dos son cualitativas usamos χ² y sus coeficientes (C, V, φ); si son ordinales, Spearman; y si son cuantitativas, la covarianza y Pearson (tema 5).",
    "**Dos cualitativas** (¿sexo y trastorno?): el estadístico **χ²** para ver si son independientes y coeficientes para la fuerza de la asociación. **Dos ordinales**: si tienen pocos valores, como las cualitativas; si tienen muchos, **Spearman**. **Dos cuantitativas** (motivación y rendimiento): **Pearson** y **regresión** para predecir (tema 5). **Una dicotómica y una cuantitativa** (una pregunta del examen y la nota total): **biserial puntual** (tema 5). Comparar dos terapias en ansiedad exige comparar medias o variabilidad entre grupos.",
    {
     "tabla": {
      "cab": [
       "Las dos variables",
       "Qué se usa"
      ],
      "filas": [
       [
        "**Cualitativas**",
        "**χ²**, C, V, φ"
       ],
       [
        "**Ordinales** (muchos valores)",
        "**Spearman**"
       ],
       [
        "**Cuantitativas**",
        "**Covarianza**, **Pearson** y regresión (tema 5)"
       ],
       [
        "**Dicotómica × cuantitativa**",
        "**Biserial puntual**"
       ]
      ]
     }
    }
   ],
   "k": [
    "χ²",
    "Spearman",
    "Pearson",
    "Biserial puntual"
   ]
  },
  {
   "n": "4.2",
   "t": "Asociación entre dos variables cualitativas",
   "h": "Hay asociación cuando la distribución de una variable cambia según los valores de la otra",
   "m": "0.2",
   "p": [
    "💡 **La idea:** dos variables están **asociadas** si conocer una nos ayuda a predecir la otra. Por ejemplo, si el porcentaje de fumadores es muy distinto entre hombres y mujeres, sexo y tabaco están asociados; en cambio, si es el mismo, son independientes.",
    "Una variable es cualitativa cuando solo tiene categorías **no ordenadas** (dicotómicas o politómicas); también se tratan así las variables de mayor nivel que se han **categorizado**. Hay **asociación** si existe «algún tipo de tendencia o patrón de emparejamiento entre los distintos valores»: formalmente, **la distribución de los valores de una variable difiere en función de los valores de la otra** (nacionalidad de los turistas y tipo de alojamiento). Se estudia con tres estrategias: **tabla de contingencia**, **análisis gráfico** e **índices globales de asociación**.",
    {
     "sub": [
      "4.2.1",
      "Tabla de contingencia"
     ],
     "h": "La tabla de contingencia cruza las dos variables y da frecuencias conjuntas, marginales y condicionadas"
    },
    "💡 **La idea:** la tabla de contingencia cruza las dos variables. Dentro están las frecuencias **conjuntas** (cuántos tienen a la vez tal valor de X y tal valor de Y); en los márgenes, las **marginales** (los totales de fila y de columna); y, si dividimos por el total de una fila o columna, obtenemos las **condicionadas**.",
    "La **tabla de contingencia** (o de doble entrada) «es una forma de ordenar los datos para estudiar la relación entre variables con pocas categorías»: una distribución de frecuencias clasificada por los valores de las dos variables (una en filas y otra en columnas). Ej.: sexo × grupo con 40 estudiantes: hombres 14 control y 9 experimental (23); mujeres 6 y 11 (17); 20 y 20 por grupo.",
    "En concreto, las **frecuencias conjuntas (nᵢⱼ)**: «número de individuos que toman el valor xᵢ en la variable X, e yⱼ en la variable Y»; su suma es n. **Frecuencias marginales**: «los totales de cada valor de una única variable» (n_i+ de filas y n_+j de columnas; 23 hombres). **Distribución marginal**: la de una variable prescindiendo de la otra. **Distribución condicionada**: las observaciones de cada valor de una variable **al imponer que la otra tome un valor determinado** (una fila o una columna).",
    "A partir de ellas se calculan tres porcentajes: **del total** (nᵢⱼ/n·100); **condicionado a X o por fila** (sobre el total de la fila: distribución condicional de filas; los hombres: 60,87 % control y 39,13 % experimental); **condicionado a Y o por columna** (sobre el total de la columna: el grupo control es 70 % hombres y 30 % mujeres). Los porcentajes **eliminan la influencia del tamaño** de la muestra y de los marginales.",
    "Por último, cuando hay una **relación asimétrica**: una variable es **factor explicativo** de la otra (el sexo puede explicar el bachillerato elegido, no al revés) → los porcentajes se calculan **en el sentido de la variable explicativa** (si está en filas, por fila). **Relación simétrica** (sexo y grupo asignado al azar) → cualquier porcentaje.",
    {
     "ej": {
      "t": "Ejemplo: ¿mejora igual con dos terapias?",
      "d": "100 pacientes: 50 reciben la terapia A y 50 la B.",
      "tabla": {
       "cab": [
        "",
        "Mejora",
        "No mejora",
        "Total"
       ],
       "filas": [
        [
         "Terapia A",
         30,
         20,
         50
        ],
        [
         "Terapia B",
         15,
         35,
         50
        ]
       ],
       "pie": [
        "Total",
        45,
        55,
        100
       ]
      },
      "pasos": [
       "Conjunta: 30 pacientes reciben A **y** mejoran.",
       "Marginal: en total mejoran 45 de 100 (45 %).",
       "Condicionada: de los que reciben A, mejora el 30/50 = 60 %; en cambio, de los que reciben B, solo el 15/50 = 30 %.",
       "Como los porcentajes condicionados son distintos, hay indicios de asociación."
      ]
     }
    },
    {
     "sub": [
      "4.2.2",
      "Representación gráfica: diagrama de barras conjunto"
     ],
     "h": "Los diagramas de barras conjuntos pueden ser adosados o apilados"
    },
    "💡 **La idea:** el diagrama de barras conjunto dibuja la tabla. Si las barras de un grupo y otro son muy distintas, hay asociación. Por eso, para comparar grupos de distinto tamaño conviene dibujar porcentajes condicionados.",
    "El **diagrama de barras conjunto** es apropiado cuando **al menos una** de las variables es cualitativa: una variable en el eje horizontal y la otra con colores o tramas. **Barras adosadas**: para cada valor de X, una barra junto a otra por cada valor de Y; permite comparar rápido; suele ir en porcentajes del total o condicionales (en el eje se suele poner la variable con más valores). **Barras apiladas**: **una barra por cada valor**, dividida en colores; es **la más adecuada para porcentajes condicionados** (cada barra suma 100 %).",
    {
     "graf": {
      "tipo": "barras",
      "x": [
       "A · mejora",
       "A · no",
       "B · mejora",
       "B · no"
      ],
      "y": [
       60,
       40,
       30,
       70
      ],
      "tx": "Terapia y resultado",
      "ty": "% dentro de cada terapia",
      "cap": "Barras adosadas con porcentajes condicionados: con A mejora el 60 % y con B solo el 30 %"
     }
    }
   ],
   "k": [
    "Asociación",
    "Patrón de emparejamiento",
    "Conjunta nᵢⱼ",
    "Marginal",
    "Condicionada",
    "% por fila",
    "% por columna",
    "Relación asimétrica",
    "Barras adosadas",
    "Barras apiladas"
   ],
   "ojo": "Preguntas repetidas: «el total de personas tratadas» o «el número de alumnos que ha hecho la PEC» es una frecuencia **marginal**; «personas sin contacto intergrupal y con prejuicio medio» es **conjunta**. Para estudiar la relación hay que mirar las distribuciones **condicionadas**."
  },
  {
   "n": "4.2.3",
   "t": "Medidas globales de asociación entre variables cualitativas",
   "h": "Un solo número resume si hay asociación y cuánta: χ², C, V y φ",
   "m": "0.4",
   "p": [
    {
     "sub": [
      "4.2.3.1",
      "Independencia y χ²"
     ],
     "h": "El χ² compara las frecuencias observadas con las que habría si las variables fueran independientes"
    },
    "💡 **La idea:** χ² compara lo que hemos observado con lo que esperaríamos si **no** hubiera relación. La frecuencia esperada de cada casilla es (total de su fila × total de su columna)/n. Después, cuanto más se alejen las observadas de las esperadas, mayor es χ².",
    "Hay **independencia** cuando no existe patrón de relación. El **χ²** compara las **frecuencias empíricas u observadas (nₑ)** con las **teóricas o esperadas (nₜ)**, las que habría si las variables fueran independientes: **χ² = ΣΣ(nₑ − nₜ)²/nₜ**. La frecuencia teórica de cada casilla es **nₜ = (total fila × total columna)/n** (23·20/40 = **11,5**; 17·20/40 = 8,5). Sexo × grupo: χ² = 0,543 + 0,543 + 0,735 + 0,735 = **2,556**. Sexo × bachillerato: **2,985**.",
    "En cuanto a sus características, adopta valores **entre 0 y +∞** (nunca negativo); **solo vale 0 si nₑ = nₜ en todas las casillas**; necesita **n relativamente grande**: frecuencia esperada **≥ 5 en aproximadamente el 80 %** de las casillas y **≥ 1** en todas; **sirve para valorar la independencia, pero no para medir la intensidad**, porque el tamaño de la muestra y el número de categorías influyen en su valor.",
    "Ahora bien, tiene **limitaciones**: no tiene máximo (no sabemos si 2,556 es poco o mucho sin inferencia); si se **multiplican todas las frecuencias por una constante, χ² aumenta** aunque las proporciones sean idénticas, así que solo se compara en tablas del **mismo tamaño I × J y con el mismo n**. Por eso se crearon C, V y φ, que son **índices globales** (resumen la tabla en un número, pero no muestran el detalle entre categorías).",
    {
     "ej": {
      "t": "χ² con la tabla de las terapias",
      "tabla": {
       "cab": [
        "Casilla",
        "Observada (o)",
        "Esperada (e)",
        "(o − e)²/e"
       ],
       "filas": [
        [
         "A · mejora",
         30,
         "50·45/100 = 22,5",
         2.5
        ],
        [
         "A · no mejora",
         20,
         "50·55/100 = 27,5",
         2.0455
        ],
        [
         "B · mejora",
         15,
         22.5,
         2.5
        ],
        [
         "B · no mejora",
         35,
         27.5,
         2.0455
        ]
       ],
       "pie": [
        "",
        100,
        100,
        "χ² = 9,09"
       ]
      },
      "pasos": [
       "Primero calculamos las esperadas: por ejemplo, 50·45/100 = 22,5.",
       "Después, en cada casilla, (o − e)²/e: (30 − 22,5)²/22,5 = 56,25/22,5 = 2,5.",
       "Por último, sumamos las cuatro: χ² = 2,5 + 2,05 + 2,5 + 2,05 = 9,09."
      ],
      "sol": "χ² = 9,09 > 0, luego hay asociación. Sin embargo, χ² no tiene máximo, así que no dice si es mucha o poca: para eso están C, V y φ."
     }
    },
    {
     "sub": [
      "4.2.3.2",
      "Coeficiente C de contingencia"
     ],
     "h": "El coeficiente C de contingencia nunca llega a 1 y su máximo depende del tamaño de la tabla"
    },
    "💡 **La idea:** C «encoge» χ² para que quede entre 0 y 1: C = √[χ²/(χ² + n)]. Sin embargo, nunca llega a 1. Con las terapias: C = √(9,09/109,09) = 0,29.",
    "**C = √[χ²/(χ² + n)]**, derivado de χ² y aplicable a tablas de **cualquier dimensión**. Toma valores **≥ 0 y < 1**: 0 cuando χ² = 0 y **nunca llega a 1** (haría falta n = 0). Cuanto mayor, más relación.",
    "Por eso es especialmente útil cuando **filas = columnas = k**, porque entonces se conoce su máximo: **C_máx = √[(k − 1)/k]**: **2 × 2 → 0,707**; **3 × 3 → 0,816**. Ej.: sexo × bachillerato (2 × 3): C = √(2,985/42,985) = **0,263**, pero sin máximo conocido; sin Artes (2 × 2, n = 34, χ² = 2,846): **C = 0,277** frente a **0,707** → relación entre baja y moderada.",
    {
     "sub": [
      "4.2.3.3",
      "Coeficiente V de Cramer"
     ],
     "h": "La V de Cramer va de 0 a 1 y un 0,3 ya es un valor intermedio"
    },
    "💡 **La idea:** V de Cramer también va de 0 a 1, pero sí puede llegar a 1, así que es más fácil de interpretar: V = √[χ²/(n·(m − 1))], con m = el menor entre filas y columnas. Con las terapias (tabla 2×2, m = 2): V = √(9,09/100) = 0,30, una asociación moderada.",
    "**V = √[χ²/(n·(m − 1))]**, donde **m es el menor entre el número de filas y de columnas**. Vale **0** con independencia perfecta y **1** con asociación perfecta. En la práctica es raro encontrar valores cercanos a 1 y pocas veces se alcanza **0,6**, que se toma como **máximo habitual**: un **0,3** se interpreta como **valor intermedio**, no bajo. Ej.: sexo × grupo, V = √(2,556/40) = **0,253**: bajo pero cerca de intermedio.",
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "C de contingencia",
       "l": [
        "Entre 0 y **< 1**: **nunca llega a 1**",
        "Máximo conocido solo si filas = columnas: 2×2 → **0,707**; 3×3 → **0,816**"
       ]
      },
      {
       "c": "#0f8f6e",
       "t": "V de Cramer",
       "l": [
        "De **0 a 1**",
        "**0,3** ya es valor **intermedio** (0,6 = máximo habitual)"
       ]
      }
     ]
    },
    {
     "sub": [
      "4.2.3.4",
      "Coeficiente φ"
     ],
     "h": "El coeficiente φ es para dos variables dicotómicas y tiene signo"
    },
    "💡 **La idea:** φ es para tablas 2×2 y, a diferencia de χ², C y V, tiene signo, porque en realidad es la correlación de Pearson entre dos variables codificadas 0-1. Con las terapias, φ = √(χ²/n) = √(9,09/100) = 0,30 en valor absoluto.",
    "**φ (phi)** se aplica a **variables dicotómicas** (tabla **2 × 2**): **φ = (n₁₁·n₂₂ − n₁₂·n₂₁)/√(n₁₊·n₂₊·n₊₁·n₊₂)**. Puede valer **entre −1 y 1**: **positivo** si n₁₁·n₂₂ > n₁₂·n₂₁ (los sujetos tienden a estar en 1 en las dos variables o en 0 en las dos) y **negativo** en caso contrario (1 en una y 0 en la otra).",
    "De hecho, equivale al **coeficiente de Pearson aplicado a dos dicotómicas** y da el **mismo valor absoluto que la V de Cramer**. Ej.: (14·11 − 9·6)/√(23·17·20·20) = 100/395,47 = **0,253**. Existe una variante para politómicas, pero **no tiene valor máximo** y se desaconseja.",
    "En resumen, las diferencias entre φ y χ²: el **rango de valores** (φ de −1 a 1; χ² de 0 a ∞) y el **número de niveles** de las variables (φ solo para dicotómicas).",
    {
     "f": "φ = (a·d − b·c) / √[(a+b)(c+d)(a+c)(b+d)]",
     "fd": "Con la tabla 2×2 de casillas a = 30, b = 20, c = 15, d = 35: φ = (30·35 − 20·15)/√(50·50·45·55) = 750/2487,5 = 0,30."
    }
   ],
   "k": [
    "nₑ empírica",
    "nₜ = fila × columna / n",
    "χ² ≥ 0",
    "≥ 5 en el 80 %",
    "Independencia, no intensidad",
    "C = √[χ²/(χ² + n)]",
    "C < 1",
    "C_máx = √[(k − 1)/k]",
    "0,707",
    "V = √[χ²/(n(m − 1))]",
    "m = mín(filas, columnas)",
    "0,6 máximo habitual",
    "φ dicotómicas",
    "Entre −1 y 1",
    "= Pearson con 0/1",
    "= |V|"
   ],
   "ojo": "En el examen se pide el **valor aproximado de χ²** o de una **frecuencia teórica** («mejorar y recibir el fármaco B bajo independencia»). Calcula cada nₜ con los marginales y no olvides ninguna casilla. · Ejemplo de examen: 100 alumnos, 70 aprueban las dos, 10 suspenden las dos, 10 aprueban X y suspenden Y (y, por tanto, 10 al revés): φ = (70·10 − 10·10)/√(80·20·80·20) = 600/1600 = **0,375 ≈ 0,38**. Para estado civil × sexo **no** se usaría φ (estado civil es politómica)."
  },
  {
   "n": "4.3",
   "t": "Relación entre variables ordinales",
   "m": "0.8",
   "p": [
    "En las ordinales se puede ordenar pero no medir distancias. Con **pocos valores** se usan tablas de contingencia (para la fuerza, índices ordinales como la **d de Sommers** o **Gamma**, que no entran). Con **muchos valores**, el **coeficiente de Spearman** o la **tau-b de Kendall** (el manual solo ve Spearman).",
    {
     "sub": [
      "4.3.1",
      "Coeficiente de correlación por rangos de Spearman"
     ],
     "h": "Spearman correlaciona rangos y sirve para ordinales y para cuantitativas no normales"
    },
    "💡 **La idea:** con variables ordinales no se pueden medir distancias, pero sí ordenar. Por eso Spearman sustituye cada dato por su **rango** (su puesto) y mide si los puestos coinciden: rₛ = 1 − 6Σd²/[n(n² − 1)].",
    "Además, **Spearman** se basa en los **rangos** y no en los valores; es apropiado para **variables ordinales o cuantitativas que no tengan distribución normal**. Se ordena cada variable por separado y se asigna un rango; con **empates**, el **rango promedio**. **r_s = 1 − 6Σdᵢ²/[n(n² − 1)]**, con **dᵢ = rango(Xᵢ) − rango(Yᵢ)**. Ej.: dificultades lectoras y nota de Lengua (Σd² = 298, n = 10): 1 − 1788/990 = **−0,806**.",
    "En cuanto a su interpretación, va de **−1 a +1**: **r_s > 0** relación directa; **r_s < 0** inversa; **≈ 0** apenas relación. El **signo** da la dirección y el **valor absoluto** la fuerza. Sin empates coincide con el **Pearson aplicado a los rangos**; con empates se recomienda Pearson sobre los rangos.",
    {
     "ej": {
      "t": "Spearman con 5 estudiantes",
      "d": "Dos profesores ordenan a 5 estudiantes según su exposición oral.",
      "tabla": {
       "cab": [
        "Estudiante",
        "Rango prof. 1",
        "Rango prof. 2",
        "d",
        "d²"
       ],
       "filas": [
        [
         "Ana",
         1,
         2,
         -1,
         1
        ],
        [
         "Bea",
         2,
         1,
         1,
         1
        ],
        [
         "Carlos",
         3,
         4,
         -1,
         1
        ],
        [
         "Dani",
         4,
         3,
         1,
         1
        ],
        [
         "Eva",
         5,
         5,
         0,
         0
        ]
       ],
       "pie": [
        "",
        "",
        "",
        0,
        4
       ]
      },
      "pasos": [
       "Restamos los rangos (d) y los elevamos al cuadrado: Σd² = 4.",
       "rₛ = 1 − 6·4/[5·(25 − 1)] = 1 − 24/120 = 0,80.",
       "Por tanto, los dos profesores coinciden bastante (relación directa alta)."
      ]
     }
    }
   ],
   "k": [
    "Rangos",
    "Rango promedio",
    "r_s = 1 − 6Σd²/[n(n² − 1)]",
    "No normales",
    "Kendall"
   ],
   "ojo": "Propiedad de Spearman que cae: su **rango va de −1 a +1** (no es para nominales ni exige normalidad). Para ordenar a cinco tenistas en dos rankings → **Spearman = 0,5**."
  }
 ],
 "examen": [
  "Del Tema 4 cae **al menos 1 pregunta** por examen, casi siempre con la **Tabla 2** (30 en el banco oficial).",
  "Lo más repetido: **valor aproximado de χ²**, **C de contingencia** (y su **máximo**: 0,707 en 2 × 2), **V de Cramer** y **φ**. Calcula bien las frecuencias teóricas (fila × columna / n).",
  "Teoría que cae: clasificar una frecuencia como **marginal, conjunta o condicional**; qué hay que mirar para ver la relación (**distribuciones condicionadas**); para qué sirve **φ** (dicotómicas); diferencias entre φ y χ²; propiedades de **Spearman** (−1 a +1) y cuándo usarlo (ordinales o cuantitativas no normales).",
  "Recuerda: **covarianzas** de variables con unidades distintas **no se comparan**."
 ]
};

window.RESUMENES["datos-5"] = {
 "clave": [
  "**Diagrama de dispersión**: relación lineal **directa**, **inversa**, **nula** o **no lineal** (Yerkes-Dodson, U invertida).",
  "**Covarianza** Sₓᵧ = ΣXY/n − X̄Ȳ: signo de la relación, pero **sin máximo** y dependiente de las unidades. **Pearson** rₓᵧ = Sₓᵧ/(SₓSᵧ), de **−1 a +1**, simétrico, invariante (en valor absoluto) a transformaciones lineales; **solo relaciones lineales**; correlación ≠ causalidad.",
  "Casos de Pearson: **Spearman** (rangos), **φ** (dos dicotómicas) y **biserial puntual** r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(pq) (dicotómica × cuantitativa).",
  "**Regresión** (Galton): **Y' = a + bX**, **b = r·Sᵧ/Sₓ**, **a = Ȳ − bX̄**; mínimos cuadrados. Es **asimétrica**.",
  "**r²** = proporción de varianza de Y explicada; **varianza error** S²ᵧ.ₓ = ΣE²/n; **S²ᵧ = S²ᵧ' + S²ᵧ.ₓ**; **1 − r² = S²ᵧ.ₓ/S²ᵧ**."
 ],
 "secciones": [
  {
   "n": "5.1",
   "t": "Introducción",
   "h": "Del dibujo al número, y del número a la predicción",
   "p": [
    "El orden del tema es este: primero se **dibuja** la relación entre dos cuantitativas (diagrama de dispersión); después se **cuantifica** con la **covarianza** y, como su tamaño no se puede interpretar, con el **coeficiente de Pearson**; y por último se **predice** una variable a partir de la otra con la **regresión**, siguiendo tres etapas: identificar el modelo, valorarlo y aplicarlo."
   ]
  },
  {
   "n": "5.2.1",
   "t": "Representación gráfica de la relación: diagrama de dispersión",
   "g": [
    [
     "5.2",
     "Relación entre dos variables cuantitativas"
    ]
   ],
   "h": "El diagrama de dispersión muestra si la relación es directa, inversa, nula o no lineal",
   "m": "0.0",
   "p": [
    "💡 **La idea:** con dos variables cuantitativas, lo primero es dibujar un punto por persona (X en horizontal, Y en vertical). Así, si la nube sube, la relación es **directa**; si baja, **inversa**; si no tiene forma, **nula**; y si se curva, **no lineal**.",
    "Las cuantitativas tienen unidad de medición común y constante. El **diagrama de dispersión** o **nube de puntos** sitúa una variable en abscisas y otra en ordenadas y marca un punto por cada par de datos (horas de estudio y nota de la PAU: hay relación, con excepciones como el estudiante que estudió 10 horas y sacó un 1).",
    "Así, en una **relación lineal directa**: los valores altos en Y tienden a emparejarse con valores altos en X, los intermedios con intermedios y los bajos con bajos. **Inversa**: valores altos en Y con bajos en X y viceversa (calorías ingeridas y gravedad de la anorexia). **Nula**: no hay emparejamiento sistemático (edad y motivación de estudiantes de la UNED).",
    "En cambio, en una relación **no lineal**: según la **ley de Yerkes-Dodson**, activación y rendimiento forman una **U invertida** (para cada tarea hay un nivel óptimo de activación). Hay relación, pero **curvilínea**: la covarianza y Pearson **no sirven** porque solo detectan relaciones lineales (aquí r = −0,079).",
    {
     "graf": {
      "tipo": "disp",
      "p": [
       [
        2,
        3
       ],
       [
        4,
        5
       ],
       [
        6,
        6
       ],
       [
        8,
        8
       ],
       [
        10,
        8
       ]
      ],
      "tx": "Horas de estudio (X)",
      "ty": "Nota (Y)",
      "cap": "Relación lineal directa: a más horas, mejor nota"
     }
    }
   ],
   "k": [
    "Nube de puntos",
    "Directa",
    "Inversa",
    "Nula",
    "Yerkes-Dodson",
    "Curvilínea"
   ],
   "ojo": "Pregunta de examen: un diagrama «con forma de V» no se estudia con Pearson (no es lineal); uno con nube descendente sí (relación lineal inversa)."
  },
  {
   "n": "5.2.2",
   "t": "Covarianza",
   "h": "La covarianza da el sentido de la relación lineal, pero no se puede interpretar su tamaño",
   "m": "0.1",
   "p": [
    "💡 **La idea:** la covarianza multiplica, para cada persona, cuánto se aleja de la media en X por cuánto se aleja en Y, y promedia. Si casi todos están a la vez por encima (o a la vez por debajo) de las dos medias, los productos son positivos y la covarianza también. Sin embargo, su tamaño depende de las unidades, así que no podemos decir si es mucha o poca.",
    "La **covarianza** es la variación conjunta de dos variables: **Sₓᵧ = Cov(X, Y) = ΣXᵢYᵢ/n − X̄·Ȳ**. Es **positiva** si la relación es directa, **negativa** si es inversa y **en torno a 0** si es nula; su valor absoluto crece cuanto más lineal es la nube. Ej.: calorías y anorexia: 33000/10 − 1290·3,3 = **−957**; edad y motivación: 1850/10 − 37·5 = **0**.",
    "Sin embargo, tiene una **limitación grave** (como χ²): se desconocen sus valores mínimo y máximo, y **depende de las unidades**, así que no permite valorar el grado de relación ni comparar covarianzas de variables distintas (2450 frente a 245).",
    {
     "ej": {
      "t": "Covarianza paso a paso",
      "d": "5 estudiantes: horas de estudio X = 2, 4, 6, 8, 10 y nota Y = 3, 5, 6, 8, 8.",
      "tabla": {
       "cab": [
        "X",
        "Y",
        "X − X̄",
        "Y − Ȳ",
        "(X − X̄)(Y − Ȳ)",
        "(X − X̄)²",
        "(Y − Ȳ)²"
       ],
       "filas": [
        [
         2,
         3,
         -4,
         -3,
         12,
         16,
         9
        ],
        [
         4,
         5,
         -2,
         -1,
         2,
         4,
         1
        ],
        [
         6,
         6,
         0,
         0,
         0,
         0,
         0
        ],
        [
         8,
         8,
         2,
         2,
         4,
         4,
         4
        ],
        [
         10,
         8,
         4,
         2,
         8,
         16,
         4
        ]
       ],
       "pie": [
        "Σ = 30",
        "Σ = 30",
        0,
        0,
        26,
        40,
        18
       ]
      },
      "pasos": [
       "Medias: X̄ = 30/5 = 6 y Ȳ = 30/5 = 6.",
       "Sₓᵧ = 26/5 = 5,2 (positiva: relación directa)."
      ]
     }
    }
   ],
   "k": [
    "Sₓᵧ = ΣXY/n − X̄Ȳ",
    "Sin máximo",
    "Depende de las unidades"
   ]
  },
  {
   "n": "5.2.3",
   "t": "Coeficiente de correlación lineal de Pearson",
   "h": "El coeficiente de Pearson mide la relación lineal entre −1 y +1",
   "m": "0.2",
   "p": [
    "💡 **La idea:** Pearson divide la covarianza entre las dos desviaciones típicas, de modo que el resultado queda siempre entre −1 y +1 y ya se puede interpretar: cerca de ±1, relación lineal fuerte; cerca de 0, ninguna relación lineal.",
    {
     "sub": [
      "5.2.3.1",
      "Cálculo"
     ]
    },
    "**rₓᵧ = Sₓᵧ/(Sₓ·Sᵧ)** (cociente entre la covarianza y el producto de las desviaciones típicas; útil si ya tienes esos cálculos) o **rₓᵧ = [nΣXY − ΣXΣY]/{√[nΣX² − (ΣX)²]·√[nΣY² − (ΣY)²]}** (más rápida con los datos directos). Ej.: motivación y rendimiento: Sₓᵧ = 3,98, Sₓ = 2,498, Sᵧ = 2,135 → **r = 0,746**; calorías y anorexia → **−0,885**.",
    {
     "ej": {
      "t": "Pearson con el mismo ejemplo",
      "pasos": [
       "Sₓ = √(40/5) = √8 = 2,83 y Sᵧ = √(18/5) = √3,6 = 1,90.",
       "rₓᵧ = Sₓᵧ/(Sₓ·Sᵧ) = 5,2/(2,83·1,90) = 0,97.",
       "Por tanto, la relación entre horas de estudio y nota es lineal, directa y muy alta."
      ]
     }
    },
    {
     "sub": [
      "5.2.3.2",
      "Interpretación y características"
     ]
    },
    "Para interpretarlo, se mira primero el **valor absoluto** (fuerza) y luego el **signo** (dirección): **r > 0** relación lineal **directa**; **r < 0** **inversa**; **r ≈ 0** apenas relación **lineal**. Va siempre de **−1 a +1**: ±1 es correlación lineal **perfecta**.",
    "En cuanto a sus características, **simétrico** (rₓᵧ = rᵧₓ); su **valor absoluto no cambia con transformaciones lineales** (con Y₂ = 2Y + 3 la correlación con X sigue siendo −0,885) y si una variable es transformación lineal de la otra, **r = ±1** (Y con Y₂: 1); **correlación no implica causalidad** (para hablar de causa hace falta un **diseño experimental**); puede deberse a **terceras variables** (estatura y razonamiento abstracto en niños de Primaria, por la edad).",
    "Ojo, sin embargo: Un r cercano a 0 dice que **no hay relación lineal**, pero **no descarta** otra relación no lineal.",
    {
     "graf": {
      "tipo": "disp",
      "p": [
       [
        1,
        9
       ],
       [
        2,
        8
       ],
       [
        3,
        8
       ],
       [
        4,
        6
       ],
       [
        5,
        5
       ],
       [
        6,
        5
       ],
       [
        7,
        3
       ],
       [
        8,
        2
       ]
      ],
      "tx": "X",
      "ty": "Y",
      "cap": "En cambio, aquí r ≈ −0,98: relación lineal inversa muy alta"
     }
    }
   ],
   "k": [
    "r = Sₓᵧ/(SₓSᵧ)",
    "−1 a +1",
    "Simétrico",
    "Transformación lineal",
    "Correlación ≠ causalidad",
    "Terceras variables"
   ]
  },
  {
   "n": "5.2.3.3",
   "t": "Casos particulares",
   "h": "Spearman, φ y la biserial puntual son casos particulares de Pearson",
   "m": "0.3",
   "p": [
    "💡 **La idea:** Spearman, φ y la biserial puntual no son coeficientes «nuevos»: son el mismo Pearson aplicado a datos especiales (rangos, variables 0-1 o una variable 0-1 con otra cuantitativa). Simplemente, sus fórmulas eran más fáciles de calcular a mano.",
    {
     "tabla": {
      "cab": [
       "Coeficiente",
       "Es Pearson aplicado a…"
      ],
      "filas": [
       [
        "**Spearman**",
        "**Rangos** (con empates, mejor Pearson sobre los rangos)"
       ],
       [
        "**φ**",
        "Dos **dicotómicas** codificadas 0 y 1"
       ],
       [
        "**Biserial puntual**",
        "Una **dicotómica** y una **cuantitativa**"
       ]
      ]
     }
    },
    {
     "sub": [
      "5.2.3.3.1",
      "Relación entre variables ordinales"
     ]
    },
    "Son fórmulas derivadas de Pearson que se desarrollaron porque eran **más rápidas de calcular**. **Ordinales**: Spearman es Pearson aplicado a **rangos**; sin empates dan lo mismo (−0,806); **con empates no coinciden** y hay que usar **Pearson sobre los rangos** (nivel de estudios de la madre y nota: r_s = 0,703 frente a **r = 0,683**, que es el bueno).",
    {
     "sub": [
      "5.2.3.3.2",
      "Relación entre variables dicotómicas"
     ]
    },
    "Así, con dos **dicotómicas**: **φ** es Pearson con las variables codificadas **0 y 1**; se calcula más rápido con la tabla de contingencia (0,253 con las dos fórmulas).",
    {
     "sub": [
      "5.2.3.3.3",
      "Relación entre una variable dicotómica y otra cuantitativa"
     ]
    },
    "Del mismo modo, con una **dicotómica y cuantitativa**: **correlación biserial puntual**, **r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(p·q)**. **X̄ₚ** = media en X del grupo codificado con **1**; **X̄_q** = media del grupo con **0**; **Sₓ** = desviación típica de **todos**; **p** y **q** = proporciones de unos y de ceros. Muy usada en **Psicometría**. Ej.: sexo (chicas = 1) y horas de estudio: (13,75 − 7,833)/4,238·√(0,4·0,6) = **0,684**, igual que Pearson.",
    "En cambio, si la variable es **dicotomizada** (hay un **continuo latente**, como el peso alto o bajo) se usa la **correlación biserial**, no la biserial puntual. El sexo es dicotómica (sin continuo latente).",
    {
     "ojo": "Variable **dicotomizada** (con un continuo latente, como peso alto/bajo) → **biserial**, no biserial puntual."
    }
   ],
   "k": [
    "Pearson sobre rangos",
    "φ con 0/1",
    "r_bp",
    "Dicotomizada → biserial"
   ],
   "ojo": "Pregunta acertada/fallada (1/0) frente a la nota del examen → **biserial puntual**. Con datos de un ejercicio del manual: 0,691."
  },
  {
   "n": "5.3",
   "t": "Coeficientes de correlación en función del tipo de variable: tabla resumen",
   "h": "La tabla 5.3 resume qué coeficiente usar según el tipo de variable",
   "m": "0.4",
   "p": [
    "💡 **La idea:** esta tabla es una chuleta de examen: se elige el coeficiente mirando el tipo de las dos variables.",
    "**Cualitativa dicotómica × cualitativa dicotómica**: χ², C de contingencia, V de Cramer, **φ**, **Q de Yule** y **Kappa**. **Cualitativa (dicotómica o politómica) × politómica u ordinal**: χ², **C** y **V**. **Ordinal × ordinal**: χ², C, V, **Spearman**, **Kendall** y **Goodman y Kruskal**. **Cuantitativa × dicotómica**: **biserial puntual** (y biserial). **Cuantitativa × cuantitativa**: **covarianza** y **Pearson**. Si una cuantitativa no es normal, Spearman.",
    "En resumen, en el curso se estudian: χ², C, V, φ, Spearman, covarianza, Pearson y biserial puntual."
   ],
   "k": [
    "Q de Yule",
    "Kappa",
    "Kendall",
    "Goodman y Kruskal",
    "Tabla 5.3"
   ],
   "ojo": "Ejemplos rápidos de examen: sintomatología y desempleo (categorías) → **χ²**; etapa educativa y sexo → **C de contingencia**; cuantitativas no normales → **Spearman**; φ solo para **dicotómicas**."
  },
  {
   "n": "5.4",
   "t": "Regresión lineal simple",
   "h": "La regresión predice Y a partir de X con la recta que mejor se ajusta",
   "m": "0.5",
   "p": [
    "💡 **La idea:** la regresión dibuja la recta que mejor pasa por la nube de puntos para **predecir** Y a partir de X: Y' = a + bX. La pendiente b dice cuánto cambia Y por cada unidad de X; y el origen a, cuánto vale Y' cuando X = 0.",
    "El concepto viene de **Sir Francis Galton (1822-1911)**: los hijos de padres altos eran más altos que el promedio pero no tanto como sus padres, y los de padres bajos, más bajos que el promedio pero no tanto: **regresión a la media**. Buscó una ecuación para estimar una variable desde otra: una **recta**, **Y'ᵢ = a + bXᵢ**.",
    "Conviene distinguir **correlación y regresión**: la correlación es **simétrica** (mismo estatus de las variables); en la regresión la relación es **asimétrica o direccional**: una es **predictora** (X) y otra **criterio** o pronosticada (Y'), y no es igual la recta de Y sobre X que la de X sobre Y. Fases: **1) identificar** el modelo (calcular a y b), **2) valorarlo** (capacidad predictiva) y **3) aplicarlo**.",
    {
     "sub": [
      "5.4.1",
      "Cálculo de los coeficientes de regresión"
     ]
    },
    "En la ecuación, **a (origen)**: valor de Y cuando X = 0, donde la recta corta el eje de ordenadas: **a = Ȳ − bX̄**. **b (pendiente)**: cuánto cambia Y por cada aumento de una unidad en X: **b = [nΣXY − ΣXΣY]/[nΣX² − (ΣX)²] = rₓᵧ·Sᵧ/Sₓ**. Ej.: b = 398/624 = 0,638; a = 5,2 − 0,638·6,6 = 0,989 → **Y' = 0,989 + 0,638X**; con X = 5 → **Y' = 4,179**.",
    "Ahora bien, toda predicción tiene **error**: **Yᵢ = a + bXᵢ + Eᵢ**, con **Eᵢ = Yᵢ − Y'ᵢ**. El **criterio de mínimos cuadrados** da los a y b que hacen **mínima la suma de los errores al cuadrado**: la recta que se ajusta a la nube con **menos error** (Amón, 1999).",
    {
     "ej": {
      "t": "Recta de regresión con el mismo ejemplo",
      "pasos": [
       "b = Sₓᵧ/S²ₓ = 5,2/8 = 0,65: por cada hora más de estudio, la nota sube 0,65 puntos.",
       "a = Ȳ − b·X̄ = 6 − 0,65·6 = 2,1.",
       "Recta: Y' = 2,1 + 0,65X. Por ejemplo, quien estudie 7 horas tendrá una nota pronosticada de 2,1 + 0,65·7 = 6,65.",
       "El error de cada persona es Y − Y': para X = 2, Y' = 3,4 y el error es 3 − 3,4 = −0,4."
      ]
     }
    },
    {
     "graf": {
      "tipo": "disp",
      "p": [
       [
        2,
        3
       ],
       [
        4,
        5
       ],
       [
        6,
        6
       ],
       [
        8,
        8
       ],
       [
        10,
        8
       ]
      ],
      "recta": [
       2.1,
       0.65
      ],
      "tx": "Horas de estudio (X)",
      "ty": "Nota (Y)",
      "cap": "Recta de regresión Y' = 2,1 + 0,65X: los errores son las distancias verticales de cada punto a la recta"
     }
    }
   ],
   "k": [
    "Galton",
    "Regresión a la media",
    "Y' = a + bX",
    "Asimétrica",
    "b = r·Sᵧ/Sₓ",
    "a = Ȳ − bX̄",
    "Mínimos cuadrados"
   ]
  },
  {
   "n": "5.4.2",
   "t": "Valoración del modelo",
   "m": "0.6",
   "p": [
    "💡 **La idea:** para saber si la recta predice bien, se mira qué parte de la variabilidad de Y queda explicada: el **coeficiente de determinación** r². Así, con r = 0,97, r² = 0,94: las horas de estudio explican el 94 % de la varianza de las notas, y el 6 % restante es error.",
    {
     "sub": [
      "5.4.2.1",
      "La varianza error"
     ]
    },
    "Que la recta sea la de mejor ajuste no garantiza que prediga bien: primero conviene mirar el diagrama de dispersión. **Varianza error**: varianza de los errores al pronosticar Y desde X: **S²_E = S²ᵧ.ₓ = ΣEᵢ²/n − Ē²**, también llamada **error cuadrático medio**. Cuanto **menor**, mejores pronósticos (ej.: 20,213/10 = **2,021**).",
    {
     "ej": {
      "t": "Varianza error con el mismo ejemplo",
      "pasos": [
       "Errores: −0,4; 0,3; 0; 0,7; −0,6. Su varianza es (0,16 + 0,09 + 0 + 0,49 + 0,36)/5 = 0,22.",
       "Comprobación: S²ₑ = S²ᵧ·(1 − r²) = 3,6·(1 − 0,939) = 0,22.",
       "Por tanto, S²ᵧ = S²ᵧ' + S²ₑ → 3,6 = 3,38 + 0,22."
      ]
     }
    },
    {
     "sub": [
      "5.4.2.2",
      "El coeficiente de determinación"
     ]
    },
    "En concreto, el **coeficiente de determinación**: en regresión simple es **r²ₓᵧ**: «la proporción de varianza de la variable pronosticada o criterio (Y) que es explicada por el modelo lineal». No depende de las unidades y va de **0** (capacidad predictiva nula) a **1** (sin error). Ej.: 0,746² = **0,557** (el 55,7 % del rendimiento se explica por la motivación); −0,885² = 0,783; edad-motivación 0; arousal-rendimiento 0,006."
   ],
   "k": [
    "Varianza error",
    "Error cuadrático medio",
    "r² explicada",
    "1 − r² no explicada",
    "S²ᵧ = S²ᵧ' + S²ᵧ.ₓ"
   ],
   "ojo": "Si r = 0,6, el porcentaje de varianza de Y explicado por X es **36 %** (no 60 %). Y la varianza de los pronósticos es r²·S²ᵧ."
  },
  {
   "n": "5.4.3",
   "t": "Características del modelo de regresión",
   "h": "Los errores suman cero y la varianza de Y se reparte en explicada y no explicada",
   "m": "0.6",
   "p": [
    "Por último, **propiedades del modelo**: la pendiente tiene **el mismo signo que r**; **la media de los errores es 0**; **la media de los pronósticos es igual a la media de Y**; **S²ᵧ = S²ᵧ' + S²ᵧ.ₓ** (4,56 = 2,538 + 2,022); **r² = S²ᵧ'/S²ᵧ**; **1 − r² = S²ᵧ.ₓ/S²ᵧ**, la proporción **no explicada** (0,443)."
   ]
  },
  {
   "n": "5.5",
   "t": "Regresión lineal múltiple",
   "h": "Con dos predictoras la predicción mejora: regresión múltiple",
   "m": "0.7",
   "p": [
    "💡 **La idea:** en la vida real casi nada depende de una sola causa. Por eso la regresión múltiple usa dos o más predictoras (Y' = a + b₁X₁ + b₂X₂) y, en general, predice mejor que la simple.",
    "Los modelos con **varias predictoras** suelen ser más realistas: es raro que un criterio se prediga con una sola variable. El manual no da las fórmulas de los coeficientes (se calculan con software), pero sí la del **coeficiente de determinación con dos predictoras**: **R²ᵧ.ₓ₁ₓ₂ = (r²ᵧₓ₁ + r²ᵧₓ₂ − 2·rᵧₓ₁·rᵧₓ₂·rₓ₁ₓ₂)/(1 − r²ₓ₁ₓ₂)**. Se apoya en una **matriz de correlaciones** (tantas filas y columnas como variables).",
    "Por ejemplo, calificación de la PAU con horas de estudio (r = 0,584 → r² = 0,341; Y' = 2,82 + 0,292X) y ansiedad (r = −0,793 → r² = 0,629; Y' = 8,36 − 0,239X), con r entre predictoras = −0,185: **R² = 0,799/0,966 = 0,827**. Juntas explican el **82,7 %**, mucho más que por separado. Y' = 5,714 + 0,226X₁ − 0,214X₂.",
    {
     "clave": "Con dos predictoras la PAU se explica al **82,7 %** (R² = 0,827), mucho más que con cada una por separado (34,1 % y 62,9 %)."
    }
   ],
   "k": [
    "R² múltiple",
    "Matriz de correlaciones",
    "82,7 %"
   ]
  }
 ],
 "examen": [
  "Del Tema 5 caen **2 o 3 preguntas** por examen: covarianza o Pearson con una tabla, una **predicción con la recta** y el **error cuadrático medio** (enero de 2026).",
  "PsicotestUNED tiene un test de **50 preguntas solo sobre qué coeficiente usar** según el tipo de variable (tabla 5.3): dos cuantitativas → **Pearson**; ordinales o rankings → **Spearman**; dicotómica y cuantitativa → **biserial puntual**; dos dicotómicas → **φ** (también Q de Yule y Kappa); politómicas → **C o V**.",
  "Teoría que cae: correlación ≠ causalidad, Pearson solo detecta relaciones **lineales**, no cambia con transformaciones lineales, **r² = proporción explicada** y **1 − r² = no explicada**, la pendiente tiene el signo de r.",
  "Fórmulas que hay que llevar sabidas: Sₓᵧ = ΣXY/n − X̄Ȳ; r = Sₓᵧ/(SₓSᵧ); b = r·Sᵧ/Sₓ; a = Ȳ − bX̄; S²ᵧ.ₓ = S²ᵧ(1 − r²)."
 ]
};

window.RESUMENES["datos-6"] = {
 "clave": [
  "**Experimento aleatorio**: se puede repetir en las mismas condiciones y su resultado no se puede predecir. **Espacio muestral** E: todos los resultados posibles. **Suceso**: subconjunto de E.",
  "**Laplace** (clásica, a priori): P(A) = favorables/posibles, si son **equiprobables**. **Estadística** (a posteriori): límite de la frecuencia relativa. **Axiomática**: **Kolmogórov (1933)**.",
  "**Suma**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). **Condicionada**: P(A|B) = P(A ∩ B)/P(B). **Producto**: P(A ∩ B) = P(A)·P(B|A); si son **independientes**, P(A)·P(B).",
  "**Probabilidad total**: P(B) = Σ P(Aᵢ)·P(B|Aᵢ). **Bayes**: P(Aᵢ|B) = P(Aᵢ)·P(B|Aᵢ)/P(B).",
  "**Sensibilidad** P(+|T), **especificidad** P(−|NT), **valor predictivo positivo** P(T|+) y **negativo** P(NT|−). **Prevalencia** = casos existentes; **incidencia** = casos nuevos."
 ],
 "secciones": [
  {
   "n": "6.1",
   "t": "Introducción",
   "h": "La probabilidad es el puente entre la descripción y la inferencia",
   "m": "0.0",
   "p": [
    "💡 **La idea:** hasta ahora describíamos datos ya recogidos. A partir de aquí nos preguntamos qué es **probable** que ocurra, porque, para pasar de la muestra a la población, la estadística inferencial necesita medir la incertidumbre. Por eso la Probabilidad aporta los **modelos matemáticos** (las distribuciones) y la Estadística los **adapta a los datos reales**."
   ],
   "k": [
    "Incertidumbre"
   ]
  },
  {
   "n": "6.2.1",
   "t": "Experimento aleatorio",
   "g": [
    [
     "6.2",
     "Conceptos previos"
    ]
   ],
   "h": "Un experimento es aleatorio si se puede repetir y su resultado depende del azar",
   "m": "0.0",
   "p": [
    "Un **experimento aleatorio** es «un proceso que se puede repetir indefinidamente en las mismas condiciones y cuyo resultado no se puede predecir con certeza». Tiene **tres características**: **a)** se conocen de antemano todos los resultados posibles; **b)** no se puede predecir cuál saldrá, porque depende del azar; y **c)** puede repetirse, teóricamente, infinitas veces en idénticas condiciones.",
    {
     "ej": {
      "t": "¿Es aleatorio lanzar un dado? (ejemplo 6.1 del manual)",
      "pasos": [
       "Antes de tirar sabemos que puede salir 1, 2, 3, 4, 5 o 6.",
       "Sin embargo, no podemos saber cuál saldrá.",
       "Además, podemos repetir la tirada en las mismas condiciones.",
       "Por tanto, se cumplen las tres características: sí es aleatorio."
      ]
     }
    }
   ],
   "k": [
    "Experimento aleatorio",
    "Tres características"
   ]
  },
  {
   "n": "6.2.2",
   "t": "Espacio muestral",
   "m": "0.1",
   "p": [
    "💡 **La idea:** el **espacio muestral** (E) es la lista completa de lo que puede pasar, y un **suceso** es cualquier trozo de esa lista. Así, al lanzar un dado E = {1, 2, 3, 4, 5, 6}, y «sacar par» es el suceso {2, 4, 6}.",
    "Para construir E de forma ordenada se usa el **diagrama de árbol**: por ejemplo, al lanzar una moneda tres veces, cada lanzamiento duplica las ramas, de modo que salen 2·2·2 = 8 resultados: E = {CCC, CCX, CXC, CXX, XCC, XCX, XXC, XXX}. Del mismo modo, lanzar dos veces un dado da 6·6 = 36 resultados.",
    "En cambio, si un experimento solo tiene **un resultado posible**, no es aleatorio, puesto que se puede predecir con certeza (falla la segunda característica). Del mismo modo, sacar una bola de una urna con 4 bolas naranjas y otra de una urna con 6 amarillas **no** es aleatorio: el color se sabe de antemano."
   ],
   "k": [
    "Espacio muestral E",
    "Diagrama de árbol"
   ]
  },
  {
   "n": "6.2.3",
   "t": "Sucesos y tipos de sucesos",
   "m": "0.1",
   "p": [
    {
     "tabla": {
      "cap": "Tipos de sucesos con el lanzamiento de un dado",
      "cab": [
       "Tipo",
       "Definición",
       "Ejemplo"
      ],
      "filas": [
       [
        "Elemental o simple",
        "Un solo resultado de E",
        "Sacar un 6 = {6}"
       ],
       [
        "Compuesto",
        "Dos o más resultados",
        "Sacar par = {2, 4, 6}"
       ],
       [
        "Seguro",
        "Todos los resultados de E: siempre ocurre (P = 1)",
        "Sacar un número del 1 al 6"
       ],
       [
        "Posible",
        "Contiene algún resultado de E, así que puede ocurrir",
        "Sacar un 6"
       ],
       [
        "Imposible",
        "Ningún resultado (∅): nunca ocurre (P = 0)",
        "Sacar un 7"
       ]
      ]
     }
    },
    "Por ejemplo, al lanzar dos veces una moneda, A = «al menos una cara» = {CC, CX, XC} es **compuesto**; en cambio, B = «ninguna cruz» = {CC} es **simple**."
   ],
   "k": [
    "Suceso simple, compuesto, seguro, imposible"
   ]
  },
  {
   "n": "6.2.4",
   "t": "Operaciones con sucesos",
   "h": "Con los sucesos se opera como con conjuntos: unión, intersección y complementario",
   "m": "0.2",
   "p": [
    "💡 **La idea:** la **unión** (A ∪ B) se lee «A **o** B»; la **intersección** (A ∩ B), «A **y** B a la vez»; y el **complementario** (Ā), «**no** A». Además, si dos sucesos no pueden darse a la vez (su intersección está vacía), son **incompatibles o excluyentes**. Todo esto se dibuja con **diagramas de Venn**: E es un rectángulo y cada suceso, un círculo.",
    {
     "ej": {
      "t": "Dado: A = «sacar 6», B = «sacar par», C = «sacar impar» (ejemplo 6.3)",
      "pasos": [
       "A ∪ B = {2, 4, 6}: los que están en A, en B o en ambos.",
       "A ∩ B = {6}: el único que está en los dos.",
       "B ∩ C = ∅: no hay ningún número par e impar a la vez; por tanto, B y C son **incompatibles**.",
       "Ā = {1, 2, 3, 4, 5}: todo lo que no es 6."
      ]
     }
    },
    "Las operaciones se extienden a más de dos sucesos (A ∪ B ∪ C) y también puede hablarse del complementario de una unión o de una intersección."
   ],
   "k": [
    "Unión",
    "Intersección",
    "Complementario",
    "Incompatibles",
    "Diagrama de Venn"
   ],
   "ojo": "Incompatibles (no pueden ocurrir a la vez: P(A ∩ B) = 0) **no** es lo mismo que independientes (que uno no cambie la probabilidad del otro: P(A ∩ B) = P(A)·P(B))."
  },
  {
   "n": "6.3",
   "t": "Definición de probabilidad",
   "h": "Hay tres definiciones de probabilidad: clásica, estadística y axiomática",
   "m": "0.3",
   "p": [
    "💡 **La idea:** la probabilidad es un número entre **0** (imposible) y **1** (seguro) que mide lo posible que es un suceso. Ahora bien, hay tres formas de definirla: contando casos (clásica), repitiendo muchas veces (estadística) o fijando unas reglas mínimas (axiomática). Además, no se excluyen entre sí: la clásica es una frecuencia relativa, y ambas cumplen los axiomas.",
    "**Definición clásica o a priori (regla de Laplace)**: «la probabilidad de un suceso A es igual al cociente entre el número de casos favorables de que ocurra ese suceso y el número de casos posibles en el supuesto de que todos los casos tengan la misma oportunidad de ocurrir (sean **equiprobables**)».",
    {
     "f": "P(A) = nA / n = casos favorables / casos posibles",
     "fd": "Dado: P(sacar 6) = 1/6; P(sacar impar) = 3/6 = 1/2."
    },
    "Se llama **a priori** porque se conoce antes de hacer el experimento. Sin embargo, exige equiprobabilidad, y eso no siempre se cumple. Por eso la **definición estadística o a posteriori** la define como el **límite de la frecuencia relativa** cuando el número de repeticiones tiende a infinito: P(A) = lím nA/n. Este fenómeno de estabilización se llama **ley del azar o ley de regularidad estadística**.",
    {
     "graf": {
      "tipo": "linea",
      "x": [
       1,
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9,
       10,
       11,
       12,
       13,
       14,
       15,
       16,
       17,
       18,
       19,
       20
      ],
      "y": [
       1,
       1,
       0.6667,
       0.75,
       0.6,
       0.5,
       0.5714,
       0.5,
       0.4444,
       0.5,
       0.5454,
       0.5,
       0.5384,
       0.5,
       0.4666,
       0.4375,
       0.4706,
       0.4444,
       0.4736,
       0.5
      ],
      "ymax": 1.1,
      "xt": [
       1,
       5,
       10,
       15,
       20
      ],
      "tx": "Número de lanzamientos",
      "ty": "Frecuencia relativa de cara",
      "cap": "Tabla 6.1 del manual: al lanzar 20 veces una moneda, la frecuencia relativa de cara se va estabilizando en torno a 0,5"
     }
    },
    "Por último, en **1933 Kolmogórov** desarrolla la **definición axiomática**: dado un espacio muestral E, la probabilidad de un suceso es un número que cumple **1)** 0 ≤ P(A) ≤ 1; **2)** P(E) = 1; y **3)** si A₁, A₂… Aₖ son **incompatibles dos a dos**, P(A₁ ∪ … ∪ Aₖ) = P(A₁) + … + P(Aₖ). Tiene dos ventajas: recoge las definiciones anteriores y permite el desarrollo matemático.",
    "De los axiomas se deduce que P(A) + P(Ā) = 1, es decir, **P(Ā) = 1 − P(A)**."
   ],
   "k": [
    "Laplace",
    "A priori",
    "A posteriori",
    "Ley del azar",
    "Kolmogórov (1933)",
    "P(Ā) = 1 − P(A)"
   ],
   "ojo": "En el examen: «la definición que asume la equiprobabilidad» es la **clásica**; «la que se basa en la frecuencia relativa con n → ∞», la **estadística**; «Kolmogórov», la **axiomática**."
  },
  {
   "n": "6.4",
   "t": "Teorema de la suma",
   "h": "El teorema de la suma da la probabilidad de que ocurra A o B",
   "m": "0.4",
   "p": [
    "💡 **La idea:** para calcular «A o B» sumamos las dos probabilidades; sin embargo, si A y B pueden darse a la vez, la parte común se habría contado dos veces, así que hay que restarla una vez.",
    {
     "f": "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)",
     "fd": "Si son incompatibles (P(A ∩ B) = 0): P(A ∪ B) = P(A) + P(B)."
    },
    {
     "ej": {
      "t": "Dado (ejemplo 6.5)",
      "pasos": [
       "A = «sacar 6» y B = «sacar par»: P(A ∪ B) = 1/6 + 3/6 − 1/6 = 3/6 = 0,5 (porque el 6 está en los dos).",
       "B = «par» y C = «impar» son incompatibles: P(B ∪ C) = 3/6 + 3/6 = 1."
      ]
     }
    },
    {
     "ej": {
      "t": "Tipo examen",
      "d": "En la UNED el 55 % aprueba Estadística (A), el 45 % Aprendizaje (B) y P(A ∪ B) = 0,8. ¿Qué proporción aprueba las dos?",
      "pasos": [
       "Despejamos de la fórmula: P(A ∩ B) = P(A) + P(B) − P(A ∪ B).",
       "P(A ∩ B) = 0,55 + 0,45 − 0,80 = 0,20."
      ]
     }
    }
   ],
   "k": [
    "Teorema de la suma",
    "Unión"
   ]
  },
  {
   "n": "6.5",
   "t": "Probabilidad condicionada",
   "h": "La probabilidad condicionada cambia el total de referencia por el de la condición",
   "m": "0.5",
   "p": [
    "💡 **La idea:** P(A|B) se lee «probabilidad de A **sabiendo que** ha ocurrido B». Por tanto, ya no miramos a todo el grupo, sino solo a los que cumplen B. En una tabla, eso significa dividir la casilla entre el **total de la fila o columna** de la condición.",
    {
     "f": "P(A|B) = P(A ∩ B) / P(B), siempre que P(B) ≠ 0",
     "fd": "Y, de la misma forma, P(B|A) = P(B ∩ A)/P(A)."
    },
    {
     "ej": {
      "t": "Centro de atención temprana (ejemplo 6.6)",
      "tabla": {
       "cab": [
        "",
        "Motora",
        "Cognitiva",
        "Comunicativa",
        "Total"
       ],
       "filas": [
        [
         "Niño (V)",
         50,
         55,
         35,
         140
        ],
        [
         "Niña (M)",
         50,
         30,
         30,
         110
        ]
       ],
       "pie": [
        "Total",
        100,
        85,
        65,
        250
       ]
      },
      "pasos": [
       "P(V) = 140/250 = 0,56 (probabilidad marginal).",
       "P(C) = 65/250 = 0,26.",
       "P(C ∩ V) = 35/250 = 0,14 (casilla: niño **y** comunicativa).",
       "P(C|V) = 0,14/0,56 = 0,25. O, más rápido, mirando solo la fila de los niños: 35/140 = 0,25."
      ]
     }
    },
    "Dos sucesos son **independientes** cuando saber que ha ocurrido uno no cambia la probabilidad del otro: **P(A|B) = P(A)** y **P(B|A) = P(B)**. En caso contrario, son **dependientes**.",
    {
     "ej": {
      "t": "¿Son independientes «ser médico» y «ser mujer»? (ejemplo 6.7)",
      "tabla": {
       "cab": [
        "",
        "Medicina",
        "Psicología",
        "Total"
       ],
       "filas": [
        [
         "Varones",
         53,
         23,
         76
        ],
        [
         "Mujeres",
         47,
         77,
         124
        ]
       ],
       "pie": [
        "Total",
        100,
        100,
        200
       ]
      },
      "pasos": [
       "P(Md|M) = 47/124 = 0,379.",
       "P(Md) = 100/200 = 0,50.",
       "Como 0,379 ≠ 0,50, no son independientes: son **dependientes**."
      ]
     }
    }
   ],
   "k": [
    "P(A|B)",
    "Independencia",
    "Dependencia"
   ]
  },
  {
   "n": "6.6",
   "t": "Teorema del producto",
   "h": "El teorema del producto da la probabilidad de que ocurran A y B",
   "m": "0.6",
   "p": [
    "💡 **La idea:** despejando la fórmula de la condicionada, la probabilidad de «A **y** B» es la de A por la de B **una vez que A ya ha ocurrido**. En consecuencia, si son independientes basta con multiplicar las dos probabilidades.",
    {
     "f": "P(A ∩ B) = P(A)·P(B|A)",
     "fd": "Si A y B son independientes: P(A ∩ B) = P(A)·P(B)."
    },
    "El ejemplo típico es sacar bolas de una urna. **Con reposición**, la bola vuelve a la urna y la segunda extracción no depende de la primera; **sin reposición**, no vuelve, de modo que la segunda sí depende de lo que salió antes.",
    {
     "ej": {
      "t": "Urna con 5 rojas, 3 verdes y 2 azules (ejemplo 6.8)",
      "pasos": [
       "Una roja: P(R) = 5/10 = 0,50.",
       "Dos rojas **con** reposición: 5/10 · 5/10 = 0,25.",
       "Dos rojas **sin** reposición: 5/10 · 4/9 = 0,22 (en la segunda quedan 4 rojas de 9 bolas)."
      ]
     }
    },
    {
     "ej": {
      "t": "Papeletas sin reposición (ejemplo 6.9)",
      "d": "Urna con 3 papeletas E y 2 C.",
      "pasos": [
       "Dos primeras E: 3/5 · 2/4 = 0,30.",
       "Dos primeras C: 2/5 · 1/4 = 0,10.",
       "Distintas: E y luego C, o C y luego E: 3/5 · 2/4 + 2/5 · 3/4 = 0,30 + 0,30 = 0,60.",
       "Comprobación: 0,30 + 0,10 + 0,60 = 1, porque juntas forman todo el espacio muestral."
      ]
     }
    }
   ],
   "k": [
    "Teorema del producto",
    "Con reposición",
    "Sin reposición"
   ]
  },
  {
   "n": "6.7",
   "t": "Teorema de la probabilidad total",
   "h": "La probabilidad total suma todos los caminos que llevan a un suceso",
   "m": "0.7",
   "p": [
    "💡 **La idea:** cuando un suceso B puede ocurrir por varias vías (A₁, A₂, A₃…), su probabilidad total es la suma de las probabilidades de cada vía. Para ello, las vías tienen que formar una **partición** del espacio muestral: ser **incompatibles** entre sí y, juntas, **cubrirlo todo** (sumar 1).",
    {
     "f": "P(B) = Σ P(Aᵢ)·P(B|Aᵢ) = P(A₁)·P(B|A₁) + P(A₂)·P(B|A₂) + …",
     "fd": "En el diagrama de árbol: se multiplican las probabilidades a lo largo de cada rama y se suman las ramas que acaban en B. Además, las ramas que salen de un mismo punto suman siempre 1."
    },
    {
     "ej": {
      "t": "Terapias para la anorexia (ejemplo 6.10)",
      "d": "El 35 % recibe terapia sistémica (S), el 28 % cognitiva (C) y el 37 % farmacológica (F). Mejoran el 18 %, el 21 % y el 14 %, respectivamente. ¿Qué probabilidad hay de que una paciente al azar mejore?",
      "tabla": {
       "cab": [
        "Rama",
        "P(terapia)",
        "P(M | terapia)",
        "Producto"
       ],
       "filas": [
        [
         "Sistémica",
         0.35,
         0.18,
         0.063
        ],
        [
         "Cognitiva",
         0.28,
         0.21,
         0.0588
        ],
        [
         "Farmacológica",
         0.37,
         0.14,
         0.0518
        ]
       ],
       "pie": [
        "Total",
        1,
        "",
        "P(M) = 0,1736"
       ]
      },
      "sol": "P(M) = 0,063 + 0,0588 + 0,0518 = 0,1736: mejora alrededor del 17 % de las pacientes."
     }
    }
   ],
   "k": [
    "Partición",
    "Probabilidad total",
    "Diagrama de árbol"
   ]
  },
  {
   "n": "6.8",
   "t": "Teorema de Bayes",
   "h": "El teorema de Bayes calcula la causa probable una vez conocido el resultado",
   "m": "0.8",
   "p": [
    "💡 **La idea:** la probabilidad total va de la causa al efecto («¿cuántos mejoran?»). En cambio, Bayes va al revés: «ha mejorado, ¿qué probabilidad hay de que recibiera tal terapia?». En la práctica, se toma **el camino que nos interesa** y se divide entre la **probabilidad total**.",
    {
     "f": "P(Aᵢ|B) = P(Aᵢ)·P(B|Aᵢ) / Σ P(Aⱼ)·P(B|Aⱼ) = P(Aᵢ ∩ B) / P(B)"
    },
    {
     "ej": {
      "t": "Alucinaciones en la esquizofrenia (ejemplo 6.11)",
      "d": "1/3 recibe medicación y terapia (MP) y 2/3 solo medicación (M). Siguen con alucinaciones el 20 % de MP y el 60 % de M.",
      "pasos": [
       "Caminos: P(MP ∩ A) = 1/3 · 0,20 = 0,0667 y P(M ∩ A) = 2/3 · 0,60 = 0,40.",
       "Probabilidad total: P(A) = 0,0667 + 0,40 = 0,4667.",
       "Bayes: P(M|A) = 0,40/0,4667 = 0,8571."
      ],
      "sol": "Por tanto, si un paciente tiene alucinaciones, hay un 86 % de probabilidad de que solo esté medicado."
     }
    }
   ],
   "k": [
    "Teorema de Bayes",
    "Probabilidad a posteriori"
   ],
   "ojo": "Pista para el examen: si el enunciado dice «se elige uno al azar **y resulta que** tiene X, ¿cuál es la probabilidad de que sea del grupo Y?», es **Bayes**. Si pregunta «¿qué probabilidad hay de que tenga X?» sin más, es **probabilidad total**."
  },
  {
   "n": "6.9",
   "t": "Algunas aplicaciones de la probabilidad condicionada en Psicología de la Salud",
   "h": "En Psicología de la Salud se usan la prevalencia, el riesgo y la calidad de las pruebas diagnósticas",
   "m": "0.9",
   "p": [
    "💡 **La idea:** muchas preguntas clínicas son probabilidades condicionadas: ¿qué probabilidad hay de tener el trastorno si la prueba da positivo? Por eso conviene dominar cuatro índices de calidad de una prueba: dos miran a los que tienen o no el trastorno (sensibilidad y especificidad) y dos a los que dan positivo o negativo (valores predictivos).",
    "**Prevalencia**: «proporción de casos existentes de una enfermedad en un momento determinado». **Incidencia**: «proporción de casos nuevos de una enfermedad en una población durante un período determinado». Por ejemplo, la prevalencia del TDAH infantil es 0,03 (3 de cada 100 niños). Además, están relacionadas: si los casos nuevos no se resuelven se hacen crónicos, de modo que bajar la incidencia baja la prevalencia.",
    {
     "ej": {
      "t": "Factor de riesgo: cuidadores y estrés (ejemplo 6.12)",
      "tabla": {
       "cab": [
        "",
        "Dependencia grave (X+)",
        "Leve (X−)",
        "Total"
       ],
       "filas": [
        [
         "Estrés (E+)",
         33,
         10,
         43
        ],
        [
         "Sin estrés (E−)",
         17,
         40,
         57
        ]
       ],
       "pie": [
        "Total",
        50,
        50,
        100
       ]
      },
      "pasos": [
       "Riesgo de estrés en general: P(E+) = 43/100 = 0,43.",
       "Riesgo si cuidan a dependientes graves: P(E+|X+) = 33/50 = 0,66.",
       "Riesgo si la dependencia es leve: P(E+|X−) = 10/50 = 0,20.",
       "Por tanto, el riesgo es mucho mayor en los cuidadores de personas gravemente dependientes."
      ]
     }
    },
    {
     "tabla": {
      "cap": "Cómo se organiza una prueba diagnóstica",
      "cab": [
       "",
       "Positivo (+)",
       "Negativo (−)"
      ],
      "filas": [
       [
        "Trastorno (T)",
        "Verdaderos positivos",
        "Falsos negativos"
       ],
       [
        "No trastorno (NT)",
        "Falsos positivos",
        "Verdaderos negativos"
       ]
      ]
     }
    },
    "**Sensibilidad** P(+|T): probabilidad de que los que **tienen** el trastorno den positivo. **Especificidad** P(−|NT): probabilidad de que los que **no** lo tienen den negativo. **Valor predictivo positivo** P(T|+): de los que dan positivo, cuántos lo tienen (baja con los falsos positivos). **Valor predictivo negativo** P(NT|−): de los que dan negativo, cuántos están sanos (baja con los falsos negativos).",
    {
     "ej": {
      "t": "Prueba de dislexia en 500 niños (ejemplo 6.13)",
      "tabla": {
       "cab": [
        "",
        "+",
        "−",
        "Total"
       ],
       "filas": [
        [
         "Dislexia (T)",
         57,
         13,
         70
        ],
        [
         "Sin dislexia (NT)",
         20,
         410,
         430
        ]
       ],
       "pie": [
        "Total",
        77,
        423,
        500
       ]
      },
      "pasos": [
       "Sensibilidad = 57/70 = 0,8143 (81 %): se divide por la **fila** T.",
       "Especificidad = 410/430 = 0,9535 (95 %): se divide por la **fila** NT.",
       "VPP = 57/77 = 0,7403 (74 %): se divide por la **columna** +.",
       "VPN = 410/423 = 0,9693 (97 %): se divide por la **columna** −."
      ],
      "sol": "La prueba es muy sensible y muy específica; sin embargo, un 26 % de los positivos no tiene dislexia, así que conviene confirmar los positivos con otra prueba."
     }
    }
   ],
   "k": [
    "Prevalencia",
    "Incidencia",
    "Factor de riesgo",
    "Sensibilidad",
    "Especificidad",
    "VPP",
    "VPN"
   ],
   "ojo": "Truco: **sensibilidad y especificidad** se calculan sobre la realidad (filas T y NT); los **valores predictivos**, sobre el resultado de la prueba (columnas + y −). «Alta probabilidad de detectar verdaderos negativos» = alta **especificidad**."
  }
 ],
 "examen": [
  "Casi todos los exámenes traen una **tabla de doble entrada** o un **árbol** con 2-3 preguntas encadenadas: marginal, conjunta, **condicionada**, **probabilidad total** y **Bayes**.",
  "**Pruebas diagnósticas**: sensibilidad P(+|T), especificidad P(−|NT), VPP P(T|+) y VPN P(NT|−). Muy frecuente.",
  "**Teorema de la suma** despejando la intersección: P(A ∩ B) = P(A) + P(B) − P(A ∪ B).",
  "**Independencia**: P(A ∩ B) = P(A)·P(B); comprobarlo comparando P(A|B) con P(A).",
  "Teoría: definición **clásica** = equiprobabilidad; **prevalencia** = casos existentes; **incidencia** = casos nuevos."
 ]
};

window.RESUMENES["datos-7"] = {
 "clave": [
  "**Variable aleatoria**: «función que asigna un número real, y solo uno, a cada resultado posible de un espacio muestral». **Discreta** (valores numerables) o **continua**.",
  "**Función de probabilidad**: f(x) = P(X = x), con f(x) ≥ 0 y Σf(x) = 1. **Función de distribución**: F(x) = P(X ≤ x), acumulada, de 0 a 1.",
  "**Media o esperanza**: μ = E(X) = Σ x·f(x). **Varianza**: σ² = Σ(x − μ)²·f(x) = E(X²) − [E(X)]².",
  "**Bernoulli** Ber(p): un ensayo, éxito (1) o fracaso (0); μ = p, σ² = pq.",
  "**Binomial** B(n, p): número de éxitos en n ensayos independientes con p constante; μ = np, σ² = npq; **Tablas I** (f) **y II** (F)."
 ],
 "secciones": [
  {
   "n": "7.1",
   "t": "Introducción",
   "h": "De las frecuencias de la muestra a las probabilidades de la población",
   "p": [
    "En los temas 1 a 5 se describían **datos reales** con distribuciones de **frecuencias** (muestras). Ahora, con la probabilidad del tema 6, se pasa a las **distribuciones de probabilidad**: distribuciones **teóricas** que dicen qué ocurriría si repitiéramos el experimento un número infinito (muy grande) de veces, y que se refieren a la **población**. Este tema trata las variables **discretas** (Bernoulli y binomial); el tema 8, las continuas."
   ]
  },
  {
   "n": "7.2",
   "t": "Concepto de variable aleatoria",
   "h": "Una variable aleatoria convierte cada resultado del experimento en un número",
   "m": "0.0",
   "p": [
    "💡 **La idea:** para poder hacer cuentas con el azar, a cada resultado le ponemos un número. Por ejemplo, al lanzar tres veces una moneda, en vez de «CXC» decimos «2 caras». Así, X = número de caras es una **variable aleatoria**: el azar decide el resultado, y la variable solo lo traduce a número.",
    "Formalmente, «una **variable aleatoria** (v.a.), X, es una función que asigna un número real, y sólo uno, a cada resultado posible de un espacio muestral E de un experimento aleatorio». Sobre un mismo experimento se pueden definir varias variables (número de caras, número de cruces, o 1 si salen más caras que cruces y 0 si no).",
    {
     "tabla": {
      "cap": "Ejemplo 7.1: tres lanzamientos de una moneda y X = número de caras",
      "cab": [
       "Resultados de E",
       "X"
      ],
      "filas": [
       [
        "XXX",
        0
       ],
       [
        "XXC, XCX, CXX",
        1
       ],
       [
        "XCC, CXC, CCX",
        2
       ],
       [
        "CCC",
        3
       ]
      ]
     }
    },
    "En cuanto a la notación, las variables se escriben con **mayúsculas** (X, Y) y sus valores concretos con **minúsculas con subíndice** (x₁, x₂…). Además, el azar interviene en el resultado del experimento, **no** en la variable (que es una función fija)."
   ],
   "k": [
    "Variable aleatoria",
    "Función",
    "Espacio muestral"
   ]
  },
  {
   "n": "7.3",
   "t": "Tipos de variables aleatorias",
   "h": "Las variables aleatorias son discretas o continuas",
   "m": "0.1",
   "p": [
    "💡 **La idea:** igual que en el tema 1, una variable es **discreta** si entre dos valores seguidos no cabe otro y **continua** si siempre cabe un valor intermedio.",
    "Una v.a. es **discreta** cuando solo puede tomar un conjunto **finito** de valores o un conjunto **infinito y numerable** (por ejemplo, el número de caras: 0, 1, 2). En cambio, es **continua** cuando puede tomar **infinitos valores no numerables** (tiempo de reacción, estatura, cociente intelectual). Este tema trata las discretas; el tema 8, las continuas.",
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "Discreta",
       "l": [
        "Valores **finitos** o **infinitos numerables**",
        "Nº de caras: 0, 1, 2",
        "Este tema"
       ]
      },
      {
       "c": "#0f8f6e",
       "t": "Continua",
       "l": [
        "**Infinitos no numerables**",
        "Tiempo de reacción, estatura, CI",
        "Tema 8"
       ]
      }
     ]
    }
   ],
   "k": [
    "Discreta",
    "Continua"
   ]
  },
  {
   "n": "7.4.1",
   "t": "Función de probabilidad de una variable aleatoria discreta",
   "g": [
    [
     "7.4",
     "Variables aleatorias discretas"
    ]
   ],
   "h": "La función de probabilidad dice qué probabilidad tiene cada valor",
   "m": "0.2",
   "p": [
    "💡 **La idea:** es la versión «teórica» de la tabla de frecuencias relativas: en lugar de contar cuántas veces salió cada valor, dice qué probabilidad tiene cada valor de salir.",
    "Se llama **función de probabilidad** de una v.a. discreta X, f(x), a «aquella función que asocia a cada valor de la variable la probabilidad de que ésta adopte ese valor»: **f(x) = P(X = x)**. Para ser correcta debe cumplir dos cosas: **f(x) ≥ 0** para todos los valores y **Σ f(x) = 1**.",
    {
     "tabla": {
      "cap": "Función de probabilidad de X = número de caras en 3 lanzamientos",
      "cab": [
       "x",
       0,
       1,
       2,
       3
      ],
      "filas": [
       [
        "f(x)",
        0.125,
        0.375,
        0.375,
        0.125
       ]
      ]
     }
    },
    {
     "graf": {
      "tipo": "barras",
      "x": [
       0,
       1,
       2,
       3
      ],
      "y": [
       0.125,
       0.375,
       0.375,
       0.125
      ],
      "fino": true,
      "tx": "x (número de caras)",
      "ty": "f(x)",
      "cap": "La función de probabilidad se dibuja con un diagrama de barras"
     }
    }
   ],
   "k": [
    "f(x) = P(X = x)",
    "Σf(x) = 1"
   ],
   "ojo": "Pregunta típica: «señala cuál es una función de probabilidad correcta». Hay que comprobar que **ningún valor es negativo** y que **todas suman 1**."
  },
  {
   "n": "7.4.2",
   "t": "Función de distribución de una variable aleatoria discreta",
   "h": "La función de distribución acumula las probabilidades hasta cada valor",
   "m": "0.3",
   "p": [
    "💡 **La idea:** F(x) responde a «¿qué probabilidad hay de sacar x **o menos**?». Por tanto, se obtiene sumando f(x) de arriba abajo, igual que las frecuencias acumuladas del tema 1.",
    "Se llama **función de distribución** de una v.a. discreta X, F(x), a «aquella función que asocia a cada valor de la variable la probabilidad de que ésta adopte ese valor o cualquier otro inferior»: **F(x) = P(X ≤ x)** = f(x₁) + f(x₂) + … + f(xₖ).",
    {
     "tabla": {
      "cap": "Ejemplo 7.3: función de distribución del número de caras",
      "cab": [
       "x",
       0,
       1,
       2,
       3
      ],
      "filas": [
       [
        "f(x)",
        0.125,
        0.375,
        0.375,
        0.125
       ],
       [
        "F(x)",
        0.125,
        0.5,
        0.875,
        1
       ]
      ]
     }
    },
    {
     "graf": {
      "tipo": "linea",
      "x": [
       0,
       1,
       2,
       3
      ],
      "y": [
       0.125,
       0.5,
       0.875,
       1
      ],
      "ymax": 1.1,
      "tx": "x",
      "ty": "F(x)",
      "cap": "F(x) siempre crece (o se queda igual) y termina en 1"
     }
    },
    "Por eso, al revés, **f(xₖ) = F(xₖ) − F(xₖ₋₁)**. Por ejemplo, si F(3) = 0,876 y F(2) = 0,765, entonces P(X = 3) = 0,876 − 0,765 = 0,111."
   ],
   "k": [
    "F(x) = P(X ≤ x)",
    "Acumulada"
   ],
   "ojo": "Diferencia clave: f(x) da la probabilidad de **un valor**; F(x), la de ese valor **y todos los anteriores**. Una F(x) correcta nunca baja y su último valor es 1."
  },
  {
   "n": "7.4.3",
   "t": "Media y varianza de una variable aleatoria discreta",
   "m": "0.4",
   "p": [
    {
     "sub": [
      "",
      "La media de una variable aleatoria es su valor esperado"
     ]
    },
    "💡 **La idea:** la media de una variable aleatoria es el promedio que obtendríamos si repitiéramos el experimento infinitas veces. Se calcula como en el tema 2 con frecuencias relativas, pero usando probabilidades: cada valor por su probabilidad, y se suma.",
    {
     "f": "μ = E(X) = Σ x·f(x)",
     "fd": "También se llama esperanza matemática o valor esperado; el término viene de los juegos de azar (ganancia esperada)."
    },
    {
     "ej": {
      "t": "Media del número de caras (ejemplo 7.4)",
      "pasos": [
       "μ = 0·0,125 + 1·0,375 + 2·0,375 + 3·0,125.",
       "μ = 0 + 0,375 + 0,75 + 0,375 = 1,5 caras."
      ]
     }
    },
    {
     "ej": {
      "t": "Tipo examen",
      "d": "Z toma los valores 0, 1, 2 y 3 con la misma probabilidad. ¿Cuál es su media?",
      "pasos": [
       "Al ser equiprobables, cada valor tiene f = 1/4 = 0,25.",
       "E(Z) = (0 + 1 + 2 + 3)·0,25 = 1,5."
      ]
     }
    },
    {
     "sub": [
      "",
      "La varianza mide cuánto se alejan los valores de la media, ponderados por su probabilidad"
     ]
    },
    "💡 **La idea:** igual que en el tema 3, la varianza es el promedio de las distancias a la media al cuadrado; la diferencia es que ahora cada distancia pesa según su probabilidad. Además, hay una fórmula abreviada muy cómoda: la media de los cuadrados menos el cuadrado de la media.",
    {
     "f": "σ² = Σ (x − μ)²·f(x) = E(X²) − [E(X)]²",
     "fd": "Desviación típica: σ = √σ²."
    },
    {
     "ej": {
      "t": "Varianza del número de caras (ejemplo 7.5)",
      "tabla": {
       "cab": [
        "x",
        "f(x)",
        "(x − μ)²",
        "(x − μ)²·f(x)",
        "x²·f(x)"
       ],
       "filas": [
        [
         0,
         0.125,
         2.25,
         0.28125,
         0
        ],
        [
         1,
         0.375,
         0.25,
         0.09375,
         0.375
        ],
        [
         2,
         0.375,
         0.25,
         0.09375,
         1.5
        ],
        [
         3,
         0.125,
         2.25,
         0.28125,
         1.125
        ]
       ],
       "pie": [
        "",
        1,
        "",
        0.75,
        3
       ]
      },
      "pasos": [
       "Con la primera fórmula: σ² = 0,75.",
       "Con la segunda: E(X²) = 3, así que σ² = 3 − 1,5² = 3 − 2,25 = 0,75.",
       "σ = √0,75 = 0,866."
      ]
     }
    }
   ],
   "k": [
    "Esperanza matemática",
    "Valor esperado",
    "μ = Σx·f(x)",
    "Varianza",
    "E(X²) − [E(X)]²"
   ]
  },
  {
   "n": "7.5.1",
   "t": "La distribución de Bernoulli",
   "g": [
    [
     "7.5",
     "Modelos discretos de probabilidad"
    ]
   ],
   "h": "La distribución de Bernoulli describe un solo ensayo con dos resultados",
   "m": "0.6",
   "p": [
    "💡 **La idea:** muchas situaciones solo tienen dos salidas: acertar o fallar, cara o cruz, izquierda o derecha en un laberinto en T. A una se la llama «**éxito**» (1) y a la otra «**fracaso**» (0), sin que eso signifique que una sea buena y la otra mala.",
    "La variable que sigue el modelo de **Bernoulli** es una variable **dicotómica** con dos valores mutuamente exclusivos: **1 (éxito) con probabilidad p** y **0 (fracaso) con probabilidad q = 1 − p**. Se escribe **X → Ber(p)**.",
    {
     "tabla": {
      "cap": "Características de X → Ber(p)",
      "cab": [
       "",
       "Fórmula"
      ],
      "filas": [
       [
        "Función de probabilidad",
        "f(x) = pˣ·q¹⁻ˣ (x = 0 o 1)"
       ],
       [
        "Media",
        "μ = p"
       ],
       [
        "Varianza",
        "σ² = p·q"
       ],
       [
        "Desviación típica",
        "σ = √(p·q)"
       ]
      ]
     }
    },
    {
     "ej": {
      "t": "Sacar un 5 con un dado (ejemplo 7.7)",
      "pasos": [
       "Éxito = sacar un 5: p = 1/6; fracaso: q = 5/6. Por tanto, X → Ber(1/6).",
       "μ = p = 1/6 y σ² = p·q = 1/6 · 5/6 = 5/36.",
       "f(1) = p = 1/6 y F(1) = q + p = 1."
      ]
     }
    },
    {
     "ej": {
      "t": "Tipo examen",
      "d": "X toma los valores 0 y 1 y E(X) = 0,20. ¿Cuánto vale P(X = 0)?",
      "pasos": [
       "En Bernoulli, E(X) = p, luego p = 0,20.",
       "P(X = 0) = q = 1 − 0,20 = 0,80."
      ]
     }
    }
   ],
   "k": [
    "Bernoulli",
    "Éxito y fracaso",
    "μ = p",
    "σ² = pq"
   ]
  },
  {
   "n": "7.5.2",
   "t": "La distribución binomial",
   "h": "La binomial cuenta los éxitos en n ensayos independientes con la misma p",
   "m": "0.7",
   "p": [
    "💡 **La idea:** la binomial es repetir un ensayo de Bernoulli **n veces**, de forma **independiente** y con la **misma p**, y contar cuántos éxitos salen. Por ejemplo, responder al azar 20 preguntas de 4 opciones: n = 20 y p = 0,25. De hecho, Bernoulli es una binomial con n = 1.",
    {
     "f": "f(x) = (n sobre x)·pˣ·qⁿ⁻ˣ, con (n sobre x) = n! / [x!·(n − x)!]",
     "fd": "Media μ = n·p; varianza σ² = n·p·q; desviación típica σ = √(npq). Recuerda: 0! = 1 y 1! = 1."
    },
    {
     "ej": {
      "t": "Tres monedas, X → B(3; 0,5) (ejemplo 7.8)",
      "pasos": [
       "P(X = 2) = (3 sobre 2)·0,5²·0,5¹ = 3·0,25·0,5 = 0,375.",
       "P(X ≤ 2) = f(0) + f(1) + f(2) = 0,125 + 0,375 + 0,375 = 0,875.",
       "P(X > 2) = 1 − 0,875 = 0,125.",
       "Además, μ = 3·0,5 = 1,5 y σ² = 3·0,5·0,5 = 0,75: coinciden con lo calculado antes."
      ]
     }
    },
    {
     "graf": {
      "tipo": "barras",
      "x": [
       0,
       1,
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9,
       10
      ],
      "y": [
       0.001,
       0.0098,
       0.0439,
       0.1172,
       0.2051,
       0.2461,
       0.2051,
       0.1172,
       0.0439,
       0.0098,
       0.001
      ],
      "fino": true,
      "val": false,
      "tx": "Número de éxitos",
      "ty": "f(x)",
      "cap": "B(10; 0,5): con p = 0,5 la binomial es simétrica"
     }
    },
    {
     "graf": {
      "tipo": "barras",
      "x": [
       0,
       1,
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9,
       10
      ],
      "y": [
       0.3487,
       0.3874,
       0.1937,
       0.0574,
       0.0112,
       0.0015,
       0.0001,
       0,
       0,
       0,
       0
      ],
      "fino": true,
      "val": false,
      "tx": "Número de éxitos",
      "ty": "f(x)",
      "cap": "B(10; 0,1): con p pequeña es asimétrica positiva"
     }
    },
    "Como las cuentas son pesadas, se usan las tablas del formulario: la **Tabla I** da la **función de probabilidad** f(x) y la **Tabla II**, la **función de distribución** F(x) (acumulada). Ambas llegan hasta **n = 20** y recogen p hasta **0,5**. Por ejemplo, dos éxitos en tres ensayos con p = 0,3 vale 0,1890.",
    {
     "ej": {
      "t": "¿Y si p > 0,5? (ejemplo 7.10)",
      "d": "El 60 % de los pacientes recibe Modificación de Conducta. Si acuden 5, ¿qué probabilidad hay de que 3 la reciban?",
      "pasos": [
       "La tabla no tiene p = 0,6, así que intercambiamos éxito y fracaso.",
       "«3 de 5 la reciben» es lo mismo que «2 de 5 no la reciben», con p = 0,4.",
       "Tabla I, n = 5, x = 2, p = 0,4: 0,3456."
      ]
     }
    },
    "Finalmente, si n > 20, la binomial se aproxima por la normal (tema 8)."
   ],
   "k": [
    "Binomial B(n, p)",
    "μ = np",
    "σ² = npq",
    "Tabla I",
    "Tabla II"
   ],
   "ojo": "Para que sea binomial hacen falta tres cosas: dos resultados posibles, ensayos **independientes** y **p constante**. Las preguntas típicas son: «X → B(n, p), calcula P(X = x) o P(X ≤ x) con la tabla» y «calcula la media np o la varianza npq»."
  },
  {
   "n": "7.5.3",
   "t": "Otras distribuciones discretas",
   "m": "0.7",
   "p": [
    "Existen otros modelos discretos que no se desarrollan: **Poisson** («sucesos raros»: muchos ensayos y p muy pequeña) y **multinomial** (más de dos resultados)."
   ],
   "k": [
    "Poisson"
   ]
  }
 ],
 "examen": [
  "**E(X) y varianza** a partir de una f(x) dada: Σx·f(x) y E(X²) − μ². Aparece casi todos los años.",
  "Reconocer una **función de probabilidad** correcta (todas ≥ 0 y suman 1) o una **función de distribución** correcta (acumulada, no decreciente, acaba en 1).",
  "Obtener f(x) a partir de F(x): **f(xₖ) = F(xₖ) − F(xₖ₋₁)**.",
  "**Bernoulli**: E(X) = p; P(X = 0) = 1 − p.",
  "**Binomial** con las Tablas I y II (responder al azar a un test, porcentaje de la población con una característica)."
 ]
};

window.RESUMENES["datos-8"] = {
 "clave": [
  "En una variable continua **P(X = x) = 0**: la probabilidad es el **área bajo la función de densidad** en un intervalo. F(x) = P(X ≤ x) y P(a ≤ X ≤ b) = F(b) − F(a).",
  "**Normal** N(μ, σ): simétrica (media = mediana = moda), **dos puntos de inflexión** a una σ de la media, **asintótica**. Tipificación: **z = (X − μ)/σ** → N(0, 1).",
  "**Tablas III y IV**: probabilidad **por debajo** de z. Por encima: 1 − tabla. Entre dos: se restan. Percentil: X = μ + z·σ.",
  "**Binomial → normal** si n > 20: μ = np, σ = √(npq) y **corrección por continuidad** (± 0,5).",
  "**χ²** (μ = n, σ² = 2n; nunca negativa, asimétrica positiva), **t de Student** (simétrica, μ = 0) y **F** (asimétrica positiva; **propiedad recíproca**: ₚFₙ₁,ₙ₂ = 1/₁₋ₚFₙ₂,ₙ₁)."
 ],
 "secciones": [
  {
   "n": "8.1",
   "t": "Introducción",
   "h": "Primero los conceptos y después cuatro modelos: normal, χ², t y F",
   "p": [
    "Una variable continua toma **infinitos valores**, así que se describe con un modelo que da la probabilidad de un **intervalo**, no la de un valor concreto. De las cuatro distribuciones del tema, la **normal** es a la que se ajustan muchas variables que medimos (estatura, peso, extraversión, CI); en cambio, **χ², t y F** se derivan de la normal y son sobre todo **instrumentos** de la estadística inferencial. Para todas se usan tablas, sin calcular integrales."
   ]
  },
  {
   "n": "8.2.1",
   "t": "Función de densidad y función de distribución",
   "g": [
    [
     "8.2",
     "Características de las variables aleatorias continuas"
    ]
   ],
   "h": "En una variable continua la probabilidad se mide como un área",
   "m": "0.0",
   "p": [
    "💡 **La idea:** en una variable continua hay infinitos valores, así que la probabilidad de un valor exacto (que alguien mida exactamente 170,000… cm) es **cero**. Por eso, en lugar de dar probabilidad a cada valor, se da a **intervalos**, y esa probabilidad es el **área bajo la curva** de la función de densidad.",
    "La **función de densidad** f(x) cumple dos condiciones: **a)** f(x) ≥ 0 y **b)** el **área total bajo la curva es 1**. Así, P(a ≤ X ≤ b) es el área entre a y b (una integral). Sin embargo, en este curso **no se integra**: se usan tablas, calculadoras o páginas web. Ojo: **f(x) no es una probabilidad**; el área sí lo es.",
    "La **función de distribución** F(x) = P(X ≤ x) se define igual que en las discretas: es la probabilidad acumulada hasta x. Cumple F(x) ≥ 0, **F(−∞) = 0 y F(+∞) = 1**, y **P(a ≤ X ≤ b) = F(b) − F(a)**."
   ],
   "k": [
    "Función de densidad",
    "Área = probabilidad",
    "P(X = x) = 0"
   ]
  },
  {
   "n": "8.2.2",
   "t": "Media y varianza de una variable aleatoria continua",
   "m": "0.0",
   "p": [
    "Además, la media μ = E(X) y la varianza σ² se definen como en las discretas, pero con integrales en lugar de sumatorios.",
    {
     "tabla": {
      "cap": "Tabla 8.1: discretas frente a continuas",
      "cab": [
       "",
       "Discretas",
       "Continuas"
      ],
      "filas": [
       [
        "Probabilidad",
        "De un valor: f(x) = P(X = x)",
        "De un intervalo: área bajo f(x)"
       ],
       [
        "f(x)",
        "Función de probabilidad",
        "Función de densidad"
       ],
       [
        "F(x)",
        "Suma de f hasta x",
        "Área hasta x"
       ],
       [
        "Media",
        "Σ x·f(x)",
        "∫ x·f(x) dx"
       ]
      ]
     }
    }
   ]
  },
  {
   "n": "8.3",
   "t": "La distribución normal",
   "m": "0.2",
   "p": [
    "La **distribución normal** (campana de Gauss o curva normal) fue definida por **De Moivre** al buscar las probabilidades acumuladas de una binomial con n grande. Se escribe **X → N(μ, σ)**. No es una sola curva, sino una **familia**: su forma es más apuntada cuanto **menor es σ**.",
    {
     "sub": [
      "8.3.1",
      "Características y propiedades"
     ],
     "h": "La distribución normal es simétrica, tiene forma de campana y se tipifica con z"
    },
    "💡 **La idea:** muchas variables psicológicas (inteligencia, rasgos de personalidad) siguen esta forma: casi todos en torno a la media y cada vez menos según nos alejamos por los dos lados. Además, como hay una normal distinta para cada μ y σ, todas se reducen a una sola, la **N(0, 1)**, mediante la puntuación típica z.",
    {
     "graf": {
      "tipo": "curva",
      "f": "normal",
      "sombra": [
       [
        -1,
        1
       ]
      ],
      "marcas": [
       {
        "x": -1,
        "t": "μ − σ"
       },
       {
        "x": 1,
        "t": "μ + σ"
       }
      ],
      "textos": [
       {
        "x": 0,
        "t": "68,26 %"
       }
      ],
      "cap": "N(0, 1): los puntos de inflexión están a una desviación típica de la media; entre ellos queda el 68,26 % de los casos"
     }
    },
    "Sus **propiedades**: **1)** es **simétrica** en torno a μ, que coincide con la **mediana y la moda**; **2)** tiene **dos puntos de inflexión** (donde pasa de cóncava a convexa), a una σ de la media; y **3)** es **asintótica** al eje X: va de −∞ a +∞ sin tocarlo.",
    "Además, si a una normal le aplicamos Y = bX + a, **Y sigue siendo normal**, con μᵧ = bμₓ + a y σᵧ = |b|·σₓ. En particular, al **tipificar**, z = (X − μ)/σ sigue una **N(0, 1)**: la **normal tipificada o estandarizada**.",
    {
     "sub": [
      "8.3.2",
      "Utilización de las tablas"
     ],
     "h": "Con las Tablas III y IV se calculan probabilidades y percentiles de la normal"
    },
    "💡 **La idea:** las tablas solo dan una cosa: la probabilidad que queda **por debajo** de cada z. Por tanto, todo lo demás se saca restando: lo de arriba es 1 menos lo de abajo, y lo de en medio es la resta de dos «por debajo». Y si nos dan una probabilidad y piden la puntuación (un percentil), se hace al revés: se busca la probabilidad **dentro** de la tabla.",
    "La Tabla **III** recoge las z **negativas** y la **IV** las **positivas**, de −3,59 a +3,59 de 0,01 en 0,01. La primera columna da la z con un decimal y la primera fila, el segundo decimal. Por ejemplo, P(z ≤ −0,25) = 0,4013 y P(z ≤ 0,25) = 0,5987; y, por simetría, 1 − 0,5987 = 0,4013.",
    {
     "tabla": {
      "cap": "Los tres casos (ejemplos 8.2, 8.3 y 8.4)",
      "cab": [
       "Pregunta",
       "Cómo se calcula",
       "Resultado"
      ],
      "filas": [
       [
        "P(z ≤ −0,25)",
        "Directamente en la tabla",
        0.4013
       ],
       [
        "P(z > 0,50)",
        "1 − P(z ≤ 0,50) = 1 − 0,6915",
        0.3085
       ],
       [
        "P(−0,25 ≤ z ≤ 0,50)",
        "0,6915 − 0,4013",
        0.2902
       ]
      ]
     }
    },
    {
     "graf": {
      "tipo": "curva",
      "f": "normal",
      "sombra": [
       [
        -0.25,
        0.5
       ]
      ],
      "marcas": [
       {
        "x": -0.25,
        "t": "−0,25"
       },
       {
        "x": 0.5,
        "t": "0,5"
       }
      ],
      "textos": [
       {
        "x": 0.12,
        "y": 0.2,
        "t": "0,2902"
       }
      ],
      "cap": "P(−0,25 ≤ z ≤ 0,50) = 0,6915 − 0,4013 = 0,2902"
     }
    },
    {
     "tabla": {
      "cap": "Valores de z que conviene saber de memoria",
      "cab": [
       "% central",
       "z",
       "Deja por debajo"
      ],
      "filas": [
       [
        "60 %",
        "±0,84",
        "0,20 y 0,80"
       ],
       [
        "68,26 %",
        "±1",
        "0,1587 y 0,8413"
       ],
       [
        "90 %",
        "±1,64",
        "0,05 y 0,95"
       ],
       [
        "95 %",
        "±1,96",
        "0,025 y 0,975"
       ],
       [
        "99 %",
        "±2,58",
        "0,005 y 0,995"
       ]
      ]
     }
    },
    {
     "sub": [
      "8.3.3",
      "Histograma y distribución normal"
     ],
     "h": "Del histograma a la campana: por qué podemos usar las tablas con datos reales"
    },
    "Si en el **histograma** de una muestra hacemos los intervalos cada vez más pequeños y dibujamos el **polígono de frecuencias**, llegamos a una curva parecida a la normal: la mayoría de los casos queda en torno a la media y la frecuencia disminuye al alejarse por los dos lados. Por eso, si una variable se distribuye normalmente, sus **puntuaciones directas** se pasan a **típicas**, z = (Xᵢ − X̄)/Sₓ, y se usan las Tablas III y IV igual que antes.",
    {
     "ej": {
      "t": "Notas de 500 niños, N(6, 2): ¿cuántos no llegan a 5? (ejemplo 8.5)",
      "pasos": [
       "Tipificamos: z = (5 − 6)/2 = −0,5.",
       "Tabla III: P(z ≤ −0,5) = 0,3085.",
       "0,3085·500 = 154,25 → 154 niños."
      ]
     }
    },
    {
     "ej": {
      "t": "Percentil 75 de la misma distribución (ejemplo 8.6)",
      "pasos": [
       "Buscamos 0,75 dentro de la tabla; la más próxima es 0,7486, que corresponde a z = 0,67.",
       "Despejamos: P₇₅ = μ + z·σ = 6 + 0,67·2 = 7,34."
      ]
     }
    },
    {
     "ej": {
      "t": "Media y σ a partir de un porcentaje (ejemplo 8.7)",
      "d": "Peso de 1000 niños, normal, con CV = 10. El 84,13 % no supera los 33 kg.",
      "pasos": [
       "0,8413 en la tabla → z = 1. Por tanto, 1 = (33 − X̄)/S, es decir, S = 33 − X̄.",
       "CV = S/X̄·100 = 10 → S = 0,1·X̄.",
       "Igualando: 0,1·X̄ = 33 − X̄ → X̄ = 30 y S = 3."
      ]
     }
    },
    {
     "sub": [
      "8.3.4",
      "Aproximación de la binomial a la normal"
     ],
     "h": "Con n grande, la binomial se aproxima por la normal con corrección por continuidad"
    },
    "💡 **La idea:** las tablas de la binomial solo llegan a n = 20. Sin embargo, cuando n es grande la binomial tiene forma de campana, así que podemos usar la normal con μ = np y σ = √(npq). Ahora bien, como la binomial es discreta y la normal continua, cada valor entero se convierte en un intervalo de ± 0,5: es la **corrección por continuidad**.",
    {
     "f": "P(X = x) ≈ P[(x − 0,5 − np)/√(npq) ≤ z ≤ (x + 0,5 − np)/√(npq)]",
     "fd": "La aproximación mejora cuanto mayor es n y cuanto más se acerca p a 0,5."
    },
    {
     "ej": {
      "t": "20 monedas: ¿P(12 caras)? (ejemplo 8.8)",
      "pasos": [
       "Con la Tabla I (n = 20, x = 12, p = 0,5): 0,1201.",
       "Con la normal: μ = 20·0,5 = 10; σ = √(20·0,5·0,5) = 2,24.",
       "P(11,5 ≤ X ≤ 12,5) = P(0,67 ≤ z ≤ 1,12) = 0,8686 − 0,7486 = 0,12.",
       "Por tanto, la aproximación es muy buena."
      ]
     }
    },
    {
     "ej": {
      "t": "Examen PIR al azar (ejemplo 8.9)",
      "d": "40 preguntas de 5 opciones respondidas al azar: p = 0,2.",
      "pasos": [
       "μ = 40·0,2 = 8; σ = √(40·0,2·0,8) = 2,53.",
       "Entre 10 y 12 aciertos: P(9,5 ≤ X ≤ 12,5) = P(0,59 ≤ z ≤ 1,78) = 0,9625 − 0,7224 = 0,2401.",
       "Más de 10: P(X > 10,5) = P(z > 0,99) = 1 − 0,8389 = 0,1611."
      ]
     }
    }
   ],
   "k": [
    "Campana de Gauss",
    "De Moivre",
    "Puntos de inflexión",
    "Asintótica",
    "N(0, 1)",
    "Tabla III",
    "Tabla IV",
    "Tipificar",
    "Percentil",
    "1,96",
    "Aproximación a la normal",
    "Corrección por continuidad",
    "μ = np",
    "σ = √(npq)"
   ],
   "ojo": "Pregunta de teoría: «¿cuántos puntos de inflexión tiene la normal tipificada?» → **dos** (en z = −1 y z = +1). · Si piden «cuántos sujetos», se multiplica la probabilidad por N y se redondea. Si piden «por encima», no olvides el **1 −**."
  },
  {
   "n": "8.4",
   "t": "La distribución χ² de Pearson",
   "h": "La χ² es la suma de normales tipificadas al cuadrado: nunca es negativa",
   "m": "0.4",
   "p": [
    "💡 **La idea:** si elevamos al cuadrado n puntuaciones z independientes y las sumamos, obtenemos una variable que **nunca es negativa** y que, con pocos grados de libertad, está muy cargada hacia la izquierda (asimétrica positiva). Además, a más grados de libertad, más se parece a la normal.",
    "Si X₁…Xₙ son n variables **N(0, 1) independientes**, X = X₁² + … + Xₙ² sigue una **χ² con n grados de libertad** (χ²ₙ). Sus parámetros: **μ = n** y **σ² = 2n**. Los grados de libertad indican que cada una de las n variables puede tomar cualquier valor, sean cuales sean los de las n − 1 restantes.",
    {
     "graf": {
      "tipo": "curva",
      "f": "chi2",
      "gl": 5,
      "hasta": 18,
      "sombra": [
       [
        11.07,
        18
       ]
      ],
      "marcas": [
       {
        "x": 11.07,
        "t": "11,07"
       }
      ],
      "textos": [
       {
        "x": 14,
        "y": 0.035,
        "t": "0,05"
       }
      ],
      "cap": "χ² con 5 gl: el valor 11,07 deja por debajo 0,95 (es el percentil 95) y por encima 0,05"
     }
    },
    "**Propiedades**: nunca adopta valores menores que 0; es **asimétrica positiva**, pero al aumentar los gl se aproxima a la normal; y con **n > 30** se aproxima a **N(n, √(2n))**. Se usa sobre todo en **pruebas de bondad de ajuste**.",
    "La **Tabla V** tiene las probabilidades en la primera fila, los gl en la primera columna y los valores de χ² dentro. Por ejemplo, con 5 gl, **P(X ≤ 11,07) = 0,95**, lo que se escribe ₀,₉₅χ²₅ = 11,07; y, por tanto, P(X ≥ 11,07) = 1 − 0,95 = 0,05."
   ],
   "k": [
    "χ²ₙ",
    "μ = n",
    "σ² = 2n",
    "Asimétrica positiva",
    "Tabla V"
   ]
  },
  {
   "n": "8.5",
   "t": "La distribución t de Student",
   "h": "La t de Student es simétrica como la normal, pero con colas más anchas",
   "m": "0.5",
   "p": [
    "💡 **La idea:** la t se parece mucho a la N(0, 1), aunque es algo **menos apuntada** y con colas más gruesas, sobre todo con pocos grados de libertad. Por eso se usa cuando no conocemos σ y la estimamos con la muestra (temas 9 y 10). Además, con muchos gl es prácticamente una normal.",
    "Si X → N(0, 1) e Y → χ²ₙ son independientes, **T = X / √(Y/n)** sigue una **t con n grados de libertad**. Sus parámetros: **μ = 0** y **σ² = n/(n − 2)**. Su nombre se debe a **Gosset**, que publicaba con el seudónimo «**Student**».",
    {
     "graf": {
      "tipo": "curva",
      "f": "t",
      "gl": 2,
      "desde": -4,
      "hasta": 4,
      "sombra": [
       [
        -4,
        -2.92
       ],
       [
        2.92,
        4
       ]
      ],
      "cap": "t con 2 gl: simétrica en torno a 0, pero menos apuntada que la normal y con colas más anchas"
     }
    },
    "**Características**: simétrica con μ = 0; toma cualquier valor entre −∞ y +∞; al aumentar los gl se aproxima a la normal; y es asintótica. La **Tabla VI** solo da valores **positivos**; los negativos se sacan por simetría.",
    {
     "ej": {
      "t": "X → t₅ (ejemplo 8.10)",
      "pasos": [
       "P(X ≤ 2,015): en la fila de 5 gl, 2,015 está en la columna 0,95 → 0,95.",
       "P(X > 0,920) = 1 − 0,80 = 0,20.",
       "P(X ≤ −2,571) = P(X ≥ 2,571) = 1 − 0,975 = 0,025."
      ]
     }
    }
   ],
   "k": [
    "t de Student",
    "Gosset",
    "μ = 0",
    "Tabla VI",
    "Simetría"
   ]
  },
  {
   "n": "8.6",
   "t": "La distribución F de Fisher-Snedecor",
   "h": "La F de Fisher-Snedecor es un cociente de dos χ² y se usa en el análisis de varianza",
   "m": "0.6",
   "p": [
    "💡 **La idea:** la F compara dos varianzas (dos χ² divididas por sus gl), así que, como la χ², **nunca es negativa** y es **asimétrica positiva**. Lo más preguntado es su **propiedad recíproca**, que sirve para sacar los percentiles bajos que la tabla no trae.",
    "Si X₁ y X₂ son χ² independientes con n₁ y n₂ gl, **F = (X₁/n₁)/(X₂/n₂)** sigue una **F con n₁ gl en el numerador y n₂ en el denominador** (Fₙ₁,ₙ₂). Su media es n₂/(n₂ − 2) (para n₂ > 2). Se usa sobre todo en el **contraste de hipótesis** (análisis de varianza).",
    {
     "f": "Propiedad recíproca: ₚFₙ₁,ₙ₂ = 1 / ₁₋ₚFₙ₂,ₙ₁",
     "fd": "Es decir, el percentil p de una F se obtiene invirtiendo el percentil 1 − p de la F con los grados de libertad **intercambiados**."
    },
    {
     "ej": {
      "t": "X → F₅,₁₀ (ejemplo 8.11)",
      "pasos": [
       "P(X ≤ 3,326): en la Tabla VII (5 y 10 gl), 3,326 está en la columna 0,95. Por tanto, 3,326 es el percentil 95.",
       "Percentil 5: la tabla no lo trae, así que usamos la recíproca: ₀,₀₅F₅,₁₀ = 1/₀,₉₅F₁₀,₅.",
       "En la tabla, ₀,₉₅F₁₀,₅ = 4,735. Por tanto, ₀,₀₅F₅,₁₀ = 1/4,735 = 0,211."
      ]
     }
    },
    {
     "graf": {
      "tipo": "curva",
      "f": "F",
      "gl": 5,
      "gl2": 10,
      "hasta": 5,
      "sombra": [
       [
        0,
        0.211
       ],
       [
        3.326,
        5
       ]
      ],
      "marcas": [
       {
        "x": 0.211,
        "t": "0,211"
       },
       {
        "x": 3.326,
        "t": "3,326"
       }
      ],
      "cap": "F₅,₁₀: 0,211 es el percentil 5 y 3,326 el percentil 95 (sombreado, el 5 % de cada cola)"
     }
    },
    "La **Tabla VII** solo recoge las probabilidades 0,90; 0,95; 0,975; 0,99 y 0,995. Por último, conviene recordar el hilo del tema: la χ² se define a partir de normales, la t a partir de una normal y una χ², y la F a partir de dos χ²; por eso todas acaban convergiendo en la normal."
   ],
   "k": [
    "F de Fisher-Snedecor",
    "Propiedad recíproca",
    "Tabla VII",
    "Análisis de varianza"
   ],
   "ojo": "En el examen: «¿qué valor de F con 8 y 20 gl deja el 10 % por debajo?» → 1/₀,₉₀F₂₀,₈ (invierte el percentil y también el orden de los gl)."
  }
 ],
 "examen": [
  "**Normal**: tipificar, mirar la tabla y, si piden «cuántos», multiplicar por N. También **percentiles** (X = μ + zσ) y despejar μ o σ a partir de un porcentaje.",
  "Leer las tablas de **χ²** (Tabla V), **t** (Tabla VI, negativos por simetría) y **F** (Tabla VII, percentiles bajos con la **propiedad recíproca**). Casi todos los años cae al menos una.",
  "Teoría: la normal tiene **dos puntos de inflexión**; media = mediana = moda; la F y la χ² son **asimétricas positivas** y nunca negativas; la t es simétrica.",
  "**Aproximación de la binomial** con **corrección por continuidad** (± 0,5)."
 ]
};

window.RESUMENES["datos-9"] = {
 "clave": [
  "**Población** (parámetros, constantes), **censo** (todos), **muestra** (estadísticos, variables aleatorias) y **muestreo** (reglas para extraer muestras representativas).",
  "**Probabilístico**: aleatorio **simple**, **sistemático** (k = N/n), **estratificado** (afijación simple o proporcional) y por **conglomerados**. **No probabilístico**: **cuotas**, **opinático**, **incidental** y **bola de nieve**.",
  "**Distribución muestral**: distribución de un estadístico en todas las muestras posibles del mismo tamaño. Su desviación típica es el **error típico**.",
  "**Media**: E(X̄) = μ; **σ_X̄ = σ/√n**. Normal con σ conocida → z; σ desconocida → **t con n − 1 gl** y Sₙ₋₁/√n. **Teorema del Límite Central**: con n ≥ 30, normal sea cual sea X.",
  "**Proporción**: E(P) = π; **σ_P = √[π(1 − π)/n]**. **Varianza**: (n − 1)S²ₙ₋₁/σ² → χ²ₙ₋₁."
 ],
 "secciones": [
  {
   "n": "9.1",
   "t": "Introducción",
   "m": "0.0",
   "p": [
    "💡 **La idea:** preguntar a todos es caro, lento o imposible. Por eso se elige una parte (la muestra) de forma que se parezca a la población; así, lo que concluyamos en la muestra se podrá **generalizar**. El muestreo es precisamente el conjunto de reglas para elegir bien esa parte."
   ]
  },
  {
   "n": "9.2",
   "t": "Muestreo",
   "m": "0.1",
   "p": [
    {
     "sub": [
      "9.2.1",
      "Conceptos básicos en el muestreo"
     ]
    },
    "Una **población** es «una colección, finita o infinita, de elementos que comparten ciertas características comunes». Sus índices son **parámetros** y son **constantes**. Si se estudian todos sus elementos se hace un **censo**. Una **muestra** es una parte de la población, y es **representativa** cuando reúne sus mismas características. Sus índices son **estadísticos** y, a diferencia de los parámetros, son **variables aleatorias**, porque cambian de una muestra a otra.",
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "Población → parámetros",
       "l": [
        "Todos los elementos",
        "Sus índices son **constantes**"
       ]
      },
      {
       "c": "#0f8f6e",
       "t": "Muestra → estadísticos",
       "l": [
        "Una parte **representativa**",
        "Sus índices son **variables** (cambian de muestra en muestra)"
       ]
      }
     ]
    },
    "El **muestreo** es «el conjunto de procedimientos y reglas que permiten extraer muestras de poblaciones garantizando su representatividad». Sus pasos son: **a)** definir los casos; **b)** delimitar la población; **c)** elegir el método de selección; **d)** calcular el tamaño de la muestra (tema 10); **e)** aplicar el procedimiento; y **f)** obtener la muestra. Por otro lado, generalizar siempre supone un error, que se controla con el **error máximo** y el **nivel de confianza** (tema 10).",
    {
     "pasos": [
      "Definir los **casos**",
      "Delimitar la **población**",
      "Elegir el **método** de selección",
      "Calcular el **tamaño** (tema 10)",
      "**Aplicar** el procedimiento",
      "Obtener la **muestra**"
     ]
    },
    {
     "sub": [
      "9.2.2",
      "Tipos de muestreo"
     ]
    },
    {
     "sub": [
      "9.2.2.1",
      "Métodos de muestreo probabilístico"
     ],
     "h": "En el muestreo probabilístico se conoce la probabilidad de cada elemento de salir elegido"
    },
    "💡 **La idea:** si el azar decide quién entra en la muestra, podemos calcular el error y generalizar. Por eso los métodos probabilísticos son los que permiten la **inferencia**. Además, exigen un **marco muestral** (el listado de la población).",
    "**Aleatorio simple**: todos los elementos tienen la **misma probabilidad** de ser elegidos y todas las muestras son **equiprobables**. **Con reposición**, el elemento vuelve a la población, de modo que hay Nⁿ muestras posibles y las extracciones son **independientes**; **sin reposición**, no vuelve y las extracciones no son independientes (aunque, si N es mucho mayor que n, la diferencia es despreciable). Sin embargo, tiene poca utilidad práctica con poblaciones muy grandes.",
    "**Sistemático**: con la población ordenada, se calcula el intervalo **k = N/n**, se elige al azar un número entre 1 y k y, a partir de él, se toma un elemento cada k. Su riesgo son las **periodicidades** de la lista.",
    {
     "ej": {
      "t": "Muestreo sistemático (ejercicio 9.6-9.8 del manual)",
      "d": "Un profesor quiere encuestar a 25 de sus 225 alumnos, que tiene en una lista alfabética.",
      "pasos": [
       "Intervalo: k = 225/25 = 9.",
       "Se elige al azar el primero entre 1 y 9, por ejemplo el 3.",
       "Después, de 9 en 9: 3, 12, 21, 30, 39…"
      ]
     }
    },
    "**Estratificado**: se usa cuando la población tiene grupos (**estratos**) **homogéneos por dentro y heterogéneos entre sí** (profesión, sexo, municipio). Se muestrea dentro de cada estrato, que funciona de forma independiente. El reparto de la muestra entre estratos se llama **afijación**: **simple** (el mismo número en cada estrato) o **proporcional** (según el peso de cada estrato).",
    {
     "ej": {
      "t": "Afijación proporcional (ejemplo 9.3)",
      "d": "Muestra de 600 de 10 000 niños: 6000 en colegios públicos, 3000 en concertados y 1000 en privados.",
      "tabla": {
       "cab": [
        "Estrato",
        "Proporción",
        "Afijación proporcional",
        "Afijación simple"
       ],
       "filas": [
        [
         "Públicos",
         "6000/10000 = 0,60",
         360,
         200
        ],
        [
         "Concertados",
         0.3,
         180,
         200
        ],
        [
         "Privados",
         0.1,
         60,
         200
        ]
       ],
       "pie": [
        "Total",
        1,
        600,
        600
       ]
      }
     }
    },
    "**Por conglomerados**: la unidad que se sortea no es la persona, sino un **grupo** (aulas, departamentos, áreas sanitarias), y se estudia a todos sus miembros. Si dentro de los conglomerados se vuelve a muestrear, es **bietápico** o **polietápico**; y si los conglomerados son zonas geográficas, **por áreas**. Por ejemplo, de 24 carreras de un Centro Asociado (25 alumnos cada una) se sortean 7 y se encuesta a sus 175 alumnos.",
    {
     "sub": [
      "9.2.2.2",
      "Métodos de muestreo no probabilístico"
     ],
     "h": "El muestreo no probabilístico no garantiza la representatividad"
    },
    "💡 **La idea:** a veces no hay listado o sale demasiado caro, así que se elige a la gente con otros criterios. En ese caso, no sabemos la probabilidad de cada uno de salir elegido y, por tanto, **no se puede generalizar** más allá de la propia muestra.",
    {
     "tabla": {
      "cap": "Métodos no probabilísticos",
      "cab": [
       "Método",
       "Cómo se elige",
       "Ejemplo"
      ],
      "filas": [
       [
        "Por cuotas (accidental)",
        "Se fijan cuotas (cuántos de cada tipo) y se eligen los primeros que las cumplen. Se parece al estratificado, pero sin azar",
        "Encuestas de opinión"
       ],
       [
        "Opinático o intencional",
        "Se incluyen deliberadamente grupos supuestamente típicos",
        "Sondear Ohio para prever las elecciones de EE. UU."
       ],
       [
        "Casual o incidental",
        "Los individuos a los que se tiene fácil acceso",
        "Un profesor que usa a sus propios alumnos; medir a los primeros que pasan por un parque"
       ],
       [
        "Bola de nieve",
        "Cada participante lleva a otros",
        "Poblaciones marginales o difíciles de localizar"
       ]
      ]
     }
    }
   ],
   "k": [
    "Población",
    "Censo",
    "Muestra representativa",
    "Parámetro constante",
    "Estadístico variable",
    "Aleatorio simple",
    "Sistemático",
    "Estratificado",
    "Afijación",
    "Conglomerados",
    "Cuotas",
    "Opinático",
    "Incidental",
    "Bola de nieve"
   ],
   "ojo": "Diferencia clave: en el **estratificado** se elige gente de **todos** los estratos; en el de **conglomerados** se eligen **algunos** grupos enteros. «Garantizar que haya representantes de todos los tipos de trabajadores» → estratificado."
  },
  {
   "n": "9.3",
   "t": "Distribución muestral de un estadístico",
   "h": "La distribución muestral recoge todos los valores que toma un estadístico de muestra en muestra",
   "m": "0.3",
   "p": [
    "💡 **La idea:** si sacamos muchas muestras del mismo tamaño, cada una dará una media algo distinta. Esa colección de medias tiene, a su vez, su propia distribución: la **distribución muestral** de la media. Gracias a ella sabremos cuánto suele equivocarse una muestra, y eso es la base de los temas 9 y 10.",
    "La **distribución muestral de un estadístico** es la distribución de probabilidad de todos los valores que puede tomar ese estadístico en todas las muestras posibles del mismo tamaño extraídas de una población. Su desviación típica se llama **error típico**.",
    {
     "ej": {
      "t": "Población {2, 4, 6} y muestras de tamaño 2 con reposición (ejemplos 9.5 y 9.13)",
      "d": "μ = 4 y σ² = 2,67. Hay 3² = 9 muestras posibles.",
      "tabla": {
       "cab": [
        "Muestra",
        "2;2",
        "2;4",
        "2;6",
        "4;2",
        "4;4",
        "4;6",
        "6;2",
        "6;4",
        "6;6"
       ],
       "filas": [
        [
         "X̄",
         2,
         3,
         4,
         3,
         4,
         5,
         4,
         5,
         6
        ]
       ]
      },
      "pasos": [
       "Distribución muestral de la media: X̄ = 2 (1/9), 3 (2/9), 4 (3/9), 5 (2/9), 6 (1/9).",
       "Su media es E(X̄) = 4 = μ: la media muestral acierta «en promedio».",
       "Su varianza es σ²/n = 2,67/2 = 1,33, y el error típico, √1,33 = 1,15: las medias varían menos que los datos sueltos."
      ]
     }
    },
    {
     "graf": {
      "tipo": "barras",
      "x": [
       2,
       3,
       4,
       5,
       6
      ],
      "y": [
       0.1111,
       0.2222,
       0.3333,
       0.2222,
       0.1111
      ],
      "tx": "Media de la muestra (X̄)",
      "ty": "Probabilidad",
      "cap": "Distribución muestral de la media: aunque la población {2, 4, 6} es plana, las medias se concentran en torno a μ = 4"
     }
    }
   ],
   "k": [
    "Distribución muestral",
    "Error típico"
   ]
  },
  {
   "n": "9.4",
   "t": "Distribución muestral del estadístico media",
   "h": "La media muestral se centra en μ y su error típico es σ/√n",
   "m": "0.4",
   "p": [
    "💡 **La idea:** las medias de las muestras se reparten alrededor de la media real μ, y lo hacen con una dispersión **σ/√n**: cuanto mayor es la muestra, más se parecen todas las medias a μ. Ahora bien, la forma de esa distribución depende de tres casos: si X es normal y conocemos σ, si X es normal y no conocemos σ, o si no sabemos si X es normal.",
    {
     "f": "E(X̄) = μ        σ_X̄ = σ/√n",
     "fd": "Población finita y muestreo sin reposición: σ_X̄ = (σ/√n)·√[(N − n)/(N − 1)]."
    },
    {
     "tabla": {
      "cap": "Los tres casos de la distribución muestral de la media",
      "cab": [
       "Caso",
       "Distribución de X̄",
       "Tipificación"
      ],
      "filas": [
       [
        "X normal y σ conocida",
        "N(μ, σ/√n)",
        "z = (X̄ − μ)/(σ/√n)"
       ],
       [
        "X normal y σ desconocida",
        "t de Student con n − 1 gl",
        "T = (X̄ − μ)/(Sₙ₋₁/√n)"
       ],
       [
        "X de forma desconocida, n ≥ 30 (TLC)",
        "≈ N(μ, σ/√n)",
        "z (con Sₙ₋₁ si no se conoce σ)"
       ]
      ]
     }
    },
    {
     "sub": [
      "9.4.1",
      "Distribución normal de la variable X con varianza poblacional conocida"
     ]
    },
    {
     "ej": {
      "t": "Inteligencia N(180, 9) en muestras de 16 (ejemplo 9.8)",
      "pasos": [
       "Error típico: σ/√n = 9/√16 = 2,25.",
       "P(X̄ < 176) = P[z < (176 − 180)/2,25] = P(z < −1,78) ≈ 0,038.",
       "Con muestras más grandes la probabilidad baja: con n = 40, P(z < −2,81) = 0,0025. Es decir, con más n es más difícil que la media se aleje de μ."
      ]
     }
    },
    {
     "sub": [
      "9.4.2",
      "Distribución normal de la variable X con varianza poblacional desconocida"
     ]
    },
    {
     "ej": {
      "t": "σ desconocida: tiempo de reacción (ejemplo 9.9)",
      "d": "μ = 410 ms, n = 50 y Sₙ₋₁ = 40.",
      "pasos": [
       "Error típico estimado: 40/√50 = 5,65.",
       "T = (400 − 410)/5,65 = −1,77, con 49 gl (se toma 50 en la tabla).",
       "P(X̄ ≥ 400) = 1 − 0,05 = 0,95."
      ]
     }
    },
    {
     "sub": [
      "9.4.3",
      "La variable X no se distribuye normalmente"
     ]
    },
    "El **Teorema del Límite Central** dice que, si n es suficientemente grande (**n ≥ 30**), la distribución muestral de la media se aproxima a la **N(μ, σ/√n)**, **independientemente de la distribución de X**. Por ejemplo, con μ = 40 y σ = 4, para n = 48 la media se distribuye ≈ N(40; 0,577); en cambio, con n = 25 solo podemos decir que su media es 40 y su error típico 0,8, pero no que sea normal."
   ],
   "k": [
    "E(X̄) = μ",
    "σ/√n",
    "t con n − 1 gl",
    "Teorema del Límite Central",
    "Factor de corrección"
   ],
   "ojo": "El error típico es **inversamente proporcional** a √n: para reducirlo a la mitad hay que **cuadruplicar** la muestra. Y la varianza de la distribución muestral es σ²/n (por ejemplo, 20²/100 = 4)."
  },
  {
   "n": "9.5",
   "t": "Distribución muestral del estadístico proporción",
   "h": "La proporción muestral se centra en π y su error típico es √[π(1 − π)/n]",
   "m": "0.5",
   "p": [
    "💡 **La idea:** cuando la variable es «sí/no» (fuma o no fuma), el estadístico es la **proporción** de «sí» en la muestra. Igual que con la media, las proporciones de muestra en muestra se reparten alrededor de la proporción real π; con muestras pequeñas se usa la binomial y con muestras grandes, la normal.",
    {
     "f": "E(P) = π        σ_P = √[π(1 − π)/n]",
     "fd": "Muestras pequeñas (n < 30): binomial. Muestras grandes (n ≥ 30, o nπ ≥ 5 y n(1 − π) ≥ 5): P → N(π, √[π(1 − π)/n]) y z = (P − π)/σ_P."
    },
    {
     "sub": [
      "9.5.1",
      "Distribución muestral de P para muestras pequeñas"
     ]
    },
    {
     "ej": {
      "t": "Juego de 5 cartulinas respondido al azar por 15 niños (ejemplo 9.11)",
      "pasos": [
       "Muestra pequeña: binomial con n = 15 y p = 1/5 = 0,20.",
       "Ningún acierto: P(X = 0) = 0,0352 (Tabla I).",
       "Más del 20 % de aciertos (más de 3): 1 − P(X ≤ 3) = 1 − 0,6482 = 0,3518 (Tabla II)."
      ]
     }
    },
    {
     "sub": [
      "9.5.2",
      "Distribución muestral de P para muestras suficientemente grandes"
     ]
    },
    {
     "ej": {
      "t": "El 85 % de los estudiantes de la UNED no fuma (ejemplo 9.12)",
      "d": "Muestra de 200. ¿Probabilidad de que menos del 80 % de la muestra no fume?",
      "pasos": [
       "Error típico: √(0,85·0,15/200) = 0,0252.",
       "z = (0,80 − 0,85)/0,0252 = −1,98.",
       "P(z ≤ −1,98) = 0,0239."
      ]
     }
    }
   ],
   "k": [
    "E(P) = π",
    "Error típico de la proporción"
   ]
  },
  {
   "n": "9.6",
   "t": "Distribución muestral del estadístico varianza",
   "h": "La varianza muestral se estudia con la χ²",
   "m": "0.6",
   "p": [
    "💡 **La idea:** si la variable es normal, las varianzas de las muestras (multiplicadas y divididas convenientemente) siguen una χ² con n − 1 grados de libertad. Además, esto demuestra algo importante para el tema 10: la cuasivarianza acierta en promedio con σ², y la varianza no.",
    {
     "f": "nS²/σ² y (n − 1)S²ₙ₋₁/σ² → χ²ₙ₋₁",
     "fd": "E(S²) = σ²·(n − 1)/n (sesgada); E(S²ₙ₋₁) = σ² (insesgada)."
    },
    {
     "ej": {
      "t": "Urna {2, 4, 6}, muestras de 2 (ejemplo 9.13)",
      "pasos": [
       "Las 9 varianzas posibles dan E(S²) = 12/9 = 1,33, que no es σ² = 2,67.",
       "Las cuasivarianzas dan E(S²ₙ₋₁) = 24/9 = 2,67 = σ².",
       "Por tanto, la cuasivarianza es el estimador insesgado de σ²."
      ]
     }
    },
    "Con muestras grandes (**n > 100**), estas variables se aproximan a la normal y se tipifican con z = [(n − 1)S²ₙ₋₁/σ² − (n − 1)]/√[2(n − 1)]. Por ejemplo, con σ = 3 y n = 120, P(6 ≤ S²ₙ₋₁ ≤ 8) = P(−2,56 ≤ z ≤ −0,86) = 0,1897."
   ],
   "k": [
    "χ²ₙ₋₁",
    "Varianza sesgada",
    "Cuasivarianza insesgada"
   ]
  }
 ],
 "examen": [
  "Identificar el **tipo de muestreo** en un caso (estratificado vs conglomerados; incidental, cuotas…) y si es **probabilístico** o no. Cae casi siempre.",
  "**Error típico de la media** σ/√n (o Sₙ₋₁/√n) y de la **proporción** √[π(1 − π)/n].",
  "Probabilidades de la **media muestral** tipificando con σ/√n.",
  "Teoría: definición de **distribución muestral** y del **Teorema del Límite Central**.",
  "Las preguntas de intervalos de confianza y tamaño muestral están en el tema 10."
 ]
};

window.RESUMENES["datos-10"] = {
 "clave": [
  "**Estimación** (de la muestra a la población) y **contraste de hipótesis** (se afirma algo de la población y se contrasta). Estimación **puntual** (un valor) o **por intervalos** (rango con un nivel de confianza).",
  "Buen estimador: **insesgado** E(θ̂) = θ, **eficiente** (menor varianza), **consistente** y **suficiente**. La **cuasivarianza** es insesgada; la varianza, sesgada pero más eficiente.",
  "**IC = estimador ± Eₘₐₓ**. Media con σ: X̄ ± z·σ/√n. Media sin σ: X̄ ± t·Sₙ₋₁/√n. Proporción: P ± z·√[P(1 − P)/n].",
  "**A más confianza, más amplitud y menos precisión.** A más n, menos amplitud. Nivel de confianza: el (1 − α)·100 % de los intervalos contendría el parámetro.",
  "**Tamaño muestral**: media n = z²σ²/E²; proporción n = z²P(1 − P)/E² (con P = 0,5 si no se conoce). Se redondea **siempre hacia arriba**."
 ],
 "secciones": [
  {
   "n": "10.1",
   "t": "Introducción",
   "h": "La inferencia generaliza de la muestra a la población con un riesgo de error medible",
   "m": "0.0",
   "p": [
    "💡 **La idea:** todo lo anterior (probabilidad, distribuciones, muestreo) servía para llegar aquí: usar una muestra para decir algo de la población **y saber cuánto nos podemos equivocar**. Para ello, la estadística paramétrica tiene dos herramientas: la **estimación** (¿cuánto vale el parámetro?) y el **contraste de hipótesis** (¿es cierto lo que suponemos del parámetro?). Este tema trata solo la primera.",
    "La **inferencia estadística** es un conjunto de métodos y técnicas que permiten inducir, a partir de la información de la muestra, cómo se comportan las variables en la población, asumiendo un riesgo de error evaluable en probabilidad: va **de lo particular a lo general**. Tiene dos ramas: la **paramétrica** (distribución conocida en la población, muestreo aleatorio simple y datos al menos de intervalo) y la **no paramétrica** (la distribución no se ajusta a ninguna conocida o los datos están en una escala inferior a la de intervalo).",
    "En la **estimación de parámetros** se parte de los datos de la muestra para responder una pregunta sobre la población; en cambio, en el **contraste de hipótesis** se hace una afirmación sobre la población y luego se comprueba con la muestra. Además, hay **cuatro tipos de estimación**: **puntual**, **por intervalos**, **bayesiana** (los parámetros son variables aleatorias con una distribución a priori que los datos transforman en a posteriori) y **bootstrap** (remuestreo de la propia muestra con ordenador). Solo se estudian las dos primeras.",
    {
     "vs": [
      {
       "c": "#2b6fd6",
       "t": "Estimación de parámetros",
       "l": [
        "Se parte de la **muestra**",
        "¿Cuánto vale el parámetro?",
        "Este tema"
       ]
      },
      {
       "c": "#7a4fc4",
       "t": "Contraste de hipótesis",
       "l": [
        "Se parte de una **afirmación** sobre la población",
        "Se comprueba con la muestra"
       ]
      }
     ]
    }
   ],
   "k": [
    "Inferencia",
    "Paramétrica",
    "No paramétrica",
    "Estimación",
    "Contraste de hipótesis",
    "Bayesiana",
    "Bootstrap"
   ]
  },
  {
   "n": "10.2.1",
   "t": "Propiedades de los estimadores",
   "g": [
    [
     "10.2",
     "Estimación de parámetros"
    ]
   ],
   "h": "Un buen estimador es insesgado, eficiente, consistente y suficiente",
   "m": "0.2",
   "p": [
    "💡 **La idea:** no cualquier estadístico sirve para estimar un parámetro. Un buen estimador debe **acertar en promedio** (insesgado), **variar poco** de muestra en muestra (eficiente), **mejorar con más datos** (consistente) y **usar toda la información** (suficiente).",
    "**Carencia de sesgo**: θ̂ es **insesgado** si **E(θ̂) = θ**, es decir, si la media de su distribución muestral coincide con el parámetro. La **media** (E(X̄) = μ) y la **proporción** (E(P) = π) son insesgadas. En cambio, la **varianza** es **sesgada**, porque E(S²) = σ²·(n − 1)/n; por eso, para estimar σ² se prefiere la **cuasivarianza**, que sí es insesgada: E(S²ₙ₋₁) = σ².",
    "**Eficiencia**: entre dos estimadores insesgados del mismo parámetro, es más eficiente el que tiene **menor varianza** (menor error típico). La **eficiencia relativa** ER = σ²θ̂₁/σ²θ̂₂: si ER = 1 son igual de eficientes; si **ER > 1**, es más eficiente el del **denominador**; y si ER < 1, el del numerador. Por ejemplo, la mediana tiene error típico 1,253·σ/√n, así que **la media es más eficiente que la mediana**. Asimismo, **la varianza es más eficiente que la cuasivarianza** (aunque esta sea insesgada).",
    "**Consistencia**: a medida que n crece (tiende a infinito), la probabilidad de que el estimador se acerque al parámetro tiende a 1. **Suficiencia**: el estimador usa **toda la información** de la muestra; por ejemplo, la media usa todos los valores, mientras que el promedio de los dos extremos solo usa dos.",
    {
     "tabla": {
      "cap": "Resumen de propiedades de los estimadores habituales",
      "cab": [
       "Estimador",
       "Insesgado",
       "Consistente",
       "Suficiente",
       "Comentario"
      ],
      "filas": [
       [
        "Media X̄ (de μ)",
        "Sí",
        "Sí",
        "Sí",
        "Más eficiente que la mediana"
       ],
       [
        "Proporción P (de π)",
        "Sí",
        "Sí",
        "Sí",
        ""
       ],
       [
        "Varianza S² (de σ²)",
        "No",
        "Sí",
        "Sí",
        "Más eficiente que la cuasivarianza"
       ],
       [
        "Cuasivarianza S²ₙ₋₁ (de σ²)",
        "Sí",
        "Sí",
        "Sí",
        "La preferida para estimar σ²"
       ]
      ]
     }
    }
   ],
   "k": [
    "Insesgado",
    "Eficiente",
    "Eficiencia relativa",
    "Consistente",
    "Suficiente"
   ],
   "ojo": "La expresión **E(θ̂) = θ** define la **carencia de sesgo**. «¿Qué característica es más deseable entre dos estimadores insesgados?» → la de **menor varianza** (eficiencia)."
  },
  {
   "n": "10.2.2",
   "t": "Métodos de obtención de estimadores",
   "m": "0.2",
   "p": [
    "En cuanto a los **métodos de obtención de estimadores**, los más usados en Psicología son dos: **mínimos cuadrados**, que busca el valor que minimiza Σ(Xᵢ − θ)² (muy útil en regresión), y **máxima verosimilitud**, que elige el valor del parámetro que hace **más verosímil** (más probable) la muestra observada."
   ],
   "k": [
    "Mínimos cuadrados",
    "Máxima verosimilitud"
   ]
  },
  {
   "n": "10.2.3",
   "t": "Estimación puntual",
   "h": "Un solo valor: cómodo, pero sin saber cuánto nos equivocamos",
   "m": "0.5",
   "p": [
    "💡 **La idea:** decir «la media de horas de estudio es 10,55» (estimación puntual) es cómodo, pero no dice cuánto nos podemos equivocar. En cambio, decir «está entre 9,9 y 11,2 con un 95 % de confianza» (estimación por intervalos) sí cuantifica el error. Por eso el intervalo es más informativo.",
    "La **estimación puntual** asigna un **único valor** al parámetro: el del estadístico (μ̂ = X̄; π̂ = P; σ̂² = S²ₙ₋₁). Su inconveniente es que no permite establecer ni la fiabilidad de la estimación ni el error cometido; solo sabemos que el error disminuye al aumentar n."
   ],
   "k": [
    "Estimación puntual"
   ]
  },
  {
   "n": "10.2.4",
   "t": "Estimación por intervalos",
   "h": "Un rango de valores con un nivel de confianza",
   "m": "0.5",
   "p": [
    "La **estimación por intervalos** atribuye al parámetro un **rango de valores**, el **intervalo de confianza**, cuyos extremos son los **límites** (L_inf y L_sup). La probabilidad asociada es el **nivel de confianza (1 − α)**, que fija el investigador (por convenio, **0,95 o 0,99**). Su opuesto, **α**, es el **nivel de riesgo o de significación**: la probabilidad de que el parámetro quede fuera, repartida en **α/2 en cada cola**.",
    {
     "graf": {
      "tipo": "curva",
      "f": "normal",
      "sombra": [
       [
        -1.96,
        1.96
       ]
      ],
      "marcas": [
       {
        "x": -1.96,
        "t": "−1,96"
       },
       {
        "x": 1.96,
        "t": "+1,96"
       }
      ],
      "textos": [
       {
        "x": 0,
        "t": "95 %"
       },
       {
        "x": -2.8,
        "y": 0.06,
        "t": "2,5 %"
       },
       {
        "x": 2.8,
        "y": 0.06,
        "t": "2,5 %"
       }
      ],
      "cap": "El 95 % central de la N(0, 1) queda entre −1,96 y +1,96; en cada cola queda α/2 = 0,025"
     }
    },
    "En general, **IC = estimador ± Eₘₐₓ**, donde el **error máximo de estimación** Eₘₐₓ es la **semiamplitud** del intervalo: el valor crítico (z, t…) multiplicado por el error típico."
   ],
   "k": [
    "Intervalo de confianza",
    "Nivel de confianza 1 − α",
    "α",
    "Error máximo"
   ],
   "ojo": "**A mayor confianza, menor precisión**: un intervalo al 99 % es más ancho que uno al 95 %. Con el mismo n, si sube la confianza, sube la amplitud."
  },
  {
   "n": "10.3",
   "t": "Cálculo del intervalo de confianza",
   "m": "0.6.0",
   "p": [
    {
     "sub": [
      "10.3.1",
      "Intervalo de confianza para el parámetro μ con σ² conocida"
     ],
     "h": "Intervalo para la media: con z si se conoce σ y con t si no"
    },
    "💡 **La idea:** la receta es siempre la misma: media de la muestra ± (valor de la tabla × error típico). Ahora bien, si conocemos σ de la población, el valor de la tabla es una **z**; si no la conocemos y la estimamos con la cuasidesviación típica, es una **t** con n − 1 gl.",
    {
     "f": "σ conocida: X̄ ± |z_α/2|·σ/√n        σ desconocida: X̄ ± |tₙ₋₁;α/2|·Sₙ₋₁/√n",
     "fd": "Con σ conocida también vale si X no es normal pero n > 30 (Teorema del Límite Central). Con σ desconocida, n ≥ 30 y X no normal, se puede usar z con Sₙ₋₁."
    },
    {
     "ej": {
      "t": "σ conocida: fluidez verbal de niños superdotados (ejemplo 10.4)",
      "d": "X → N(μ; √45), n = 100, X̄ = 23, confianza 0,95.",
      "pasos": [
       "σ = √45 = 6,71; error típico = 6,71/√100 = 0,671.",
       "Eₘₐₓ = 1,96·0,671 = 1,32.",
       "IC = 23 ± 1,32 = [21,68; 24,32]."
      ],
      "sol": "Con una confianza del 95 %, la media de los niños superdotados está entre 21,68 y 24,32."
     }
    },
    {
     "sub": [
      "10.3.2",
      "Intervalo de confianza para el parámetro μ con σ² desconocida"
     ]
    },
    {
     "ej": {
      "t": "σ desconocida: Test de Raven (ejemplo 10.6)",
      "d": "n = 90, X̄ = 100, Sₙ₋₁ = 14, confianza 0,95, población normal.",
      "pasos": [
       "t con 89 gl y 0,975: 1,987.",
       "Eₘₐₓ = 1,987·14/√90 = 1,987·1,476 = 2,92.",
       "IC = 100 ± 2,92 = [97,08; 102,92]."
      ]
     }
    },
    {
     "sub": [
      "10.3.3",
      "Intervalo de confianza para el parámetro π (aproximación a la normal)"
     ]
    },
    "💡 **La idea:** para una proporción la receta es la misma (P ± z·error típico), usando la P de la muestra para calcular el error típico. En cambio, la varianza no es simétrica, así que su intervalo se construye con la χ² y **no** queda centrado en la cuasivarianza.",
    {
     "f": "Proporción: P ± |z_α/2|·√[P(1 − P)/n]",
     "fd": "Con muestras grandes (n ≥ 30, o nP ≥ 5 y n(1 − P) ≥ 5)."
    },
    {
     "ej": {
      "t": "Estudiantes bilingües (ejemplo 10.7)",
      "d": "54 de 120 son bilingües; confianza 0,95.",
      "pasos": [
       "P = 54/120 = 0,45.",
       "Error típico: √(0,45·0,55/120) = 0,0454.",
       "Eₘₐₓ = 1,96·0,0454 = 0,089.",
       "IC = 0,45 ± 0,089 = [0,36; 0,54]."
      ]
     }
    },
    {
     "sub": [
      "10.3.4",
      "Intervalo de confianza para el parámetro σ²"
     ]
    },
    {
     "f": "Varianza: [(n − 1)S²ₙ₋₁ / χ²ₙ₋₁;₁₋α/₂ ; (n − 1)S²ₙ₋₁ / χ²ₙ₋₁;α/₂]",
     "fd": "Ojo: el límite INFERIOR se calcula con el χ² GRANDE (1 − α/2) y el superior con el pequeño. Con n > 100: S²ₙ₋₁ ± z·S²ₙ₋₁·√(2/n)."
    },
    {
     "ej": {
      "t": "Estrés en el trabajo (ejemplo 10.8)",
      "d": "n = 20 trabajadores, S²ₙ₋₁ = 12,89, confianza 0,95.",
      "pasos": [
       "(n − 1)·S²ₙ₋₁ = 19·12,89 = 244,91.",
       "χ²₁₉;₀,₉₇₅ = 32,8523 y χ²₁₉;₀,₀₂₅ = 8,9065.",
       "L_inf = 244,91/32,8523 = 7,45 y L_sup = 244,91/8,9065 = 27,50."
      ]
     }
    }
   ],
   "k": [
    "IC de la media",
    "z",
    "t con n − 1 gl",
    "IC de la proporción",
    "IC de la varianza",
    "χ²"
   ]
  },
  {
   "n": "10.4",
   "t": "Significado del nivel de confianza",
   "h": "El nivel de confianza se refiere al procedimiento, no a un intervalo concreto",
   "m": "0.5.1",
   "p": [
    "💡 **La idea:** una vez calculado, un intervalo concreto contiene o no contiene el parámetro: ya no hay azar. Por eso no se dice «probabilidad», sino «**confianza**»: confiamos en el **método**, porque, si lo repitiéramos con muchas muestras, acertaría en el 95 % de los casos.",
    "Si se extraen muchas muestras del mismo tamaño y en cada una se construye un intervalo al 95 %, **el 95 % de esos intervalos contendrá al parámetro y el 5 % no**. Es decir, de cada 100 intervalos, cabe esperar que unos 95 capten μ y unos 5 no. En consecuencia, cualquier media muestral que caiga en las colas (las zonas de α/2) dará un intervalo que no contiene μ.",
    {
     "tabla": {
      "cap": "Cómo cambia la amplitud del intervalo (misma muestra: X̄ = 23, σ = 6,71, n = 100)",
      "cab": [
       "Nivel de confianza",
       "z",
       "Eₘₐₓ",
       "Intervalo"
      ],
      "filas": [
       [
        "90 %",
        1.64,
        1.1,
        "[21,90; 24,10]"
       ],
       [
        "95 %",
        1.96,
        1.32,
        "[21,68; 24,32]"
       ],
       [
        "99 %",
        2.58,
        1.73,
        "[21,27; 24,73]"
       ]
      ]
     }
    }
   ],
   "k": [
    "Significado del nivel de confianza"
   ],
   "ojo": "Interpretación correcta: «con una confianza del 95 %, la media poblacional está entre…». Incorrecta: «hay un 95 % de probabilidad de que μ esté en este intervalo concreto»."
  },
  {
   "n": "10.5",
   "t": "Generalización de la construcción de intervalos",
   "h": "Los cuatro pasos que sirven para cualquier parámetro",
   "m": "0.7",
   "p": [
    "Para **construir cualquier intervalo**: **1)** determinar el parámetro y su estimador; **2)** conocer la distribución muestral del estimador (media y error típico); **3)** fijar α (por convenio, 0,05 o 0,01); y **4)** calcular Eₘₐₓ = valor crítico × error típico."
   ]
  },
  {
   "n": "10.6",
   "t": "Factores que afectan al intervalo de confianza",
   "h": "El intervalo se estrecha con más muestra y más homogeneidad, y se ensancha con más confianza",
   "m": "0.7",
   "p": [
    "💡 **La idea:** el intervalo es estimador ± valor crítico × error típico. Por tanto, todo lo que agrande el valor crítico (más confianza) o el error típico (más variabilidad, menos muestra) lo hace más ancho y menos preciso.",
    {
     "tabla": {
      "cap": "Factores que afectan a la amplitud del intervalo",
      "cab": [
       "Si…",
       "La amplitud…",
       "La precisión…"
      ],
      "filas": [
       [
        "Aumenta el nivel de confianza (95 % → 99 %)",
        "Aumenta",
        "Disminuye"
       ],
       [
        "Aumenta el tamaño muestral n",
        "Disminuye",
        "Aumenta"
       ],
       [
        "La muestra es más homogénea (menor varianza)",
        "Disminuye",
        "Aumenta"
       ],
       [
        "Aumenta el error típico",
        "Aumenta",
        "Disminuye"
       ]
      ]
     }
    }
   ],
   "k": [
    "Amplitud",
    "Precisión",
    "Tamaño muestral",
    "Homogeneidad"
   ],
   "ojo": "«Si una investigadora quiere **maximizar la probabilidad** de que el intervalo contenga el parámetro» → debe **aumentar el nivel de confianza** (y el intervalo será más amplio)."
  },
  {
   "n": "10.7",
   "t": "Cálculo del tamaño muestral",
   "h": "El tamaño muestral se despeja del error máximo y se redondea siempre hacia arriba",
   "m": "0.8",
   "p": [
    "💡 **La idea:** si queremos un intervalo con un error máximo concreto (por ejemplo, ±1 punto), podemos calcular cuántas personas necesitamos. Basta con despejar n de la fórmula del error máximo; y, como no existen «medias personas», se redondea **siempre al entero superior** (aunque salga 271,1 → 272).",
    "En la estimación, el tamaño depende del **parámetro** que se estima, del **error máximo** admitido, del **nivel de confianza**, de la **precisión** deseada y de la **variabilidad** de la población. En el contraste de hipótesis (asignatura de 2.º) dependería además de los errores tipo I y II, la potencia, el tamaño del efecto y la direccionalidad.",
    {
     "f": "Media: n = z²·σ² / E²ₘₐₓ        Proporción: n = z²·P(1 − P) / E²ₘₐₓ",
     "fd": "Población finita (o sin reposición): media n = z²σ²N / [E²(N − 1) + z²σ²]; proporción n = z²P(1 − P)N / [E²(N − 1) + z²P(1 − P)]. Si σ es desconocida se usa S²ₙ₋₁ y t (por iteraciones) o, más sencillo, z."
    },
    {
     "sub": [
      "10.7.1",
      "Tamaño muestral para el parámetro media"
     ]
    },
    {
     "sub": [
      "10.7.1.1",
      "Conocida la varianza poblacional"
     ]
    },
    {
     "ej": {
      "t": "Media con σ conocida (ejemplo 10.10)",
      "d": "Fluidez verbal, σ² = 45; error máximo 1,05; confianza 0,99 (z = 2,58).",
      "pasos": [
       "Población infinita: n = 2,58²·45/1,05² = 299,54/1,1025 = 271,69 → **272**.",
       "Población finita N = 20 000: n = 2,58²·45·20 000/(1,05²·19 999 + 2,58²·45) = 5 990 760/22 348,44 = 268,06 → **269**."
      ]
     }
    },
    {
     "sub": [
      "10.7.1.2",
      "Desconocida la varianza poblacional"
     ]
    },
    {
     "ej": {
      "t": "Media con σ desconocida (ejemplo 10.11)",
      "d": "Cigarrillos diarios: S²ₙ₋₁ = 23,48; error máximo 0,75; confianza 0,95.",
      "pasos": [
       "Aproximando con z: n = 1,96²·23,48/0,75² = 160,35 → 161.",
       "Por iteraciones con t: se empieza con 26 gl (t = 2,06 → n = 178), se repite con 177 gl (t ≈ 1,98 → n = 164) y otra vez (164): se para cuando se repite → 164.",
       "Por tanto, la diferencia entre los dos métodos es pequeña (3 sujetos)."
      ]
     }
    },
    {
     "sub": [
      "10.7.2",
      "Tamaño muestral para el parámetro proporción"
     ]
    },
    {
     "ej": {
      "t": "Proporción (ejemplo 10.12)",
      "d": "El 30 % de los alumnos no está de acuerdo con el plan de estudios. Error máximo 0,06; confianza 0,95.",
      "pasos": [
       "Con P = 0,30: n = 1,96²·0,30·0,70/0,06² = 224,17 → **225**.",
       "Si no se conociera P, se toma P = 0,5 (varianza máxima): n = 1,96²·0,25/0,0036 = 266,78 → **267**."
      ]
     }
    }
   ],
   "k": [
    "Tamaño muestral",
    "Redondear hacia arriba",
    "P = 0,5",
    "Población finita"
   ],
   "ojo": "Dos trampas de examen: **1)** redondear siempre **hacia arriba**; **2)** si no te dan la proporción, usa **P = 0,5**."
  }
 ],
 "examen": [
  "**Intervalo de confianza** de la media (σ conocida → z; desconocida → t con n − 1 gl) y de la **proporción**. Caen 1 o 2 cada año.",
  "**Tamaño muestral** para la media o la proporción (con P = 0,5 si no se conoce; población finita) redondeando hacia arriba.",
  "**Propiedades de los estimadores**: E(θ̂) = θ = insesgado; menor varianza = eficiente; la cuasivarianza es insesgada.",
  "**Relación confianza-amplitud-precisión** y **significado** del nivel de confianza."
 ]
};
