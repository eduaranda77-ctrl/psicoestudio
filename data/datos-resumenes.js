// Resúmenes de Introducción al Análisis de Datos, redactados a partir del manual (Suárez Falcón et al., 2019)
// y de las preguntas de exámenes oficiales (2021-2026).
// Norma: cubrir TODOS los conocimientos mínimos del tema y todos los datos que han salido en exámenes oficiales (definiciones literales, fórmulas, ejemplos).
// Clave: "<asignatura>-<tema>". Cada sección: h (título que dice la idea), m (rama del mapa mental), p (párrafos), k (términos clave), ojo (aviso).
// En el texto, **así** se muestra en negrita.
window.RESUMENES = window.RESUMENES || {};

window.RESUMENES["datos-1"] = {
  clave: [
    "**Población**: «conjunto de todos los elementos que cumplen una determinada característica objeto de estudio». **Muestra**: «subconjunto cualquiera de una población». **Parámetro** = medida de la población (letras **griegas**: μ, σ², π). **Estadístico** = medida de la muestra (letras **latinas**: X̄, S², P).",
    "Escalas de **Stevens (1946)**: **nominal** (igualdad), **ordinal** (+ orden), **de intervalo** (+ unidad constante, cero **arbitrario**) y **de razón** (+ cero **absoluto**). Las puntuaciones de **test psicológicos** se consideran **de intervalo**.",
    "Variables: **cualitativas** (nominales: dicotómicas o politómicas), **cuasicuantitativas** (ordinales) y **cuantitativas** (intervalo y razón: **discretas** o **continuas**).",
    "**Límites exactos** = aparentes ∓ **media unidad de medida**. **Amplitud** = LSE − LIE. **Punto medio** = semisuma de los límites.",
    "Gráficos: cualitativas → **barras o sectores**; cuantitativas en intervalos → **histograma**. **Asimetría positiva** = puntuaciones concentradas en la parte **baja**; **negativa** = en la parte **alta**. Curtosis: **lepto** (apuntada), **meso**, **plati** (aplastada)."
  ],
  secciones: [
    {
      h: "La estadística resume datos (descriptiva) y generaliza de la muestra a la población (inferencial)",
      m: "0.0",
      p: [
        "Se distingue la **estadística teórica** (aspectos matemáticos formales y normativos) de la **aplicada** (su uso en un campo: bioestadística, psicoestadística, socioestadística). Para la aplicada se ha propuesto el nombre de **análisis de datos** (Botella, Suero y Ximénez, 2012; Garriga et al., 2009; Merino et al., 2007). En Psicología se usa para medir variables psicológicas y para la evaluación (diagnóstica, de tratamientos, de programas).",
        "A Disraeli se le atribuye: «hay tres tipos de mentiras: las mentiras, las grandes mentiras y las estadísticas». Saber estadística permite valorar críticamente la información.",
        "Desde la ciencia moderna (**siglo XVII**) el **método científico** es la fuente de conocimiento más usada (Navas, 2001). Es **sistemático** (etapas definidas) y **replicable** (otros pueden replicar o refutar los datos). Fases (Fontes et al., 2010): **planteamiento del problema** → **hipótesis** (solución tentativa) → **procedimiento de recogida de datos: diseño** → **análisis de datos** → **discusión de resultados** → **informe**. Esta asignatura se ocupa de la **cuarta y la quinta**.",
        "La **Estadística** es «la rama de las matemáticas que se encarga del estudio de determinadas características en una población, recogiendo los datos, agrupándolos, organizándolos en tablas, representándolos gráficamente y analizándolos para sacar conclusiones». La **descriptiva** organiza y resume observaciones (de una variable: tendencia central, variabilidad, asimetría y curtosis; de dos: asociación y regresión). La **inferencial** generaliza de la muestra a la población basándose en el **cálculo de probabilidades**."
      ],
      k: ["Análisis de datos", "Método científico", "Sistemático y replicable", "Fases 4.ª y 5.ª", "Descriptiva", "Inferencial"]
    },
    {
      h: "La población es lo que interesa; la muestra, lo que se estudia; el parámetro se estima con el estadístico",
      m: "0.1",
      p: [
        "**Población**: «conjunto de todos los elementos que cumplen una determinada característica objeto de estudio» (personas, animales o cosas; ej.: niños con TDAH de la Comunidad de Madrid). **Muestra**: «subconjunto cualquiera de una población». Se usan muestras por **viabilidad**; su representatividad se asegura con el muestreo (tema 9).",
        "**Parámetro**: «propiedad descriptiva (una medida) de una población»; se denota con **letras griegas** (μ media, σ² varianza, π proporción). **Estadístico**: «propiedad descriptiva (una medida) de una muestra»; **letras latinas** (X̄, S², P). La inferencia pronostica el parámetro (lo que realmente interesa) a partir del estadístico."
      ],
      ojo: "Pregunta trampa repetida: en un estudio con **2000 estudiantes de Psicología de la UNED** la población son **los estudiantes de Psicología de la UNED**, no los 2000 (eso es la muestra). En la encuesta del CIS a 1600 mayores de edad, la población es la **española mayor de edad** y el 52,5 % es un **estadístico**.",
      k: ["Población", "Muestra", "Parámetro (griegas)", "Estadístico (latinas)"]
    },
    {
      h: "Medir es asignar números según reglas, y el nivel de medida dice qué operaciones tienen sentido",
      m: "0.2",
      p: [
        "**Variable**: «conjunto de valores resultantes de medir una característica de interés sobre cada elemento individual de una población o muestra». Se nombra con letras latinas mayúsculas: Xᵢ, i = 1, 2, …, n.",
        "**Medición**: «proceso por el cual se asignan números a objetos o sucesos según determinadas reglas». Es previa al análisis. El reto de la Psicología es medir variables **no directamente observables** (la timidez frente a la estatura). **Escala de medida**: conjunto de reglas o modelos para asignar números (la escala centígrada: 0° congelación y 100° ebullición).",
        "**Stevens (1946)** distingue cuatro niveles según las relaciones matemáticas que se pueden verificar empíricamente: **nominal** (igualdad o desigualdad), **ordinal** (además orden), **de intervalo** (además unidad y diferencias) y **de razón** (además cociente)."
      ],
      k: ["Variable", "Medición", "Escala de medida", "Stevens 1946"]
    },
    {
      h: "Cada escala añade una propiedad: igualdad, orden, unidad constante y cero absoluto",
      m: "0.3",
      p: [
        "**Nominal**: asignación **puramente arbitraria** de números o símbolos; solo la relación de **igualdad-desigualdad** (pertenecer o no a una categoría). Sus valores se llaman **categorías**. Son **variables cualitativas o categóricas**: **dicotómicas** si tienen **solo dos** categorías (sexo, grupo) y **politómicas** si tienen más (estado civil, bachillerato, tipo de fármaco). Ej. de la tabla 1.1: sexo, estado civil, raza, diagnóstico clínico. La variable **ID** también es nominal.",
        "**Ordinal**: los números indican la **extensión relativa** en que se posee la característica; permiten **ordenar** («mayor que», «menor que») pero **sin indicar la distancia** entre posiciones. Variables **cuasicuantitativas**. Ej.: severidad (leve, moderado, grave), nivel de estudios de la madre, nivel socioeconómico (bajo, medio, alto), grado de claustrofobia, calificación (suspenso, aprobado, notable, sobresaliente), ítems tipo «totalmente en desacuerdo… totalmente de acuerdo», ranking de la ATP, dureza, grado de satisfacción.",
        "**De intervalo**: ordena según la magnitud y tiene **intervalos iguales** entre unidades: **unidad de medida común y constante**, por lo que tienen sentido las **diferencias** (de 80 a 90 hay lo mismo que de 150 a 160). El **origen es arbitrario**: un 0 no es ausencia, y 160 no es «el doble de inteligente» que 80. Ej.: temperatura en °C, inteligencia. **Por convención, las puntuaciones de los test psicológicos son de intervalo** (ansiedad, depresión, motivación, resiliencia, flexibilidad psicológica).",
        "**De razón**: además, **cero absoluto** (ausencia de la magnitud); admite igualdad, orden, suma, resta, **multiplicación y división** («la rata de 350 g pesa el doble que la de 175»). Ej.: longitud, peso, altura, **tiempo de reacción**, número de aciertos, horas de estudio.",
        "**La definición operativa decide el nivel**: «conocimientos de Lengua» = intervalo, pero «número de aciertos en el examen» = razón; perseverancia con un test = intervalo, como número de intentos = razón; discriminación visual sí/no = nominal, número de veces que discrimina en 20 ensayos = razón. **Dicotomizar o politomizar** es categorizar una variable que podría medirse a un nivel superior (ratas de peso alto/bajo)."
      ],
      ojo: "Lo que más cae en el examen es decir el tipo de variable de una tabla. Test psicológico → **intervalo** (cuantitativa); tiempo de reacción o aciertos → **razón**; bajo/medio/alto → **ordinal**; tipos de fármaco → **politómica** (nominal). Y la escala nominal **admite dos o más valores** (las dicotómicas son solo un caso).",
      k: ["Nominal", "Dicotómica", "Politómica", "Ordinal = cuasicuantitativa", "Intervalo: cero arbitrario", "Razón: cero absoluto", "Definición operativa"]
    },
    {
      h: "Las cuantitativas pueden ser continuas o discretas",
      m: "0.4",
      p: [
        "Las variables medidas en escala de **intervalo y de razón** son **cuantitativas**. Según los valores que pueden tomar son **continuas** («dados dos valores, siempre se puede encontrar un tercer valor que esté incluido entre los dos primeros»: peso, miligramos de una hormona) o **discretas** (adoptan **valores aislados**: número de hijos; número de caras al lanzar dos monedas, que solo puede ser 0, 1 o 2)."
      ],
      k: ["Continua", "Discreta"]
    },
    {
      h: "Antes de analizar hay que codificar y depurar la matriz de datos",
      m: "0.5",
      p: [
        "La **matriz de datos** tiene los **casos en filas** y las **variables en columnas**. **Codificar** es asignar números a las variables cualitativas y cuasicuantitativas, registrar las cuantitativas y dar un código (un blanco o un número) a los **valores perdidos**. En las nominales vale cualquier número distinto por categoría; en las ordinales los números deben **respetar el orden**.",
        "**Depurar** es tratar los **datos perdidos** (no registrados; en cuantitativas a veces se **imputan** a partir de otros casos) y los **atípicos** («valor muy diferente al resto», por errores de grabación o valores extremos; distorsionan los análisis y suelen excluirse). Se recomienda revisar un **5-10 %** de los casos.",
        "Una **distribución de frecuencias** es una tabla que resume la información de una variable: valores en filas y número de ocurrencias, porcentajes, etc. en columnas. Además de organizar, sirve para hacer gráficos y facilita el cálculo de estadísticos."
      ],
      k: ["Matriz de datos", "Codificar", "Valores perdidos", "Atípicos", "Distribución de frecuencias"]
    },
    {
      h: "Frecuencias absolutas, relativas, porcentajes y sus acumuladas",
      m: "0.6",
      p: [
        "**Frecuencia absoluta (nᵢ)**: número de veces que se repite cada valor; su suma es n. **Proporción o frecuencia relativa (pᵢ)** = nᵢ/n. **Porcentaje (Pᵢ)** = pᵢ × 100. Ej. (bachillerato): Ciencias 13 (0,325), Humanidades 21 (0,525), Artes 6 (0,15).",
        "**Frecuencia absoluta acumulada (nₐ)**: «número de veces que se repite cada valor o cualquiera de los valores inferiores». **Proporción acumulada** pₐ = nₐ/n y **porcentaje acumulado** Pₐ = pₐ × 100. Se acumula **desde el valor más bajo**. En las **nominales no tiene sentido** acumular, porque no hay orden. Ej.: 29 personas tienen nivel de estudios de Bachillerato o inferior."
      ],
      ojo: "Si te dan un gráfico de **frecuencias acumuladas**, la absoluta de cada intervalo es su acumulada menos la anterior. Con 150 personas y acumuladas 15, 36, 87, 123, 150, la frecuencia relativa del tercer intervalo es (87 − 36)/150 = **0,34**.",
      k: ["nᵢ", "pᵢ = nᵢ/n", "Pᵢ", "nₐ, pₐ, Pₐ"]
    },
    {
      h: "Al agrupar en intervalos se usan los límites exactos, el punto medio y la amplitud",
      m: "0.7",
      p: [
        "Con muchos valores se agrupa en **intervalos** («cada uno de los grupos de valores que ocupan una fila»). Agrupar **siempre pierde información**: se busca el equilibrio entre precisión y manejabilidad (el manual usa amplitud 5 para la ansiedad: 1-5, 6-10, …, 26-30).",
        "**Límites aparentes**: delimitan el intervalo con la misma unidad que los datos; LIA es el valor menor y LSA el mayor. Hay **discontinuidad** entre intervalos. **Límites exactos o reales**: «no presentan discontinuidad»; **LIE = LIA − media unidad de medida** y **LSE = LSA + media unidad**. Datos enteros: ±0,5 (1-5 → 0,5-5,5); un decimal: ±0,05; dos decimales: ±0,005 (3,01-3,05 → 3,005-3,055; el valor 18,56 → 18,555-18,565).",
        "**Punto medio**: PM = (LIE + LSE)/2 = (LIA + LSA)/2 (381-400 → 390,5). **Amplitud del intervalo**: «diferencia entre el límite superior exacto y el límite inferior exacto» (381-400 → 400,5 − 380,5 = **20**). **Intervalo abierto**: sin límite inferior o superior («más de 30»)."
      ],
      ojo: "La amplitud se calcula con los **límites exactos**: 381-400 tiene amplitud **20**, no 19. Si solo ves un gráfico, la amplitud es la **distancia entre dos puntos medios** consecutivos (11, 14, 17… → amplitud 3, intervalo 10-12, límites exactos 9,5-12,5).",
      k: ["Límites aparentes", "Límites exactos", "Media unidad de medida", "Punto medio", "Amplitud", "Intervalo abierto"]
    },
    {
      h: "El gráfico depende del tipo de variable",
      m: "0.8",
      p: [
        "**Cualitativas**: **diagrama de barras** (valores en el eje horizontal, altura = frecuencia o porcentaje) y **diagrama de sectores** (ángulo central proporcional a la frecuencia). El único índice apropiado es la **moda**.",
        "**Ordinales**: barras o sectores **respetando el orden**; también **barras acumuladas**. Índices: mediana, moda y amplitud intercuartil.",
        "**Cuantitativas**: discretas → **diagrama de barras** y **de líneas**. Continuas agrupadas en intervalos → **histograma**: extensión del diagrama de barras con los **rectángulos unidos** (continuidad), cada uno con **área proporcional a su frecuencia**; en el eje van los **límites exactos** o los **puntos medios**; puede ser acumulado. El **diagrama de líneas** o **polígono de frecuencias** sitúa un punto a la altura de la frecuencia en cada valor o punto medio y los une."
      ],
      ojo: "Para una variable continua (tiempo de reacción, miligramos de hormona) la respuesta es **histograma**: el diagrama de barras no se usa con datos agrupados en intervalos y el de sectores no se usa en cuantitativas.",
      k: ["Barras", "Sectores", "Histograma", "Polígono de frecuencias"]
    },
    {
      h: "Toda distribución se describe por su tendencia central, su variabilidad y su forma",
      m: "0.9",
      p: [
        "Con **curvas suavizadas** (histogramas con muchas observaciones e intervalos cada vez más pequeños) se ven tres propiedades. **Tendencia central**: dónde se centra la distribución (los nacidos en 1990 son más altos que los de 1950, aunque las curvas se solapan). **Variabilidad**: grado de concentración; **homogénea** = poca variabilidad (valores cerca del promedio), **heterogénea** = mucha (niños de altas capacidades frente a niños de colegios de toda España).",
        "**Asimetría**: grado en que los datos se reparten equilibradamente por encima y por debajo de la tendencia central. **Simétrica**: las dos mitades se superponen. **Asimétrica positiva**: «la mayor concentración de puntuaciones se produce en la **parte baja** de la escala» (examen muy difícil). **Asimétrica negativa**: «la mayor parte de las puntuaciones se sitúan en la **parte alta**» (examen muy fácil).",
        "**Curtosis**: grado de apuntamiento. **Leptocúrtica** = muy apuntada; **mesocúrtica** = intermedia; **platicúrtica** = muy aplastada."
      ],
      ojo: "Asimetría **positiva** = muchas notas **bajas** y cola a la derecha. Ej. de examen: notas de 0 a 10 con media 5 y el 75 % entre 1 y 3 → **asimétrica positiva**. Curtosis **igual a cero** = **mesocúrtica**.",
      k: ["Homogénea", "Heterogénea", "Asimetría positiva", "Asimetría negativa", "Leptocúrtica", "Mesocúrtica", "Platicúrtica"]
    }
  ],
  examen: [
    "Del Tema 1 caen **2 o 3 preguntas** por examen (unas 25 preguntas de 3 opciones de los 10 temas). En el banco oficial de PsicotestUNED hay 31 de este tema (2021-2026).",
    "Lo más repetido (unas 10 veces): **qué tipo de variable es** una de la tabla del examen: test psicológico → **intervalo/cuantitativa**; tiempo de reacción → **razón**; bajo-medio-alto o suspenso-sobresaliente → **ordinal**; tipo de fármaco → **politómica**; número de hijos → **discreta**.",
    "Segundo en frecuencia (5 veces): **la amplitud del intervalo** de una tabla (LSE − LIE; o la distancia entre puntos medios).",
    "También: **qué gráfico** usar (cuantitativa continua → **histograma**), **la forma** (concentración abajo → **asimétrica positiva**), **curtosis 0 = mesocúrtica**, **población frente a muestra** y **parámetro frente a estadístico**, y porcentajes **acumulados** leídos de una tabla.",
    "Truco: para los límites exactos suma y resta **media unidad** del último decimal (enteros ±0,5)."
  ]
};

window.RESUMENES["datos-2"] = {
  clave: [
    "**Media**: X̄ = ΣXᵢ/n = Σnᵢ Xᵢ/n = Σpᵢ Xᵢ (con intervalos, punto medio). Solo **cuantitativas**. Propiedades: **Σ(Xᵢ − X̄) = 0**; si Y = bX + a, **Ȳ = bX̄ + a**; **media ponderada** = Σnⱼ X̄ⱼ / Σnⱼ.",
    "**Mediana**: divide la distribución en dos mitades del 50 %. Con intervalos: **Md = Lᵢ + [(n/2 − n_d)/n_c]·I**. No le afectan los extremos: mejor en **asimétricas**. No en cualitativas.",
    "**Moda**: valor o categoría de **mayor frecuencia absoluta**; con intervalos, el **punto medio del intervalo modal**. Única para **cualitativas**. Puede haber varias o ninguna (amodal).",
    "Nominal → **Mo**; ordinal → **Mo y Md**; intervalo/razón → **Mo, Md y X̄**. Si es **simétrica y unimodal**, las tres **coinciden**.",
    "**Pₖ = Lᵢ + [(n·k/100 − n_d)/n_c]·I**. **Q₁ = P25, Q₂ = P50 = Md = D₅, Q₃ = P75**; Dᵢ = P(10·i)."
  ],
  secciones: [
    {
      h: "Los índices de tendencia central resumen la distribución en un valor",
      m: "0.0",
      p: [
        "Cuando hay muchas observaciones se resume la tendencia central con un valor que represente al conjunto: las **medidas, índices o estadísticos de tendencia central**. Además permiten **comparar** grupos (autoestima de 100 niños y 100 niñas). Los tres principales son la **media aritmética**, la **mediana** y la **moda**."
      ],
      k: ["Tendencia central", "Media", "Mediana", "Moda"]
    },
    {
      h: "La media es la suma de los valores entre n y aprovecha toda la información",
      m: "0.1",
      p: [
        "La **media aritmética** (promedio) es el índice más conocido y usado, por su sencillez y porque es la base de muchas técnicas. Es el valor central alrededor del cual están la mayoría de las observaciones; geométricamente, el **«centro de gravedad»** de la distribución (**Amón, 1999**). **Solo se calcula en variables cuantitativas** (intervalo o razón).",
        "Definición: «la suma de todos los valores observados de la variable divididos por el número total de observaciones»: **X̄ = ΣXᵢ/n**. Con una tabla: **X̄ = Σnᵢ Xᵢ / n** o **X̄ = Σpᵢ Xᵢ**; con intervalos, Xᵢ es el **punto medio**. Ej. (notas de 40 alumnos): Σnᵢ Xᵢ = 236 → X̄ = 5,9. **Con las frecuencias acumuladas no se puede calcular**: primero hay que obtener las absolutas. Aprovecha **toda la información** (usa todas las puntuaciones)."
      ],
      k: ["Centro de gravedad", "Amón 1999", "Σnᵢ Xᵢ / n", "Σpᵢ Xᵢ", "Punto medio"]
    },
    {
      h: "Cuatro propiedades de la media que se preguntan como ejercicios",
      m: "0.1",
      p: [
        "**1. La suma de las desviaciones respecto a la media es cero**: Σ(Xᵢ − X̄) = 0 (con tabla, **Σnᵢ(Xᵢ − X̄) = 0**; si olvidas multiplicar por nᵢ no sale 0).",
        "**2. Sumar una constante**: si Yᵢ = Xᵢ + a, entonces **Ȳ = X̄ + a** (diez puntuaciones con media 15 a las que se suma 5 → media 20). **3. Multiplicar por una constante**: si Yᵢ = b·Xᵢ, **Ȳ = b·X̄**. Juntas: Y = 10X + 5 con X̄ = 8 → Ȳ = 85. En Psicología se usan estas transformaciones para evitar negativos y decimales.",
        "**4. Media de J muestras o media ponderada**: **X̄p = (n₁X̄₁ + n₂X̄₂ + … + n_J X̄_J) / (n₁ + … + n_J)**. **No es la media de las medias**, salvo que todos los grupos tengan el **mismo n**. Ej.: Ciencias (13; 6,15), Humanidades (21; 5,71), Artes (6; 6,0) → 5,9. También sirve para combinar pruebas con **pesos**: prácticas 60 % con media 6 y examen 40 % con media 5 → 0,6·6 + 0,4·5 = **5,6**."
      ],
      k: ["Σ(Xᵢ − X̄) = 0", "Ȳ = bX̄ + a", "Media ponderada"]
    },
    {
      h: "La media no sirve con intervalos abiertos ni en distribuciones muy asimétricas",
      m: "0.1",
      p: [
        "**a)** Con datos agrupados, **no se puede calcular si el intervalo máximo no tiene límite superior y/o el mínimo no tiene límite inferior** (no hay punto medio). **b)** Es **sensible a unas pocas observaciones extremas**, típicas de distribuciones **marcadamente asimétricas**. Si los extremos son errores se eliminan; si aportan información, se usa un índice menos sensible como la **mediana**."
      ],
      k: ["Intervalo abierto", "Valores extremos"]
    },
    {
      h: "La mediana deja el 50 % de las observaciones a cada lado",
      m: "0.2",
      p: [
        "**Mediana (Md)**: «valor que divide la distribución de frecuencias de la variable en dos partes iguales, conteniendo cada una el 50 % de las observaciones». Solo intervienen los valores centrales, así que **no le afectan los extremos**: es más apropiada en **distribuciones asimétricas**. Se calcula en todo tipo de variables **excepto las cualitativas**. No tiene por qué coincidir con un valor real.",
        "**Pocos casos**: se ordenan de menor a mayor. Si **n es impar**, la Md es el valor en la posición **(n + 1)/2** (3, 4, 5, 13, 15 → Md = 5). Si **n es par**, es la **media de los valores en las posiciones n/2 y n/2 + 1**.",
        "**Tabla o intervalos**: el **intervalo crítico** es el primero (empezando por los valores bajos) cuya **nₐ ≥ n/2** (o pₐ ≥ 0,50). **Md = Lᵢ + [(n/2 − n_d)/n_c]·I**, con Lᵢ = límite inferior **exacto** del intervalo crítico, n_d = frecuencia acumulada **por debajo** del intervalo crítico, n_c = frecuencia absoluta del intervalo crítico e I = amplitud. Ej. (ansiedad de 40 alumnos): n/2 = 20, crítico 6-10, Md = 5,5 + [(20 − 13)/12]·5 = **8,42**. La fórmula se basa en **interpolación**: supone que las puntuaciones se reparten de forma **homogénea** dentro del intervalo.",
        "**Sin intervalos** es el mismo cálculo con **I = 1** y límites exactos ±0,5. **No se puede calcular** en variables **cualitativas** ni cuando el **intervalo crítico es el abierto** (no se conoce su amplitud)."
      ],
      ojo: "Las acumuladas se cuentan **siempre desde el valor más bajo**, aunque la tabla venga ordenada de mayor a menor. Y Lᵢ es el límite **exacto** (6-10 → 5,5).",
      k: ["(n + 1)/2", "Intervalo crítico", "Md = Lᵢ + [(n/2 − n_d)/n_c]·I", "Interpolación"]
    },
    {
      h: "La moda es el valor más frecuente y la única para variables cualitativas",
      m: "0.3",
      p: [
        "**Moda (Mo)**: «el valor o categoría de la variable con mayor frecuencia absoluta». Si hay un único valor con la frecuencia máxima la distribución es **unimodal**; con dos, **bimodal**; con tres, **trimodal**. Si todos tienen la misma frecuencia es **amodal** y no se calcula.",
        "Cálculo: en una **cualitativa**, la categoría más frecuente (Humanidades, 21); en una **cuantitativa sin agrupar**, el valor más frecuente (notas de aprobados: Mo = 7; con todas las notas hay dos modas, 4 y 7); **agrupada en intervalos**, el **punto medio del intervalo modal** (1-5 con 13 casos → Mo = 3).",
        "Características: **a)** cálculo sencillo y fácil interpretación; **b)** de los tres índices, **es el único que se puede calcular en variables cualitativas**; **c)** con intervalos abiertos se puede calcular, **salvo que el intervalo modal sea el abierto**."
      ],
      ojo: "La moda es un índice de **tendencia central** (no de posición ni de variabilidad), y es el índice **para cualitativas**, pero no el único posible en otras variables.",
      k: ["Unimodal", "Bimodal", "Amodal", "Intervalo modal"]
    },
    {
      h: "Se elige primero la media, si no se puede la mediana y, en último lugar, la moda",
      m: "0.4",
      p: [
        "Primera opción: la **media**, porque en ella se basan muchas técnicas. Se desaconseja si la distribución es **asimétrica con pocos valores extremos**: con 3, 4, 5, 13, 15 la media es 8 y la mediana 5; si 15 pasa a 74, la media sube a **19,8** y la mediana sigue en **5**. Tampoco tiene sentido en variables nominales u ordinales ni con intervalos abiertos en los extremos.",
        "Segunda: la **mediana** (resistente a extremos; vale en ordinales y con intervalos abiertos). No se puede si la variable es nominal o si cae en el intervalo abierto. Entonces queda la **moda**, que a su vez no se puede si la distribución es amodal o el intervalo modal es el abierto. Con software se recomienda calcular los tres cuando proceda.",
        "**Cuadro 2.1**: **nominal** (cualitativa) → Mo; **ordinal** (cuasicuantitativa) → Mo, Md; **de intervalo o razón** (cuantitativa discreta o continua) → Mo, Md, X̄. Cuando la distribución es **simétrica y unimodal**, **media, mediana y moda coinciden** (edad en un centro de adultos: 42)."
      ],
      ojo: "Si en un examen la media y la mediana de unos tiempos de reacción son **muy distintas**, la conclusión es que hay **valores atípicos** (asimetría).",
      k: ["Cuadro 2.1", "Simétrica y unimodal", "Media ≠ mediana → atípicos"]
    },
    {
      h: "Los índices de posición sitúan a un sujeto respecto a su grupo",
      m: "0.5",
      p: [
        "Los **índices de posición** «informan acerca de la posición relativa de un sujeto con respecto a su grupo de referencia» (¿qué puntuación supera al 50 % de la clase?, ¿qué porcentaje está por debajo de un 15?). Dividen la distribución en partes con igual número de observaciones. **Requieren al menos nivel ordinal**. En Psicología se usan en los **baremos** de los test (Psicometría).",
        "**Percentiles o centiles**: «los 99 valores que dividen en 100 partes iguales la distribución». El **percentil k (Pₖ)** «deja por debajo de sí un porcentaje k de observaciones», k = 1, …, 99 (si 8,5 deja por debajo al 95 %, P95 = 8,5).",
        "**Cálculo de Pₖ**: intervalo crítico = el primero con **nₐ ≥ n·k/100**; **Pₖ = Lᵢ + [(n·k/100 − n_d)/n_c]·I**. Ej.: P75 de la ansiedad: 40·75/100 = 30 → crítico 11-15 → P75 = 10,5 + [(30 − 25)/8]·5 = **13,63**; P25: 10 → crítico 1-5 → P25 = 0,5 + (10/13)·5 = **4,35**.",
        "**Percentil de una puntuación**: se despeja k: **k = {[(Pₖ − Lᵢ)/I]·n_c + n_d}·100/n**. Si sale con decimales se redondea al **entero más próximo** (primer decimal ≥ 5 → hacia arriba; 91,5 → **P92** para X = 20). Si la puntuación es a la vez límite exacto superior de un intervalo e inferior del siguiente, **se puede usar cualquiera de los dos** y sale igual (10,5 → **P63**).",
        "**Cuartiles**: «tres valores de la distribución que dividen en cuatro partes de igual frecuencia»: **Q₁ = P25**, **Q₂ = P50 = Md**, **Q₃ = P75**. **Deciles**: «nueve valores que dividen en diez partes iguales»: D₁ = P10, D₂ = P20, …, **D₅ = P50 = Md**, …, D₉ = P90. Todos se calculan con la fórmula de los percentiles (con I = 1 si no hay intervalos)."
      ],
      ojo: "El **quinto decil** equivale a la **mediana** (y a Q₂ y P50). En el examen suelen pedir el **Q₁**, el **P75** o qué percentil corresponde a una puntuación de una tabla.",
      k: ["Percentil", "Pₖ = Lᵢ + [(nk/100 − n_d)/n_c]·I", "Cuartiles", "Deciles", "Baremos"]
    }
  ],
  examen: [
    "Del Tema 2 caen **2 o 3 preguntas** por examen, casi siempre de cálculo con la **Tabla 1** del examen (32 preguntas en el banco oficial).",
    "Lo más repetido: **media** de una tabla agrupada, **mediana**, **primer cuartil** y **P75**, **qué percentil corresponde a una puntuación** y la **moda** de un grupo.",
    "Teoría que cae: la moda es un índice de **tendencia central**; el índice para **ordinales** no es la media; el **5.º decil = mediana**; sumar una constante suma la constante a la media; la **media ponderada** de dos grupos.",
    "Si media y mediana son **muy distintas** → hay **valores atípicos**.",
    "Repasa la fórmula de Pₖ y que Lᵢ es el límite **exacto** y n_d la acumulada **anterior** al intervalo crítico."
  ]
};

window.RESUMENES["datos-3"] = {
  clave: [
    "**Varianza**: promedio de las desviaciones al cuadrado respecto a la media: **S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄²**. **Desviación típica** S = √S² (mismas unidades que la variable). Si **Y = bX + a → S²ᵧ = b²S²ₓ** y Sᵧ = |b|Sₓ.",
    "**Coeficiente de variación** CV = (S/X̄)·100: el índice para **comparar la dispersión** de grupos o variables. **Amplitud intercuartil** A_IQ = Q₃ − Q₁: para distribuciones **asimétricas**.",
    "**Pearson** A_P = (X̄ − Mo)/S (adimensional, solo **unimodales**). **Fisher** A_F = Σnᵢ(Xᵢ − X̄)³/(nS³), el mejor. > 0 positiva; < 0 negativa; 0 simétrica.",
    "**Curtosis** C_r = Σnᵢ(Xᵢ − X̄)⁴/(nS⁴) − 3: 0 meso, > 0 lepto, < 0 plati.",
    "**Diagrama de caja** (Tukey, 1977): caja Q₁-Q₃, línea en la Md; atípicos fuera de Q₁ − 1,5·A_IQ y Q₃ + 1,5·A_IQ. **Diferenciales** x = X − X̄ (media 0, misma varianza); **típicas** z = (X − X̄)/S (media 0, varianza 1)."
  ],
  secciones: [
    {
      h: "La variabilidad dice cuánto se parecen o se alejan las puntuaciones",
      m: "0.0",
      p: [
        "La **variabilidad o dispersión** «hace referencia al grado en que las puntuaciones se asemejan o diferencian entre sí, o se aproximan o alejan de una medida de tendencia central». Es tan importante como la tendencia central: dos distribuciones con la misma media pueden diferir mucho en dispersión. **Menos variabilidad = muestra más homogénea**; si todas las puntuaciones fueran iguales no habría variabilidad.",
        "Hay índices que miden cuánto difieren las puntuaciones **entre sí** (**amplitud total** y **amplitud intercuartil**) y otros que miden la dispersión **respecto a la media** (**varianza** y **desviación típica**). Para **comparar** distribuciones se usa el **coeficiente de variación**."
      ],
      k: ["Dispersión", "Homogénea", "Heterogénea"]
    },
    {
      h: "La amplitud total solo mira los dos extremos",
      m: "0.1",
      p: [
        "**Amplitud total, rango o recorrido** (AT): distancia entre la puntuación máxima y la mínima, **AT = X_máx − X_mín** (notas de 1 a 10 → 9). Con intervalos: LSE del intervalo máximo menos LIE del mínimo. Es muy sencilla pero **usa muy poca información** y **solo es sensible a los valores extremos**; se recomienda como información complementaria."
      ],
      k: ["AT = Xmáx − Xmín"]
    },
    {
      h: "La desviación media evita que las desviaciones se anulen con el valor absoluto",
      m: "0.2",
      p: [
        "El promedio de las desviaciones Σ(Xᵢ − X̄)/n no sirve porque **siempre vale 0**. Una solución es el valor absoluto: **desviación media DM = Σ|Xᵢ − X̄|/n**. Se usa muy poco porque el valor absoluto es **poco manejable matemáticamente**. La otra solución, elevar al cuadrado, da la varianza."
      ],
      k: ["DM = Σ|Xᵢ − X̄|/n"]
    },
    {
      h: "La varianza y la desviación típica son los índices de dispersión de referencia",
      m: "0.3",
      p: [
        "**Varianza (S²ₓ)**: «promedio de los cuadrados de las desviaciones de las puntuaciones con respecto a la media»: **S² = Σ(Xᵢ − X̄)²/n**, o de forma abreviada **S² = ΣXᵢ²/n − X̄²**. Primero se elevan al cuadrado las diferencias y después se promedian. Ej.: 5, 13, 4, 15, 3 (X̄ = 8) → S² = 124/5 = **24,8**.",
        "**Con tabla**: **S² = Σnᵢ(Xᵢ − X̄)²/n = Σnᵢ Xᵢ²/n − X̄² = Σpᵢ Xᵢ² − X̄²** (con intervalos, Xᵢ = punto medio). Ej.: notas (X̄ = 5,9): 1540/40 − 5,9² = 38,5 − 34,81 = **3,69**; ansiedad del grupo 1 (X̄ = 11,5): 3600/20 − 132,25 = **47,75**.",
        "La varianza está en las **unidades de la variable al cuadrado** (metros²). La **desviación típica** es «la raíz cuadrada positiva de la varianza»: **Sₓ = √S²ₓ**, y se expresa en las **mismas unidades que la variable**; por eso se usa más.",
        "**Propiedades**: 1) usan **todas** las puntuaciones; 2) miden la variabilidad **respecto a la media**, así que solo deben usarse si es apropiado usar la media; 3) **nunca son negativas** y solo valen **0 si todas las puntuaciones son iguales**; 4) con **Y = bX + a**: **S²ᵧ = b²S²ₓ** y **Sᵧ = |b|·Sₓ** (sumar o restar una constante no cambia la dispersión; multiplicar la multiplica por b² en la varianza y por |b| en la desviación típica).",
        "**Cuasivarianza**: **S²ₙ₋₁ = Σ(Xᵢ − X̄)²/(n − 1)**, y su raíz, la **cuasidesviación típica**. Se usan en **inferencia** como estimadores de la varianza y la desviación típica de la **población** (tema 10)."
      ],
      ojo: "Si te dan la varianza (64) y preguntan la desviación típica, es la raíz (**8**). Y no confundas: varianza = unidades **al cuadrado**; desviación típica = **mismas unidades**.",
      k: ["S² = ΣX²/n − X̄²", "Desviación típica", "S²ᵧ = b²S²ₓ", "Cuasivarianza (n − 1)"]
    },
    {
      h: "Para comparar la dispersión de grupos o variables se usa el coeficiente de variación",
      m: "0.4",
      p: [
        "Las variables suelen medirse en unidades distintas, así que no se pueden comparar sus varianzas o desviaciones típicas. Hace falta un **índice de variabilidad relativa** que no dependa de las unidades: el **coeficiente de variación**, **CV = (Sₓ/X̄)·100**, en **porcentaje**. Está definido para **X̄ > 0** y conviene darlo junto a la media y la desviación típica.",
        "**También para dos grupos en la misma variable** hace falta el CV; la desviación típica solo vale si **las medias son iguales**. Ej. del manual (ansiedad): grupo 1 con X̄ = 11,5 y S = 6,91 → **CV = 60,09 %**; grupo 2 con X̄ = 7,75 y S = 5,36 → **CV = 69,16 %**. El grupo 2 (tratamiento) es **más disperso**, aunque su desviación típica sea menor: mirando S se habría concluido lo contrario."
      ],
      ojo: "Típico de examen: χ con media 80 y DT 20 (CV = 25 %) frente a Y con media 60 y DT 10 (CV = 16,7 %) → **más dispersión en χ**. Si solo te dan las **medias** de dos grupos, **no se puede saber** cuál es más heterogéneo.",
      k: ["CV = S/X̄·100", "Variabilidad relativa", "Medias distintas"]
    },
    {
      h: "La amplitud intercuartil es la dispersión del 50 % central y va con la mediana",
      m: "0.5",
      p: [
        "Cuando la distribución es **asimétrica** no se aconsejan la media ni la varianza. El **índice resistente** de dispersión que acompaña a la **mediana** es la **amplitud o rango intercuartil**: **A_IQ = Q₃ − Q₁ = P75 − P25**. No informa de todas las puntuaciones, sino del **50 % comprendido entre el P25 y el P75**. Ej.: 13,63 − 4,35 = **9,28**."
      ],
      k: ["A_IQ = Q₃ − Q₁", "Índice resistente"]
    },
    {
      h: "La asimetría se mide con el índice de Pearson o con el de Fisher",
      m: "0.6",
      p: [
        "La asimetría indica el grado en que las puntuaciones se reparten por debajo y por encima de la tendencia central. **Índice de Pearson**: se basa en la relación entre la **media y la moda**: **A_P = (X̄ − Mo)/Sₓ**. Es **adimensional** (sin unidades) y se aplica a **distribuciones unimodales**. Simétrica: X̄ = Mo → **A_P = 0**. **Positiva**: X̄ > Mo → **A_P > 0**. **Negativa**: Mo > X̄ → **A_P < 0**. Ej.: X̄ = 9,625, Mo = 3, S = 6,54 → A_P = **1,01** (positiva).",
        "**Índice de Fisher**: se basa en las distancias a la media **elevadas al cubo**: **A_F = Σnᵢ(Xᵢ − X̄)³ / (n·S³ₓ)**. Tiene en cuenta **todas** las puntuaciones, por lo que **puede considerarse el mejor índice de asimetría**. A_F = 0 simétrica; **< 0 negativa**; **> 0 positiva**. Ej.: notas de Lengua (X̄ = 5,9; S = 1,92): −85,68/(40·7,078) = **−0,303** → asimétrica negativa."
      ],
      ojo: "El índice de Pearson **no se puede calcular si la distribución es bimodal**. Si una pregunta dice «concentración en la parte baja», el signo es **positivo** (X̄ > Mo).",
      k: ["A_P = (X̄ − Mo)/S", "Adimensional", "Unimodales", "Fisher: cubo", "Mejor índice"]
    },
    {
      h: "La curtosis compara el apuntamiento con el de la curva normal",
      m: "0.7",
      p: [
        "Tomando como referencia la **curva normal** (tema 8), el **índice de curtosis** usa las distancias a la media **a la cuarta potencia**: **C_r = Σnᵢ(Xᵢ − X̄)⁴ / (n·S⁴ₓ) − 3**. **C_r = 0 → mesocúrtica** (apuntamiento similar a la normal); **C_r > 0 → leptocúrtica** (más apuntada); **C_r < 0 → platicúrtica** (más aplastada). Ej.: 1508,866/(40·13,59) − 3 = 2,776 − 3 = **−0,224** → platicúrtica."
      ],
      k: ["C_r … − 3", "Mesocúrtica = 0", "Leptocúrtica > 0", "Platicúrtica < 0"]
    },
    {
      h: "El diagrama de caja muestra la asimetría y los valores atípicos",
      m: "0.8",
      p: [
        "El **diagrama de caja** o **de caja y bigotes** (box-plot, box and whiskers) fue propuesto por **Tukey (1977)**. Sirve para estudiar la **asimetría** de una variable cuantitativa y detectar **valores atípicos** (outliers), con datos sin agrupar.",
        "La **caja** va de Q₁ a Q₃: su altura es la **amplitud intercuartil**. Dentro, una línea marca la **mediana** (Q₂). Los **bigotes** llegan a los valores **mínimo y máximo** que no son atípicos. **Límites**: **Lᵢ = Q₁ − 1,5·A_IQ** y **Lₛ = Q₃ + 1,5·A_IQ**; lo que queda fuera es atípico y se dibuja como un **círculo pequeño**. Puede ir en vertical u horizontal.",
        "Ej. del manual: grupo 1 (Q₁ = 5,5; Md = 12; Q₃ = 15,5; A_IQ = 10; Lₛ = 30,5; Lᵢ = −9,5; máx 30, mín 3) → sin atípicos. Grupo 2 (Q₁ = 4,75; Md = 7,5; Q₃ = 10,17; A_IQ = 5,42; Lₛ = 18,3) → **22 es atípico** y el bigote acaba en **17**. En los dos el bigote superior es más largo → asimetría.",
        "**Leer la asimetría**: bigotes de la misma longitud y mismo número de atípicos a ambos lados → **aproximadamente simétrica**; bigotes iguales pero **más atípicos en una cola** → asimetría (**Pardo, Ruiz y San Martín, 2009**); **bigotes de distinta longitud** → asimétrica (bigote superior más largo = asimetría positiva)."
      ],
      ojo: "En los exámenes suelen dar un diagrama de caja y pedir la **A_IQ** (lado de la caja: Q₃ − Q₁), la **mediana**, si hay **atípicos** o la **forma** de la distribución.",
      k: ["Tukey 1977", "Caja = A_IQ", "Q₁ − 1,5·A_IQ", "Q₃ + 1,5·A_IQ", "Atípicos"]
    },
    {
      h: "Las puntuaciones típicas permiten comparar sujetos y variables distintas",
      m: "0.9",
      p: [
        "Las **puntuaciones directas** (Xᵢ) dan poca información: no sabemos si un valor es alto o bajo sin el promedio del grupo. La **puntuación diferencial** es **xᵢ = Xᵢ − X̄** (minúscula): indica si la puntuación coincide con la media, es inferior o superior. Propiedades: **a) su media es 0**; **b) su varianza es igual a la de las directas**.",
        "Dos diferenciales iguales pueden significar cosas distintas según la varianza, así que se usan las **puntuaciones típicas o tipificadas**: **zᵢ = xᵢ/Sₓ = (Xᵢ − X̄)/Sₓ**. **Tipificación** es el proceso de obtenerlas. Una típica indica **el número de desviaciones típicas que se aparta de la media**. Propiedades: **a) media 0**; **b) varianza 1**. Reflejan las relaciones con **independencia de la unidad de medida**: permiten comparar a un sujeto en dos variables y a sujetos distintos en pruebas distintas.",
        "**Transformar típicas**: si V = a + b·z, la media es **a** y la varianza **b²** (V = 14 + 4z → media 14 y varianza **16**; I = 25 + 10·H → media 25 y varianza **100**)."
      ],
      ojo: "Afirmación FALSA típica: «la varianza de las puntuaciones diferenciales es siempre 1». La de las **diferenciales** es igual a la de las directas; la de las **típicas** es 1.",
      k: ["Diferencial x = X − X̄", "Típica z", "Media 0, varianza 1", "Tipificación"]
    }
  ],
  examen: [
    "Del Tema 3 caen **2 o 3 preguntas** por examen (30 en el banco oficial).",
    "Lo más repetido: **amplitud intercuartil** (con tabla o leída de un **diagrama de caja**), **varianza o desviación típica** de una tabla, **coeficiente de variación** para decidir qué grupo o variable es más disperso, **forma** de la distribución y **puntuación típica**.",
    "Teoría que cae: características del índice de **Pearson** (adimensional, unimodales), **curtosis 0 = mesocúrtica**, propiedades de las **diferenciales** (media 0) y **típicas** (media 0, varianza 1), y **transformaciones lineales** de típicas (I = 25 + 10H → media 25, varianza 100).",
    "Si solo te dan medias, **no se puede saber** qué grupo es más heterogéneo."
  ]
};

window.RESUMENES["datos-4"] = {
  clave: [
    "**Tabla de contingencia**: frecuencias **conjuntas** (nᵢⱼ, dos características a la vez), **marginales** (totales de una sola variable) y distribuciones **condicionadas** (una fila o una columna). Porcentajes del **total**, **por fila** y **por columna**.",
    "**χ² = ΣΣ(nₑ − nₜ)²/nₜ**, con **nₜ = total fila × total columna / n**. De 0 a +∞; **0 = independencia**; no mide la intensidad y depende de n.",
    "**C = √[χ²/(χ² + n)]**, entre 0 y < 1; **C_máx = √[(k − 1)/k]** si filas = columnas (2 × 2 → **0,707**).",
    "**V = √[χ²/(n(m − 1))]**, de 0 a 1 (0,6 ≈ máximo habitual). **φ = (n₁₁n₂₂ − n₁₂n₂₁)/√(n₁₊n₂₊n₊₁n₊₂)**, de −1 a 1, solo **dicotómicas**; = V en valor absoluto.",
    "**Spearman**: r_s = 1 − 6Σd²/[n(n² − 1)], para **ordinales** o cuantitativas **no normales**; de −1 a +1."
  ],
  secciones: [
    {
      h: "El tipo de las dos variables decide cómo se estudia su relación",
      m: "0.0",
      p: [
        "**Dos cualitativas** (¿sexo y trastorno?): el estadístico **χ²** para ver si son independientes y coeficientes para la fuerza de la asociación. **Dos ordinales**: si tienen pocos valores, como las cualitativas; si tienen muchos, **Spearman**. **Dos cuantitativas** (motivación y rendimiento): **Pearson** y **regresión** para predecir (tema 5). **Una dicotómica y una cuantitativa** (una pregunta del examen y la nota total): **biserial puntual** (tema 5). Comparar dos terapias en ansiedad exige comparar medias o variabilidad entre grupos."
      ],
      k: ["χ²", "Spearman", "Pearson", "Biserial puntual"]
    },
    {
      h: "Hay asociación cuando la distribución de una variable cambia según los valores de la otra",
      m: "0.1",
      p: [
        "Una variable es cualitativa cuando solo tiene categorías **no ordenadas** (dicotómicas o politómicas); también se tratan así las variables de mayor nivel que se han **categorizado**. Hay **asociación** si existe «algún tipo de tendencia o patrón de emparejamiento entre los distintos valores»: formalmente, **la distribución de los valores de una variable difiere en función de los valores de la otra** (nacionalidad de los turistas y tipo de alojamiento). Se estudia con tres estrategias: **tabla de contingencia**, **análisis gráfico** e **índices globales de asociación**."
      ],
      k: ["Asociación", "Patrón de emparejamiento"]
    },
    {
      h: "La tabla de contingencia cruza las dos variables y da frecuencias conjuntas, marginales y condicionadas",
      m: "0.2",
      p: [
        "La **tabla de contingencia** (o de doble entrada) «es una forma de ordenar los datos para estudiar la relación entre variables con pocas categorías»: una distribución de frecuencias clasificada por los valores de las dos variables (una en filas y otra en columnas). Ej.: sexo × grupo con 40 estudiantes: hombres 14 control y 9 experimental (23); mujeres 6 y 11 (17); 20 y 20 por grupo.",
        "**Frecuencias conjuntas (nᵢⱼ)**: «número de individuos que toman el valor xᵢ en la variable X, e yⱼ en la variable Y»; su suma es n. **Frecuencias marginales**: «los totales de cada valor de una única variable» (n_i+ de filas y n_+j de columnas; 23 hombres). **Distribución marginal**: la de una variable prescindiendo de la otra. **Distribución condicionada**: las observaciones de cada valor de una variable **al imponer que la otra tome un valor determinado** (una fila o una columna).",
        "Tres porcentajes: **del total** (nᵢⱼ/n·100); **condicionado a X o por fila** (sobre el total de la fila: distribución condicional de filas; los hombres: 60,87 % control y 39,13 % experimental); **condicionado a Y o por columna** (sobre el total de la columna: el grupo control es 70 % hombres y 30 % mujeres). Los porcentajes **eliminan la influencia del tamaño** de la muestra y de los marginales.",
        "**Relación asimétrica**: una variable es **factor explicativo** de la otra (el sexo puede explicar el bachillerato elegido, no al revés) → los porcentajes se calculan **en el sentido de la variable explicativa** (si está en filas, por fila). **Relación simétrica** (sexo y grupo asignado al azar) → cualquier porcentaje."
      ],
      ojo: "Preguntas repetidas: «el total de personas tratadas» o «el número de alumnos que ha hecho la PEC» es una frecuencia **marginal**; «personas sin contacto intergrupal y con prejuicio medio» es **conjunta**. Para estudiar la relación hay que mirar las distribuciones **condicionadas**.",
      k: ["Conjunta nᵢⱼ", "Marginal", "Condicionada", "% por fila", "% por columna", "Relación asimétrica"]
    },
    {
      h: "Los diagramas de barras conjuntos pueden ser adosados o apilados",
      m: "0.3",
      p: [
        "El **diagrama de barras conjunto** es apropiado cuando **al menos una** de las variables es cualitativa: una variable en el eje horizontal y la otra con colores o tramas. **Barras adosadas**: para cada valor de X, una barra junto a otra por cada valor de Y; permite comparar rápido; suele ir en porcentajes del total o condicionales (en el eje se suele poner la variable con más valores). **Barras apiladas**: **una barra por cada valor**, dividida en colores; es **la más adecuada para porcentajes condicionados** (cada barra suma 100 %)."
      ],
      k: ["Barras adosadas", "Barras apiladas"]
    },
    {
      h: "El χ² compara las frecuencias observadas con las que habría si las variables fueran independientes",
      m: "0.4",
      p: [
        "Hay **independencia** cuando no existe patrón de relación. El **χ²** compara las **frecuencias empíricas u observadas (nₑ)** con las **teóricas o esperadas (nₜ)**, las que habría si las variables fueran independientes: **χ² = ΣΣ(nₑ − nₜ)²/nₜ**. La frecuencia teórica de cada casilla es **nₜ = (total fila × total columna)/n** (23·20/40 = **11,5**; 17·20/40 = 8,5). Sexo × grupo: χ² = 0,543 + 0,543 + 0,735 + 0,735 = **2,556**. Sexo × bachillerato: **2,985**.",
        "**Características**: adopta valores **entre 0 y +∞** (nunca negativo); **solo vale 0 si nₑ = nₜ en todas las casillas**; necesita **n relativamente grande**: frecuencia esperada **≥ 5 en aproximadamente el 80 %** de las casillas y **≥ 1** en todas; **sirve para valorar la independencia, pero no para medir la intensidad**, porque el tamaño de la muestra y el número de categorías influyen en su valor.",
        "**Limitaciones**: no tiene máximo (no sabemos si 2,556 es poco o mucho sin inferencia); si se **multiplican todas las frecuencias por una constante, χ² aumenta** aunque las proporciones sean idénticas, así que solo se compara en tablas del **mismo tamaño I × J y con el mismo n**. Por eso se crearon C, V y φ, que son **índices globales** (resumen la tabla en un número, pero no muestran el detalle entre categorías)."
      ],
      ojo: "En el examen se pide el **valor aproximado de χ²** o de una **frecuencia teórica** («mejorar y recibir el fármaco B bajo independencia»). Calcula cada nₜ con los marginales y no olvides ninguna casilla.",
      k: ["nₑ empírica", "nₜ = fila × columna / n", "χ² ≥ 0", "≥ 5 en el 80 %", "Independencia, no intensidad"]
    },
    {
      h: "El coeficiente C de contingencia nunca llega a 1 y su máximo depende del tamaño de la tabla",
      m: "0.5",
      p: [
        "**C = √[χ²/(χ² + n)]**, derivado de χ² y aplicable a tablas de **cualquier dimensión**. Toma valores **≥ 0 y < 1**: 0 cuando χ² = 0 y **nunca llega a 1** (haría falta n = 0). Cuanto mayor, más relación.",
        "Es especialmente útil cuando **filas = columnas = k**, porque entonces se conoce su máximo: **C_máx = √[(k − 1)/k]**: **2 × 2 → 0,707**; **3 × 3 → 0,816**. Ej.: sexo × bachillerato (2 × 3): C = √(2,985/42,985) = **0,263**, pero sin máximo conocido; sin Artes (2 × 2, n = 34, χ² = 2,846): **C = 0,277** frente a **0,707** → relación entre baja y moderada."
      ],
      k: ["C = √[χ²/(χ² + n)]", "C < 1", "C_máx = √[(k − 1)/k]", "0,707"]
    },
    {
      h: "La V de Cramer va de 0 a 1 y un 0,3 ya es un valor intermedio",
      m: "0.6",
      p: [
        "**V = √[χ²/(n·(m − 1))]**, donde **m es el menor entre el número de filas y de columnas**. Vale **0** con independencia perfecta y **1** con asociación perfecta. En la práctica es raro encontrar valores cercanos a 1 y pocas veces se alcanza **0,6**, que se toma como **máximo habitual**: un **0,3** se interpreta como **valor intermedio**, no bajo. Ej.: sexo × grupo, V = √(2,556/40) = **0,253**: bajo pero cerca de intermedio."
      ],
      k: ["V = √[χ²/(n(m − 1))]", "m = mín(filas, columnas)", "0,6 máximo habitual"]
    },
    {
      h: "El coeficiente φ es para dos variables dicotómicas y tiene signo",
      m: "0.7",
      p: [
        "**φ (phi)** se aplica a **variables dicotómicas** (tabla **2 × 2**): **φ = (n₁₁·n₂₂ − n₁₂·n₂₁)/√(n₁₊·n₂₊·n₊₁·n₊₂)**. Puede valer **entre −1 y 1**: **positivo** si n₁₁·n₂₂ > n₁₂·n₂₁ (los sujetos tienden a estar en 1 en las dos variables o en 0 en las dos) y **negativo** en caso contrario (1 en una y 0 en la otra).",
        "Equivale al **coeficiente de Pearson aplicado a dos dicotómicas** y da el **mismo valor absoluto que la V de Cramer**. Ej.: (14·11 − 9·6)/√(23·17·20·20) = 100/395,47 = **0,253**. Existe una variante para politómicas, pero **no tiene valor máximo** y se desaconseja.",
        "Diferencias entre φ y χ²: el **rango de valores** (φ de −1 a 1; χ² de 0 a ∞) y el **número de niveles** de las variables (φ solo para dicotómicas)."
      ],
      ojo: "Ejemplo de examen: 100 alumnos, 70 aprueban las dos, 10 suspenden las dos, 10 aprueban X y suspenden Y (y, por tanto, 10 al revés): φ = (70·10 − 10·10)/√(80·20·80·20) = 600/1600 = **0,375 ≈ 0,38**. Para estado civil × sexo **no** se usaría φ (estado civil es politómica).",
      k: ["φ dicotómicas", "Entre −1 y 1", "= Pearson con 0/1", "= |V|"]
    },
    {
      h: "Spearman correlaciona rangos y sirve para ordinales y para cuantitativas no normales",
      m: "0.8",
      p: [
        "En las ordinales se puede ordenar pero no medir distancias. Con **pocos valores** se usan tablas de contingencia (para la fuerza, índices ordinales como la **d de Sommers** o **Gamma**, que no entran). Con **muchos valores**, el **coeficiente de Spearman** o la **tau-b de Kendall** (el manual solo ve Spearman).",
        "**Spearman** se basa en los **rangos** y no en los valores; es apropiado para **variables ordinales o cuantitativas que no tengan distribución normal**. Se ordena cada variable por separado y se asigna un rango; con **empates**, el **rango promedio**. **r_s = 1 − 6Σdᵢ²/[n(n² − 1)]**, con **dᵢ = rango(Xᵢ) − rango(Yᵢ)**. Ej.: dificultades lectoras y nota de Lengua (Σd² = 298, n = 10): 1 − 1788/990 = **−0,806**.",
        "Va de **−1 a +1**: **r_s > 0** relación directa; **r_s < 0** inversa; **≈ 0** apenas relación. El **signo** da la dirección y el **valor absoluto** la fuerza. Sin empates coincide con el **Pearson aplicado a los rangos**; con empates se recomienda Pearson sobre los rangos."
      ],
      ojo: "Propiedad de Spearman que cae: su **rango va de −1 a +1** (no es para nominales ni exige normalidad). Para ordenar a cinco tenistas en dos rankings → **Spearman = 0,5**.",
      k: ["Rangos", "Rango promedio", "r_s = 1 − 6Σd²/[n(n² − 1)]", "No normales", "Kendall"]
    }
  ],
  examen: [
    "Del Tema 4 cae **al menos 1 pregunta** por examen, casi siempre con la **Tabla 2** (30 en el banco oficial).",
    "Lo más repetido: **valor aproximado de χ²**, **C de contingencia** (y su **máximo**: 0,707 en 2 × 2), **V de Cramer** y **φ**. Calcula bien las frecuencias teóricas (fila × columna / n).",
    "Teoría que cae: clasificar una frecuencia como **marginal, conjunta o condicional**; qué hay que mirar para ver la relación (**distribuciones condicionadas**); para qué sirve **φ** (dicotómicas); diferencias entre φ y χ²; propiedades de **Spearman** (−1 a +1) y cuándo usarlo (ordinales o cuantitativas no normales).",
    "Recuerda: **covarianzas** de variables con unidades distintas **no se comparan**."
  ]
};

window.RESUMENES["datos-5"] = {
  clave: [
    "**Diagrama de dispersión**: relación lineal **directa**, **inversa**, **nula** o **no lineal** (Yerkes-Dodson, U invertida).",
    "**Covarianza** Sₓᵧ = ΣXY/n − X̄Ȳ: signo de la relación, pero **sin máximo** y dependiente de las unidades. **Pearson** rₓᵧ = Sₓᵧ/(SₓSᵧ), de **−1 a +1**, simétrico, invariante (en valor absoluto) a transformaciones lineales; **solo relaciones lineales**; correlación ≠ causalidad.",
    "Casos de Pearson: **Spearman** (rangos), **φ** (dos dicotómicas) y **biserial puntual** r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(pq) (dicotómica × cuantitativa).",
    "**Regresión** (Galton): **Y' = a + bX**, **b = r·Sᵧ/Sₓ**, **a = Ȳ − bX̄**; mínimos cuadrados. Es **asimétrica**.",
    "**r²** = proporción de varianza de Y explicada; **varianza error** S²ᵧ.ₓ = ΣE²/n; **S²ᵧ = S²ᵧ' + S²ᵧ.ₓ**; **1 − r² = S²ᵧ.ₓ/S²ᵧ**."
  ],
  secciones: [
    {
      h: "El diagrama de dispersión muestra si la relación es directa, inversa, nula o no lineal",
      m: "0.0",
      p: [
        "Las cuantitativas tienen unidad de medición común y constante. El **diagrama de dispersión** o **nube de puntos** sitúa una variable en abscisas y otra en ordenadas y marca un punto por cada par de datos (horas de estudio y nota de la PAU: hay relación, con excepciones como el estudiante que estudió 10 horas y sacó un 1).",
        "**Relación lineal directa**: los valores altos en Y tienden a emparejarse con valores altos en X, los intermedios con intermedios y los bajos con bajos. **Inversa**: valores altos en Y con bajos en X y viceversa (calorías ingeridas y gravedad de la anorexia). **Nula**: no hay emparejamiento sistemático (edad y motivación de estudiantes de la UNED).",
        "**No lineal**: según la **ley de Yerkes-Dodson**, activación y rendimiento forman una **U invertida** (para cada tarea hay un nivel óptimo de activación). Hay relación, pero **curvilínea**: la covarianza y Pearson **no sirven** porque solo detectan relaciones lineales (aquí r = −0,079)."
      ],
      ojo: "Pregunta de examen: un diagrama «con forma de V» no se estudia con Pearson (no es lineal); uno con nube descendente sí (relación lineal inversa).",
      k: ["Nube de puntos", "Directa", "Inversa", "Nula", "Yerkes-Dodson", "Curvilínea"]
    },
    {
      h: "La covarianza da el sentido de la relación lineal, pero no se puede interpretar su tamaño",
      m: "0.1",
      p: [
        "La **covarianza** es la variación conjunta de dos variables: **Sₓᵧ = Cov(X, Y) = ΣXᵢYᵢ/n − X̄·Ȳ**. Es **positiva** si la relación es directa, **negativa** si es inversa y **en torno a 0** si es nula; su valor absoluto crece cuanto más lineal es la nube. Ej.: calorías y anorexia: 33000/10 − 1290·3,3 = **−957**; edad y motivación: 1850/10 − 37·5 = **0**.",
        "**Limitación grave** (como χ²): se desconocen sus valores mínimo y máximo, y **depende de las unidades**, así que no permite valorar el grado de relación ni comparar covarianzas de variables distintas (2450 frente a 245)."
      ],
      k: ["Sₓᵧ = ΣXY/n − X̄Ȳ", "Sin máximo", "Depende de las unidades"]
    },
    {
      h: "El coeficiente de Pearson mide la relación lineal entre −1 y +1",
      m: "0.2",
      p: [
        "**rₓᵧ = Sₓᵧ/(Sₓ·Sᵧ)** (cociente entre la covarianza y el producto de las desviaciones típicas; útil si ya tienes esos cálculos) o **rₓᵧ = [nΣXY − ΣXΣY]/{√[nΣX² − (ΣX)²]·√[nΣY² − (ΣY)²]}** (más rápida con los datos directos). Ej.: motivación y rendimiento: Sₓᵧ = 3,98, Sₓ = 2,498, Sᵧ = 2,135 → **r = 0,746**; calorías y anorexia → **−0,885**.",
        "Se interpreta mirando primero el **valor absoluto** (fuerza) y luego el **signo** (dirección): **r > 0** relación lineal **directa**; **r < 0** **inversa**; **r ≈ 0** apenas relación **lineal**. Va siempre de **−1 a +1**: ±1 es correlación lineal **perfecta**.",
        "**Características**: **simétrico** (rₓᵧ = rᵧₓ); su **valor absoluto no cambia con transformaciones lineales** (con Y₂ = 2Y + 3 la correlación con X sigue siendo −0,885) y si una variable es transformación lineal de la otra, **r = ±1** (Y con Y₂: 1); **correlación no implica causalidad** (para hablar de causa hace falta un **diseño experimental**); puede deberse a **terceras variables** (estatura y razonamiento abstracto en niños de Primaria, por la edad).",
        "Un r cercano a 0 dice que **no hay relación lineal**, pero **no descarta** otra relación no lineal."
      ],
      k: ["r = Sₓᵧ/(SₓSᵧ)", "−1 a +1", "Simétrico", "Transformación lineal", "Correlación ≠ causalidad", "Terceras variables"]
    },
    {
      h: "Spearman, φ y la biserial puntual son casos particulares de Pearson",
      m: "0.3",
      p: [
        "Son fórmulas derivadas de Pearson que se desarrollaron porque eran **más rápidas de calcular**. **Ordinales**: Spearman es Pearson aplicado a **rangos**; sin empates dan lo mismo (−0,806); **con empates no coinciden** y hay que usar **Pearson sobre los rangos** (nivel de estudios de la madre y nota: r_s = 0,703 frente a **r = 0,683**, que es el bueno).",
        "**Dicotómicas**: **φ** es Pearson con las variables codificadas **0 y 1**; se calcula más rápido con la tabla de contingencia (0,253 con las dos fórmulas).",
        "**Dicotómica y cuantitativa**: **correlación biserial puntual**, **r_bp = [(X̄ₚ − X̄_q)/Sₓ]·√(p·q)**. **X̄ₚ** = media en X del grupo codificado con **1**; **X̄_q** = media del grupo con **0**; **Sₓ** = desviación típica de **todos**; **p** y **q** = proporciones de unos y de ceros. Muy usada en **Psicometría**. Ej.: sexo (chicas = 1) y horas de estudio: (13,75 − 7,833)/4,238·√(0,4·0,6) = **0,684**, igual que Pearson.",
        "Si la variable es **dicotomizada** (hay un **continuo latente**, como el peso alto o bajo) se usa la **correlación biserial**, no la biserial puntual. El sexo es dicotómica (sin continuo latente)."
      ],
      ojo: "Pregunta acertada/fallada (1/0) frente a la nota del examen → **biserial puntual**. Con datos de un ejercicio del manual: 0,691.",
      k: ["Pearson sobre rangos", "φ con 0/1", "r_bp", "Dicotomizada → biserial"]
    },
    {
      h: "La tabla 5.3 resume qué coeficiente usar según el tipo de variable",
      m: "0.4",
      p: [
        "**Cualitativa dicotómica × cualitativa dicotómica**: χ², C de contingencia, V de Cramer, **φ**, **Q de Yule** y **Kappa**. **Cualitativa (dicotómica o politómica) × politómica u ordinal**: χ², **C** y **V**. **Ordinal × ordinal**: χ², C, V, **Spearman**, **Kendall** y **Goodman y Kruskal**. **Cuantitativa × dicotómica**: **biserial puntual** (y biserial). **Cuantitativa × cuantitativa**: **covarianza** y **Pearson**. Si una cuantitativa no es normal, Spearman.",
        "En el curso se estudian: χ², C, V, φ, Spearman, covarianza, Pearson y biserial puntual."
      ],
      ojo: "Ejemplos rápidos de examen: sintomatología y desempleo (categorías) → **χ²**; etapa educativa y sexo → **C de contingencia**; cuantitativas no normales → **Spearman**; φ solo para **dicotómicas**.",
      k: ["Q de Yule", "Kappa", "Kendall", "Goodman y Kruskal", "Tabla 5.3"]
    },
    {
      h: "La regresión predice Y a partir de X con la recta que mejor se ajusta",
      m: "0.5",
      p: [
        "El concepto viene de **Sir Francis Galton (1822-1911)**: los hijos de padres altos eran más altos que el promedio pero no tanto como sus padres, y los de padres bajos, más bajos que el promedio pero no tanto: **regresión a la media**. Buscó una ecuación para estimar una variable desde otra: una **recta**, **Y'ᵢ = a + bXᵢ**.",
        "**Correlación y regresión**: la correlación es **simétrica** (mismo estatus de las variables); en la regresión la relación es **asimétrica o direccional**: una es **predictora** (X) y otra **criterio** o pronosticada (Y'), y no es igual la recta de Y sobre X que la de X sobre Y. Fases: **1) identificar** el modelo (calcular a y b), **2) valorarlo** (capacidad predictiva) y **3) aplicarlo**.",
        "**a (origen)**: valor de Y cuando X = 0, donde la recta corta el eje de ordenadas: **a = Ȳ − bX̄**. **b (pendiente)**: cuánto cambia Y por cada aumento de una unidad en X: **b = [nΣXY − ΣXΣY]/[nΣX² − (ΣX)²] = rₓᵧ·Sᵧ/Sₓ**. Ej.: b = 398/624 = 0,638; a = 5,2 − 0,638·6,6 = 0,989 → **Y' = 0,989 + 0,638X**; con X = 5 → **Y' = 4,179**.",
        "Toda predicción tiene **error**: **Yᵢ = a + bXᵢ + Eᵢ**, con **Eᵢ = Yᵢ − Y'ᵢ**. El **criterio de mínimos cuadrados** da los a y b que hacen **mínima la suma de los errores al cuadrado**: la recta que se ajusta a la nube con **menos error** (Amón, 1999)."
      ],
      k: ["Galton", "Regresión a la media", "Y' = a + bX", "Asimétrica", "b = r·Sᵧ/Sₓ", "a = Ȳ − bX̄", "Mínimos cuadrados"]
    },
    {
      h: "El modelo se valora con la varianza error y el coeficiente de determinación",
      m: "0.6",
      p: [
        "Que la recta sea la de mejor ajuste no garantiza que prediga bien: primero conviene mirar el diagrama de dispersión. **Varianza error**: varianza de los errores al pronosticar Y desde X: **S²_E = S²ᵧ.ₓ = ΣEᵢ²/n − Ē²**, también llamada **error cuadrático medio**. Cuanto **menor**, mejores pronósticos (ej.: 20,213/10 = **2,021**).",
        "**Coeficiente de determinación**: en regresión simple es **r²ₓᵧ**: «la proporción de varianza de la variable pronosticada o criterio (Y) que es explicada por el modelo lineal». No depende de las unidades y va de **0** (capacidad predictiva nula) a **1** (sin error). Ej.: 0,746² = **0,557** (el 55,7 % del rendimiento se explica por la motivación); −0,885² = 0,783; edad-motivación 0; arousal-rendimiento 0,006.",
        "**Propiedades del modelo**: la pendiente tiene **el mismo signo que r**; **la media de los errores es 0**; **la media de los pronósticos es igual a la media de Y**; **S²ᵧ = S²ᵧ' + S²ᵧ.ₓ** (4,56 = 2,538 + 2,022); **r² = S²ᵧ'/S²ᵧ**; **1 − r² = S²ᵧ.ₓ/S²ᵧ**, la proporción **no explicada** (0,443)."
      ],
      ojo: "Si r = 0,6, el porcentaje de varianza de Y explicado por X es **36 %** (no 60 %). Y la varianza de los pronósticos es r²·S²ᵧ.",
      k: ["Varianza error", "Error cuadrático medio", "r² explicada", "1 − r² no explicada", "S²ᵧ = S²ᵧ' + S²ᵧ.ₓ"]
    },
    {
      h: "Con dos predictoras la predicción mejora: regresión múltiple",
      m: "0.7",
      p: [
        "Los modelos con **varias predictoras** suelen ser más realistas: es raro que un criterio se prediga con una sola variable. El manual no da las fórmulas de los coeficientes (se calculan con software), pero sí la del **coeficiente de determinación con dos predictoras**: **R²ᵧ.ₓ₁ₓ₂ = (r²ᵧₓ₁ + r²ᵧₓ₂ − 2·rᵧₓ₁·rᵧₓ₂·rₓ₁ₓ₂)/(1 − r²ₓ₁ₓ₂)**. Se apoya en una **matriz de correlaciones** (tantas filas y columnas como variables).",
        "Ej.: calificación de la PAU con horas de estudio (r = 0,584 → r² = 0,341; Y' = 2,82 + 0,292X) y ansiedad (r = −0,793 → r² = 0,629; Y' = 8,36 − 0,239X), con r entre predictoras = −0,185: **R² = 0,799/0,966 = 0,827**. Juntas explican el **82,7 %**, mucho más que por separado. Y' = 5,714 + 0,226X₁ − 0,214X₂."
      ],
      k: ["R² múltiple", "Matriz de correlaciones", "82,7 %"]
    }
  ],
  examen: [
    "Del Tema 5 caen **2 o 3 preguntas** por examen: covarianza o Pearson con una tabla, una **predicción con la recta** y el **error cuadrático medio** (enero de 2026).",
    "PsicotestUNED tiene un test de **50 preguntas solo sobre qué coeficiente usar** según el tipo de variable (tabla 5.3): dos cuantitativas → **Pearson**; ordinales o rankings → **Spearman**; dicotómica y cuantitativa → **biserial puntual**; dos dicotómicas → **φ** (también Q de Yule y Kappa); politómicas → **C o V**.",
    "Teoría que cae: correlación ≠ causalidad, Pearson solo detecta relaciones **lineales**, no cambia con transformaciones lineales, **r² = proporción explicada** y **1 − r² = no explicada**, la pendiente tiene el signo de r.",
    "Fórmulas que hay que llevar sabidas: Sₓᵧ = ΣXY/n − X̄Ȳ; r = Sₓᵧ/(SₓSᵧ); b = r·Sᵧ/Sₓ; a = Ȳ − bX̄; S²ᵧ.ₓ = S²ᵧ(1 − r²)."
  ]
};
