export const github = 'https://github.com/umairxdev'
export const linkedin = 'https://linkedin.com/in/umairxdev'
export const email = 'umair08403@gmail.com'
export const phone = '+92 302 542 1236'
export const phoneLink = 'tel:' + phone.replaceAll(' ', '')
export const projects = [
  {
    id: 'lumen',
    name: 'Lumen',
    description: 'A keyboard launcher for Windows with offline AI.',
    stack: 'C# · .NET · WPF',
    detail: 'I built Lumen to keep everyday tasks one shortcut away. Press Alt + Space to find a file, recover a copied link, or ask a local model a question. Search works without an AI model, and clipboard history is off until you enable it.',
    links: [['Product tour','https://umairxdev.github.io/Lumen/'], ['Source',github + '/Lumen'], ['Releases',github + '/Lumen/releases']],
    image: 'lumen.png',
    alt: 'Lumen running a chat locally on Windows'
  },
  {
    id: 'histo',
    name: 'HistoXAI-CRC',
    description: 'What a vision model sees in a tissue sample.',
    stack: 'PyTorch · torchvision · Grad-CAM',
    detail: 'For this team project, I compared three classifiers on 5,000 colorectal tissue patches. ResNet50 classified 465 of 500 test patches correctly. Of those 500, 494 shared a source image with training patches, so the result tells us little about new patients.',
    links: [['Report',github + '/HistoXAI-CRC/blob/main/docs/project-report.pdf'], ['Code & results',github + '/HistoXAI-CRC'], ['Colab','https://colab.research.google.com/github/umairxdev/HistoXAI-CRC/blob/main/notebooks/CRC_ResNet50_Predict.ipynb']]
  },
  {
    id: 'voice',
    name: 'DeepVoice Shield',
    description: 'A web app that flags AI-generated speech.',
    stack: 'Wav2Vec2 · React · FastAPI · ONNX',
    detail: 'I fine-tuned Wav2Vec2 on real and synthetic voices and connected the model to a React audio player. A FastAPI service runs the model with ONNX Runtime. You can hear the recording and compare both prediction scores.',
    links: [['Try the app','https://deepvoice-shield-frontend.vercel.app/'],['Frontend',github + '/DeepVoice-Shield'],['API docs','https://umairahmed911-deepvoice-shield.hf.space/docs']],
    image: 'deepvoice.png',
    alt: 'DeepVoice Shield audio analysis upload screen'
  }
]

export const others = [
  ['AsphaltAI','Pothole and road wear detection with YOLOv8.', github + '/AsphaltAI'],
  ['Duzup','Offline reminders for Android.', github + '/Duzup'],
  ['Email Triage','An ensemble classifier for five categories of email.', github + '/Email-Triage'],
  ['NeoZ','A news reader that combines over 40 RSS feeds.', 'https://neoz.vercel.app/']
]

export const roles = [
  {company:'NUTECH Research Centre', role:'Computer Vision Intern', dates:'Jul 2026 — Present',
    detail:'Research in computer vision and applied AI, with a focus on visual recognition and model evaluation.'},
  {company:'Mintobook Technologies', role:'Full Stack AI Engineer', dates:'Aug — Oct 2026',
    detail:'Full-stack development for AI applications, spanning user interfaces, backend services and model integration.'},
  {company:'DTS Solution (Dubai)', role:'AI & Automation Engineer', dates:'Jul 2025 — Feb 2026',
    detail:'Business process automation using language models, AI agents and connected software systems.'}
]
