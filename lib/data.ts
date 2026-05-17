export interface LectureNote {
  id: string;
  title: string;
  course: string;
  professor: string;
  date: string;
  slideCount: number;
  duration: string;
  summary: string;
  tags: string[];
  starred: boolean;
}

export const lectureNotes: LectureNote[] = [
  {
    id: "1",
    title: "Introduction to Machine Learning",
    course: "CS 229",
    professor: "Andrew Ng",
    date: "2024-01-15",
    slideCount: 42,
    duration: "1:12:34",
    summary: "Overview of supervised learning, linear regression, gradient descent. Key concepts: cost function, feature scaling, learning rate.",
    tags: ["machine-learning", "regression", "gradient-descent"],
    starred: false
  },
  {
    id: "2",
    title: "Neural Networks and Backpropagation",
    course: "CS 229",
    professor: "Andrew Ng",
    date: "2024-01-22",
    slideCount: 38,
    duration: "1:08:21",
    summary: "Multi-layer perceptrons, activation functions, backpropagation algorithm, vanishing gradients.",
    tags: ["neural-networks", "backpropagation", "deep-learning"],
    starred: false
  },
  {
    id: "3",
    title: "Convolutional Neural Networks for Image Recognition",
    course: "CS 231n",
    professor: "Fei-Fei Li",
    date: "2024-02-05",
    slideCount: 45,
    duration: "1:20:10",
    summary: "CNN architecture, convolution layers, pooling, ImageNet challenge, transfer learning.",
    tags: ["cnn", "image-recognition", "computer-vision"],
    starred: false
  },
  {
    id: "4",
    title: "Recurrent Neural Networks and LSTM",
    course: "CS 224n",
    professor: "Christopher Manning",
    date: "2024-02-12",
    slideCount: 36,
    duration: "1:15:45",
    summary: "RNN for sequence modeling, LSTM gates, bidirectional RNNs, applications in NLP.",
    tags: ["rnn", "lstm", "nlp"],
    starred: false
  },
  {
    id: "5",
    title: "Attention Mechanisms and Transformers",
    course: "CS 224n",
    professor: "Christopher Manning",
    date: "2024-02-19",
    slideCount: 40,
    duration: "1:22:30",
    summary: "Self-attention, multi-head attention, transformer architecture, BERT, GPT.",
    tags: ["attention", "transformer", "bert", "gpt"],
    starred: false
  },
  {
    id: "6",
    title: "Reinforcement Learning Fundamentals",
    course: "CS 234",
    professor: "Emma Brunskill",
    date: "2024-03-01",
    slideCount: 34,
    duration: "1:10:20",
    summary: "Markov decision processes, value iteration, policy iteration, Q-learning, exploration vs exploitation.",
    tags: ["reinforcement-learning", "mdp", "q-learning"],
    starred: false
  },
  {
    id: "7",
    title: "Deep Reinforcement Learning",
    course: "CS 234",
    professor: "Emma Brunskill",
    date: "2024-03-08",
    slideCount: 37,
    duration: "1:14:55",
    summary: "DQN, policy gradients, actor-critic methods, PPO, applications in games and robotics.",
    tags: ["deep-rl", "dqn", "ppo", "actor-critic"],
    starred: false
  },
  {
    id: "8",
    title: "Probabilistic Graphical Models",
    course: "CS 228",
    professor: "Stefano Ermon",
    date: "2024-03-15",
    slideCount: 30,
    duration: "1:05:40",
    summary: "Bayesian networks, Markov random fields, inference, variational methods, belief propagation.",
    tags: ["probabilistic-graphical-models", "bayesian", "inference"],
    starred: false
  },
  {
    id: "9",
    title: "Generative Adversarial Networks",
    course: "CS 236",
    professor: "Stefano Ermon",
    date: "2024-03-22",
    slideCount: 33,
    duration: "1:18:10",
    summary: "GAN architecture, training dynamics, DCGAN, conditional GANs, StyleGAN.",
    tags: ["gan", "generative-models", "stylegan"],
    starred: false
  },
  {
    id: "10",
    title: "Variational Autoencoders",
    course: "CS 236",
    professor: "Stefano Ermon",
    date: "2024-03-29",
    slideCount: 31,
    duration: "1:12:25",
    summary: "VAE theory, reparameterization trick, beta-VAE, applications in anomaly detection and generation.",
    tags: ["vae", "variational-inference", "generative-models"],
    starred: false
  },
  {
    id: "11",
    title: "Natural Language Processing with Deep Learning",
    course: "CS 224n",
    professor: "Christopher Manning",
    date: "2024-04-05",
    slideCount: 39,
    duration: "1:20:00",
    summary: "Word embeddings, GloVe, sequence-to-sequence models, machine translation, attention.",
    tags: ["nlp", "word-embeddings", "seq2seq", "translation"],
    starred: false
  },
  {
    id: "12",
    title: "Computer Vision: Object Detection and Segmentation",
    course: "CS 231n",
    professor: "Fei-Fei Li",
    date: "2024-04-12",
    slideCount: 44,
    duration: "1:25:30",
    summary: "R-CNN, YOLO, SSD, semantic segmentation, U-Net, instance segmentation, Mask R-CNN.",
    tags: ["object-detection", "segmentation", "yolo", "mask-rcnn"],
    starred: false
  },
  {
    id: "13",
    title: "Unsupervised Learning: Clustering and Dimensionality Reduction",
    course: "CS 229",
    professor: "Andrew Ng",
    date: "2024-04-19",
    slideCount: 35,
    duration: "1:10:15",
    summary: "K-means, hierarchical clustering, DBSCAN, PCA, t-SNE, UMAP.",
    tags: ["clustering", "dimensionality-reduction", "pca", "tsne"],
    starred: false
  },
  {
    id: "14",
    title: "Bayesian Methods in Machine Learning",
    course: "CS 228",
    professor: "Stefano Ermon",
    date: "2024-04-26",
    slideCount: 32,
    duration: "1:08:50",
    summary: "Bayesian inference, conjugate priors, Gaussian processes, Bayesian optimization.",
    tags: ["bayesian", "gaussian-processes", "bayesian-optimization"],
    starred: false
  },
  {
    id: "15",
    title: "Ethics and Fairness in AI",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-05-03",
    slideCount: 28,
    duration: "1:02:40",
    summary: "Bias in datasets, fairness metrics, interpretability, accountability, AI safety.",
    tags: ["ethics", "fairness", "bias", "interpretability"],
    starred: false
  },
  {
    id: "16",
    title: "Advanced Optimization for Deep Learning",
    course: "CS 229",
    professor: "Andrew Ng",
    date: "2024-05-10",
    slideCount: 36,
    duration: "1:14:20",
    summary: "SGD variants, Adam, RMSProp, learning rate schedules, batch normalization, layer normalization.",
    tags: ["optimization", "adam", "batch-normalization", "sgd"],
    starred: false
  },
  {
    id: "17",
    title: "Graph Neural Networks",
    course: "CS 224w",
    professor: "Jure Leskovec",
    date: "2024-05-17",
    slideCount: 38,
    duration: "1:16:30",
    summary: "Graph convolutional networks, message passing, GraphSAGE, GAT, applications in social networks and molecules.",
    tags: ["gnn", "graph-neural-networks", "graphsage", "gat"],
    starred: false
  },
  {
    id: "18",
    title: "Self-Supervised Learning",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-05-24",
    slideCount: 33,
    duration: "1:11:10",
    summary: "Contrastive learning, SimCLR, MoCo, BYOL, pretext tasks, representation learning.",
    tags: ["self-supervised", "contrastive-learning", "simclr", "representation"],
    starred: false
  },
  {
    id: "19",
    title: "Large Language Models and Prompt Engineering",
    course: "CS 224n",
    professor: "Christopher Manning",
    date: "2024-05-31",
    slideCount: 41,
    duration: "1:28:45",
    summary: "GPT-3, ChatGPT, in-context learning, prompt design, chain-of-thought, fine-tuning.",
    tags: ["llm", "gpt", "prompt-engineering", "fine-tuning"],
    starred: false
  },
  {
    id: "20",
    title: "Diffusion Models for Image Generation",
    course: "CS 236",
    professor: "Stefano Ermon",
    date: "2024-06-07",
    slideCount: 35,
    duration: "1:19:30",
    summary: "Denoising diffusion probabilistic models, score matching, DDPM, latent diffusion, DALL-E 2.",
    tags: ["diffusion-models", "image-generation", "ddpm", "dalle"],
    starred: false
  },
  {
    id: "21",
    title: "Causal Inference in Machine Learning",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-06-14",
    slideCount: 29,
    duration: "1:06:20",
    summary: "Causal graphs, do-calculus, propensity scores, instrumental variables, counterfactual reasoning.",
    tags: ["causal-inference", "causality", "do-calculus"],
    starred: false
  },
  {
    id: "22",
    title: "Federated Learning and Privacy",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-06-21",
    slideCount: 31,
    duration: "1:09:50",
    summary: "Federated averaging, differential privacy, secure aggregation, privacy-preserving ML.",
    tags: ["federated-learning", "privacy", "differential-privacy"],
    starred: false
  },
  {
    id: "23",
    title: "Robotics: Perception and Control",
    course: "CS 237a",
    professor: "Jeannette Bohg",
    date: "2024-06-28",
    slideCount: 37,
    duration: "1:17:15",
    summary: "Sensor fusion, SLAM, motion planning, PID control, model predictive control, manipulation.",
    tags: ["robotics", "slam", "control", "perception"],
    starred: false
  },
  {
    id: "24",
    title: "Time Series Analysis and Forecasting",
    course: "STATS 202",
    professor: "Robert Tibshirani",
    date: "2024-07-05",
    slideCount: 32,
    duration: "1:11:40",
    summary: "ARIMA, exponential smoothing, state space models, Prophet, deep learning for time series.",
    tags: ["time-series", "forecasting", "arima", "prophet"],
    starred: false
  },
  {
    id: "25",
    title: "Meta-Learning: Learning to Learn",
    course: "CS 330",
    professor: "Chelsea Finn",
    date: "2024-07-12",
    slideCount: 34,
    duration: "1:13:20",
    summary: "MAML, Reptile, model-agnostic meta-learning, few-shot learning, optimization-based meta-learning.",
    tags: ["meta-learning", "few-shot", "maml"],
    starred: false
  },
  {
    id: "26",
    title: "Adversarial Machine Learning",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-07-19",
    slideCount: 30,
    duration: "1:07:30",
    summary: "Adversarial examples, FGSM, PGD, adversarial training, robustness, certified defenses.",
    tags: ["adversarial", "robustness", "fgsm", "pgd"],
    starred: false
  },
  {
    id: "27",
    title: "Multi-Task and Transfer Learning",
    course: "CS 330",
    professor: "Chelsea Finn",
    date: "2024-07-26",
    slideCount: 33,
    duration: "1:10:55",
    summary: "Transfer learning, domain adaptation, multi-task learning, task relationships, gradient surgery.",
    tags: ["transfer-learning", "multi-task", "domain-adaptation"],
    starred: false
  },
  {
    id: "28",
    title: "Information Theory and Machine Learning",
    course: "CS 229",
    professor: "Andrew Ng",
    date: "2024-08-02",
    slideCount: 29,
    duration: "1:04:10",
    summary: "Entropy, mutual information, KL divergence, maximum entropy models, information bottleneck.",
    tags: ["information-theory", "entropy", "kl-divergence"],
    starred: false
  },
  {
    id: "29",
    title: "Quantum Machine Learning",
    course: "PHYS 269",
    professor: "John Preskill",
    date: "2024-08-09",
    slideCount: 36,
    duration: "1:21:00",
    summary: "Quantum computing basics, quantum circuits, variational quantum algorithms, quantum kernels.",
    tags: ["quantum-ml", "quantum-computing", "variational-quantum"],
    starred: false
  },
  {
    id: "30",
    title: "Machine Learning in Healthcare",
    course: "CS 329",
    professor: "Annie Chen",
    date: "2024-08-16",
    slideCount: 35,
    duration: "1:14:40",
    summary: "Medical imaging, EHR analysis, drug discovery, clinical trial design, regulatory considerations.",
    tags: ["healthcare", "medical-imaging", "ehr", "drug-discovery"],
    starred: false
  }
];

export const allTags = Array.from(new Set(lectureNotes.flatMap(n => n.tags))).sort();
export const allCourses = Array.from(new Set(lectureNotes.map(n => n.course))).sort();
// good enough
