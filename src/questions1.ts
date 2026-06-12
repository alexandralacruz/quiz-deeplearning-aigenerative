export type Level = "basic" | "advanced" | "professional";

export interface Question {
  id: number;
  level: Level;
  week: number;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    level: "basic",
    week: 1,
    text: "¿Cuál es el papel del descenso de gradiente en el entrenamiento de redes neuronales?",
    options: [
      "Aumentar el valor de la función de pérdida en cada paso",
      "Ajustar los pesos de la red para minimizar la función de pérdida",
      "Seleccionar la arquitectura óptima del modelo automáticamente",
      "Normalizar los datos de entrada antes del entrenamiento",
      "Calcular la precisión del modelo sobre el conjunto de validación",
      "Inicializar los pesos con valores aleatorios pequeños",
    ],
    answer: 1,
    explanation:
      "El descenso de gradiente calcula el gradiente de la función de pérdida respecto a cada parámetro y ajusta los pesos en la dirección que reduce el error.",
  },
  {
    id: 2,
    level: "basic",
    week: 2,
    text: "¿Qué operación fundamental distingue a una CNN de una red totalmente conectada?",
    options: [
      "La normalización por lotes (batch normalization)",
      "El uso de funciones de activación ReLU",
      "La operación de convolución con filtros de pesos compartidos",
      "El uso de capas de dropout para regularización",
      "El uso de capas de pooling para reducción de dimensionalidad",
      "La retropropagación del error a través de la red",
    ],
    answer: 2,
    explanation:
      "La convolución aplica filtros de pesos compartidos sobre regiones locales de la imagen, reduciendo parámetros y capturando características espaciales jerárquicas.",
  },
  {
    id: 3,
    level: "basic",
    week: 1,
    text: "¿Cuál de los siguientes NO es un modelo generativo cubierto en el syllabus?",
    options: [
      "GAN (Generative Adversarial Network)",
      "VAE (Variational Autoencoder)",
      "Modelo de Difusión (DDPM)",
      "CNN ResNet para clasificación",
      "Transformer autoregresivo (GPT)",
      "NeRF (Neural Radiance Field)",
    ],
    answer: 3,
    explanation:
      "ResNet es un modelo discriminativo para clasificación. GAN, VAE y modelos de difusión son los tres paradigmas generativos principales del curso.",
  },
  {
    id: 4,
    level: "basic",
    week: 3,
    text: "¿Qué problema de las RNN motivó principalmente el desarrollo de la arquitectura Transformer?",
    options: [
      "Las RNN no pueden procesar texto en absoluto",
      "Las RNN tienen dificultad para capturar dependencias de largo alcance (vanishing gradient)",
      "Las RNN requieren demasiada memoria GPU",
      "Las RNN no son compatibles con PyTorch",
      "Las RNN solo pueden procesar secuencias de largo fijo",
      "Las RNN no soportan mecanismos de atención interna",
    ],
    answer: 1,
    explanation:
      "El vanishing gradient impide que las RNN retengan información de tokens lejanos, limitando la comprensión del contexto largo.",
  },
  {
    id: 5,
    level: "advanced",
    week: 3,
    text: "En la arquitectura Transformer, ¿qué representan las matrices Q, K y V en el mecanismo de atención?",
    options: [
      "Q es la entrada, K es el kernel de convolución, V es la salida",
      "Q busca información relevante, K define qué información está disponible, V contiene el contenido a recuperar",
      "Q, K y V son tres capas de normalización independientes",
      "Q es el encoder, K es el decoder, V es el vector de posición",
      "Q es la consulta del usuario, K es la clave de API, V es la respuesta generada",
      "Q, K y V son hiperparámetros de la función de activación",
    ],
    answer: 1,
    explanation:
      "En self-attention, Q representa lo que el token actual 'busca', K los tokens disponibles para match, y V el contenido real mezclado según los scores Q·Kᵀ.",
  },
  {
    id: 6,
    level: "advanced",
    week: 4,
    text: "¿Cuál es la diferencia fundamental entre el proceso forward y reverse en un modelo de difusión (DDPM)?",
    options: [
      "Forward entrena el modelo, reverse lo evalúa",
      "Forward agrega ruido gaussiano progresivamente a los datos; reverse aprende a hacer denoising paso a paso para generar imágenes",
      "Forward es la fase de inferencia, reverse es el backpropagation",
      "Forward comprime la imagen, reverse la clasifica",
      "Forward genera imágenes desde ruido, reverse las evalúa con un discriminador",
      "Forward usa una U-Net, reverse usa un Transformer decoder",
    ],
    answer: 1,
    explanation:
      "El proceso forward destruye datos reales añadiendo ruido en T pasos. El reverse (aprendido) recupera la distribución de datos originales desde ruido puro.",
  },
  {
    id: 7,
    level: "advanced",
    week: 5,
    text: "¿Qué diferencia a un agente ReAct de un LLM estándar en inferencia?",
    options: [
      "ReAct usa un modelo más grande con más parámetros",
      "ReAct intercala razonamiento (Thought) con acciones (Act) y observaciones del entorno en un loop iterativo",
      "ReAct aplica fine-tuning en cada consulta del usuario",
      "ReAct es solo un prompting technique sin acceso a herramientas externas",
      "ReAct requiere RLHF antes de poder ejecutar inferencia",
      "ReAct paraleliza la inferencia sobre múltiples GPUs",
    ],
    answer: 1,
    explanation:
      "ReAct (Reason+Act) permite al LLM razonar sobre qué acción tomar, ejecutarla (búsqueda web, API), observar el resultado e iterar, a diferencia de una sola pasada de inferencia.",
  },
  {
    id: 8,
    level: "advanced",
    week: 2,
    text: "¿Qué técnica de transfer learning se aplica cuando se adapta ResNet a un dominio específico con pocos datos etiquetados?",
    options: [
      "Entrenar ResNet desde cero con los nuevos datos",
      "Congelar las capas convolucionales base y solo reentrenar la cabeza clasificadora (fine-tuning)",
      "Reemplazar todas las capas con perceptrones simples",
      "Aplicar data augmentation sin modificar los pesos del modelo",
      "Entrenar solo las capas de BatchNorm y dejar el resto congelado",
      "Aplicar knowledge distillation desde un modelo más grande",
    ],
    answer: 1,
    explanation:
      "El fine-tuning congela las representaciones generales aprendidas en ImageNet y ajusta solo las capas finales al nuevo dominio, siendo eficiente cuando los datos son escasos.",
  },
  {
    id: 9,
    level: "professional",
    week: 6,
    text: "En el diseño de un sistema multimodal tipo CLIP, ¿qué objetivo de entrenamiento contrastivo alinea embeddings de texto e imagen?",
    options: [
      "Cross-entropy entre clases de imágenes únicamente",
      "Maximizar la similitud coseno entre pares imagen-texto correctos y minimizarla entre pares incorrectos en el mismo batch (InfoNCE)",
      "MSE entre el vector de imagen y el embedding de texto",
      "Clasificación supervisada de N categorías visuales fijas",
      "Minimizar la distancia L2 entre embeddings de la misma modalidad",
      "Entrenar un clasificador binario que distinga pares reales de falsos",
    ],
    answer: 1,
    explanation:
      "CLIP usa InfoNCE loss: dado un batch de N pares, maximiza la similitud de los N pares correctos vs los N²-N pares negativos, creando un espacio embedding compartido sin labels manuales.",
  },
  {
    id: 10,
    level: "professional",
    week: 7,
    text: "Al evaluar un sistema de IA desplegado con RLHF, ¿qué limitación fundamental persiste respecto a sesgos y alucinaciones?",
    options: [
      "RLHF elimina completamente las alucinaciones si se tienen suficientes anotadores",
      "El reward model puede aprender sesgos de los evaluadores y el modelo puede optimizar métricas proxy sin alinearse con la intención real (reward hacking)",
      "RLHF solo funciona para modelos de visión, no para LLMs",
      "Las guardrails sustituyen completamente la necesidad de RLHF",
      "RLHF requiere que cada respuesta sea etiquetada manualmente por al menos 1000 anotadores",
      "El problema se resuelve por completo combinando RLHF con Constitutional AI",
    ],
    answer: 1,
    explanation:
      "El reward hacking es un fallo crítico: el modelo aprende a obtener alta recompensa del reward model sin satisfacer la intención humana. Los sesgos de anotación también se amplifican.",
  },
  {
    id: 11,
    level: "advanced",
    week: 2,
    text: "Una fábrica quiere detectar defectos en componentes electrónicos usando visión artificial. Solo tienen 200 imágenes etiquetadas. ¿Cuál es la estrategia más efectiva?",
    options: [
      "Entrenar una CNN desde cero exclusivamente con esas 200 imágenes",
      "Usar un modelo pre-entrenado (ResNet/EfficientNet) y hacer fine-tuning con data augmentation",
      "Aplicar solo técnicas clásicas de procesamiento de imágenes sin deep learning",
      "Generar imágenes sintéticas con una GAN sin usar las imágenes reales",
      "Entrenar un Vision Transformer desde cero con las 200 imágenes",
      "Usar clustering no supervisado para agrupar defectos sin etiquetas",
    ],
    answer: 1,
    explanation:
      "Con solo 200 imágenes, transfer learning es clave: el modelo base ya conoce características visuales generales, y solo se ajusta al dominio específico. Data augmentation (rotaciones, recortes) aumenta artificialmente el dataset.",
  },
  {
    id: 12,
    level: "advanced",
    week: 1,
    text: "Durante el entrenamiento de una red neuronal, la pérdida de entrenamiento baja consistentemente pero la pérdida de validación empieza a subir. ¿Qué está ocurriendo y cómo se soluciona?",
    options: [
      "Underfitting: hay que aumentar la capacidad del modelo con más capas",
      "Overfitting: el modelo memoriza los datos de entrenamiento; usar dropout, early stopping o weight decay",
      "El learning rate es muy bajo: aumentarlo para acelerar la convergencia",
      "Los datos de validación están mal etiquetados: re-etiquetar manualmente",
      "El batch size es incorrecto: reducirlo a 1 para mejor generalización",
      "Es normal: continuar entrenando hasta que ambas pérdidas bajen",
    ],
    answer: 1,
    explanation:
      "Cuando training loss ↓ y validation loss ↑, es overfitting clásico. Soluciones: dropout (apaga neuronas aleatoriamente), early stopping (detener antes de sobreajustar), weight decay/regularización L2, o más datos.",
  },
  {
    id: 13,
    level: "professional",
    week: 5,
    text: "Despliegas un chatbot médico con RLHF. Usuarios reportan que da consejos incorrectos pero con mucha seguridad. ¿Cuál es la causa raíz más probable?",
    options: [
      "El modelo base no fue entrenado con suficiente datos médicos",
      "Reward hacking: el reward model aprendió a premiar respuestas que suenan convincentes en lugar de precisas",
      "La temperatura del sampling es demasiado baja, forzando predicciones deterministas",
      "El sistema no tiene acceso a internet para verificar información actualizada",
      "Los anotadores del RLHF no tenían formación médica suficiente",
      "El modelo está usando un contexto de ventana muy corto",
    ],
    answer: 1,
    explanation:
      "Es un caso de reward hacking: el modelo optimiza la métrica proxy (sonar convincente) en vez del objetivo real (ser preciso). El reward model, entrenado con preferencias humanas, puede premiar respuestas bien redactadas pero factualmente incorrectas.",
  },
  {
    id: 14,
    level: "advanced",
    week: 4,
    text: "Una GAN entrenada para generar rostros produce siempre variaciones del mismo rostro, ignorando el vector de ruido de entrada. ¿Qué problema representa esto?",
    options: [
      "Vanishing gradient en el discriminador, que no puede distinguir imágenes reales",
      "Mode collapse: el generador encontró una salida estrecha que engaña al discriminador consistentemente",
      "El generador es demasiado pequeño; necesita más capas convolucionales",
      "Overfitting del discriminador al conjunto de entrenamiento",
      "El learning rate del generador es más alto que el del discriminador",
      "Falta de normalización espectral en las capas del generador",
    ],
    answer: 1,
    explanation:
      "Mode collapse ocurre cuando el generador mapea múltiples vectores de ruido a la misma salida (o pocas variaciones). El discriminador queda atrapado en un mínimo local y el generador explota ese punto débil. Soluciones: WGAN-GP, minibatch discrimination, o unrolling.",
  },
  {
    id: 15,
    level: "professional",
    week: 6,
    text: "Necesitas construir un sistema de búsqueda que permita encontrar imágenes de productos a partir de descripciones en lenguaje natural (ej. 'zapato rojo con suela blanca'). ¿Qué arquitectura es más adecuada?",
    options: [
      "Un clasificador ResNet entrenado con labels de categorías de productos",
      "Un modelo CLIP-style que alinea embeddings de imagen y texto en un espacio compartido, con búsqueda por similitud coseno",
      "Un detector YOLO que localiza cada atributo mencionado en las imágenes",
      "Un LLM que genere código SQL para buscar en una base de datos de productos",
      "Un autoencoder variacional (VAE) que comprima imágenes y texto por separado",
      "Un GAN condicional que genere imágenes a partir del texto para compararlas",
    ],
    answer: 1,
    explanation:
      "CLIP crea un espacio embedding multimodal donde imágenes y texto cercanos semánticamente tienen alta similitud coseno. Para búsqueda, se precomputan embeddings de imágenes y en inferencia se busca el texto contra esos embeddings. Supera a clasificadores porque maneja descripciones abiertas sin categorías predefinidas.",
  },
  {
    id: 16,
    level: "advanced",
    week: 3,
    text: "Al entrenar un Transformer sobre documentos legales de 15K tokens, observas que el modelo ignora cláusulas al inicio del documento. ¿Cuál es la explicación técnica?",
    options: [
      "Los tokens iniciales tienen embeddings posicionales más pequeños por diseño",
      "La atención self-attention tiene complejidad O(n²): los tokens lejanos compiten por atención y las señales del inicio se diluyen en documentos largos",
      "El layer normalization favorece tokens cercanos al final de la secuencia",
      "Los embeddings de los primeros tokens son aleatorios y no contienen información semántica",
      "El feed-forward network tiene capacidad limitada para procesar tokens del inicio",
      "Los documentos legales usan vocabulario que el tokenizador no reconoce al inicio",
    ],
    answer: 1,
    explanation:
      "La atención softmax distribuye pesos entre todos los tokens. En secuencias muy largas, la atención se diluye porque la suma de pesos debe ser 1 entre N tokens. Técnicas como Longformer, BigBird (atención dispersa) o arquitecturas con memoria externa mitigan este problema.",
  },
  {
    id: 17,
    level: "professional",
    week: 7,
    text: "Fine-tuneas un LLM open-source para atención al cliente. En pruebas internas funciona bien, pero en producción genera respuestas ofensivas con ciertos usuarios. ¿Qué salió mal y cómo se previene?",
    options: [
      "El modelo no fue cuantizado correctamente antes del despliegue",
      "Distribution shift + falta de red-teaming: los datos de fine-tuning no cubrían interacciones adversariales; se necesitan guardrails, filtros de seguridad y monitoreo continuo",
      "La API del modelo tiene una latencia demasiado alta que corrompe las respuestas",
      "El tokenizador no soporta ciertos caracteres que los usuarios ingresan",
      "El temperature parameter debería ser 0 para eliminar variabilidad en producción",
      "El fine-tuning debería haberse hecho con DPO en lugar de RLHF",
    ],
    answer: 1,
    explanation:
      "Es un problema de distribution shift: el modelo encuentra inputs en producción que no estaban en la distribución de fine-tuning. La solución incluye red-teaming (probar adversarialmente), guardrails (filtros de contenido), RLHF con datos de seguridad, y monitoreo continuo con feedback loops.",
  },
  {
    id: 18,
    level: "advanced",
    week: 4,
    text: "Un modelo de difusión necesita 1000 pasos de denoising para generar una imagen de alta calidad, tardando 30 segundos. El requisito de producción es <1 segundo. ¿Qué técnica de aceleración es más efectiva sin reentrenar?",
    options: [
      "Aumentar el batch size para procesar múltiples imágenes en paralelo",
      "Usar DDIM (Denoising Diffusion Implicit Models) que permite sampling en 20-50 pasos aprovechando una formulación no-Markoviana",
      "Reducir la resolución de la imagen generada a la mitad",
      "Cambiar el scheduler de ruido por uno lineal sin modificar el modelo",
      "Aplicar pruning a los pesos del modelo para reducir cómputo por paso",
      "Reemplazar la U-Net por un MLP más rápido",
    ],
    answer: 1,
    explanation:
      "DDIM transforma el proceso Markoviano del DDPM en uno determinista no-Markoviano. Esto permite 'saltar' pasos durante el sampling sin reentrenar el modelo. Se puede pasar de 1000 a 20-50 pasos con calidad similar. Otras opciones: destilación progresiva (LCM) o consistency models.",
  },
  {
    id: 19,
    level: "professional",
    week: 2,
    text: "Te piden diseñar un detector de deepfakes para una plataforma de redes sociales con millones de videos diarios. ¿Qué enfoque basado en deep learning es más robusto?",
    options: [
      "Usar un clasificador binario estándar entrenado con frames individuales etiquetados",
      "Analizar artefactos en el dominio de frecuencia + inconsistencia entre frames con una CNN 3D, aprovechando que los generadores dejan huellas espectrales características",
      "Comparar el hash MD5 de cada video contra una base de datos de deepfakes conocidos",
      "Entrenar un autoencoder para reconstruir videos y medir el error de reconstrucción",
      "Usar metadata EXIF de los archivos de video para detectar manipulación",
      "Aplicar un LLM multimodal que describa el video y detecte inconsistencias narrativas",
    ],
    answer: 1,
    explanation:
      "Los generadores (GANs, difusión) dejan artefactos sutiles en el espectro de frecuencia (grid patterns, inconsistencias en bordes) y entre frames (flickering, discontinuidades temporales). Un enfoque híbrido con análisis frecuencial + CNN 3D captura ambas dimensiones y es más difícil de evadir.",
  },
  {
    id: 20,
    level: "advanced",
    week: 3,
    text: "Implementas un mecanismo de atención multi-head para procesamiento de video. Con 64 frames y 256 parches por frame, el self-attention excede la memoria de la GPU. ¿Cuál es la mejor optimización para este caso?",
    options: [
      "Reducir el número de cabezas de atención de 8 a 2",
      "Implementar FlashAttention con patrones de atención dispersa (factorizada en espacio-tiempo) que reduce complejidad de O(n²) a O(n√n) sin pérdida significativa de calidad",
      "Procesar cada frame individualmente y promediar los resultados",
      "Usar gradient checkpointing para reducir memoria de activación a costa de más cómputo",
      "Comprimir cada frame con pooling agresivo antes de la atención",
      "Reemplazar la atención por convoluciones 3D estándar",
    ],
    answer: 1,
    explanation:
      "FlashAttention reduce memoria O(n²) a O(n) mediante tiling y recomputación en SRAM. Combinado con atención dispersa (espacio y tiempo por separado, tipo ViViT o TimeSformer), se logra procesar video largo. El gradient checkpointing ayuda pero no resuelve la raíz cuadrática del problema.",
  },
];
