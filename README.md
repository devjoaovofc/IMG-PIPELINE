# 📸 IMG-PIPELINE

Pipeline serverless orientado a evento: upload de imagem dispara processamento automático, sem servidor rodando o tempo todo.

![Skills](https://skillicons.dev/icons?i=aws,nodejs,javascript,html,css,vercel)

## 🚀 Demo
https://img-pipeline.vercel.app/ 

## 🧱 Arquitetura

Usuário → Front-end (Vercel) → API Gateway → Lambda (upload) → S3 (bucket original)
→ evento PUT dispara automaticamente → Lambda (processamento) → S3 (bucket processado)
→ Front-end consulta o resultado até ficar pronto

- **S3** — dois buckets: um recebe a imagem original, outro guarda a versão processada
- **Lambda (upload)** — recebe a imagem do front-end e salva no bucket original
- **Lambda (processamento)** — disparada automaticamente por evento, sem ninguém chamar ela manualmente
- **API Gateway (HTTP API)** — expõe os endpoints de upload e consulta de resultado
- **Vercel** — hospeda o front-end estático

## 📡 Endpoints

| Método | Rota             | Descrição                                  |
|--------|------------------|---------------------------------------------|
| POST   | `/upload`        | Recebe a imagem (base64) e salva no S3      |
| GET    | `/result/{key}`  | Consulta se a imagem já foi processada      |

## 🛠️ Rodando localmente

Abre o `index.html` direto no navegador — ele já consome a API em produção.

## 📚 O que aprendi

Esse projeto explora **arquitetura orientada a evento (event-driven)**: em vez de um servidor ficando ligado o tempo todo esperando algo acontecer, o sistema "dorme" sem custo e só processa quando um arquivo novo chega. É o mesmo padrão usado em geração automática de thumbnails, moderação de conteúdo e pipelines de processamento de documentos em produção.

Construído aplicando os conceitos estudados para a certificação **AWS Certified Solutions Architect Associate**.
