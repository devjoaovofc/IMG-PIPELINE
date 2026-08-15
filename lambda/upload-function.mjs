// Função: image-pipeline-api
// Exposta via API Gateway (HTTP API)
// Rotas:
//   POST /upload        -> recebe a imagem do front-end e salva no bucket original
//   GET  /result/{key}  -> verifica se a imagem já foi processada

import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({});
const ORIGINAL_BUCKET = "joaovitor-img-original";
const PROCESSED_BUCKET = "joaovitor-img-processada";

export const handler = async (event) => {
  const method = event.requestContext?.http?.method;
  const path = event.rawPath;

  // Recebe a foto do site e sobe pro bucket original.
  // Isso automaticamente dispara a image-processor-function (evento S3).
  if (method === "POST" && path === "/upload") {
    const body = JSON.parse(event.body);
    const { filename, filetype, data } = body;
    const buffer = Buffer.from(data, "base64");

    await s3.send(new PutObjectCommand({
      Bucket: ORIGINAL_BUCKET,
      Key: filename,
      Body: buffer,
      ContentType: filetype
    }));

    return { statusCode: 200, body: JSON.stringify({ key: filename }) };
  }

  // O front-end pergunta de tempos em tempos: "já processou?"
  if (method === "GET" && path.startsWith("/result/")) {
    const key = decodeURIComponent(path.replace("/result/", ""));
    const processedKey = `processed-${key}`;

    try {
      const result = await s3.send(new GetObjectCommand({
        Bucket: PROCESSED_BUCKET,
        Key: processedKey
      }));
      const bytes = await result.Body.transformToByteArray();
      const base64 = Buffer.from(bytes).toString("base64");

      return {
        statusCode: 200,
        body: JSON.stringify({ ready: true, data: base64, contentType: result.ContentType })
      };
    } catch {
      // Ainda não processou — tudo bem, o front-end pergunta de novo
      return { statusCode: 200, body: JSON.stringify({ ready: false }) };
    }
  }

  return { statusCode: 404, body: "Not found" };
};
