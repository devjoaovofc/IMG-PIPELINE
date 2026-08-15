// Função: image-processor-function
// Disparo: evento PUT no bucket "joaovitor-img-original"
// O que faz: quando uma imagem nova chega no bucket original,
// essa função é acionada automaticamente e salva uma cópia
// no bucket de destino com o prefixo "processed-".

import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

const s3 = new S3Client({});
const DESTINATION_BUCKET = "joaovitor-img-processada";

export const handler = async (event) => {
  const sourceBucket = event.Records[0].s3.bucket.name;
  const key = decodeURIComponent(event.Records[0].s3.object.key.replace(/\+/g, " "));

  console.log(`Novo arquivo detectado: ${key} no bucket ${sourceBucket}`);

  const getCommand = new GetObjectCommand({ Bucket: sourceBucket, Key: key });
  const response = await s3.send(getCommand);
  const fileBuffer = Buffer.from(await response.Body.transformToByteArray());

  const putCommand = new PutObjectCommand({
    Bucket: DESTINATION_BUCKET,
    Key: `processed-${key}`,
    Body: fileBuffer,
    ContentType: response.ContentType
  });
  await s3.send(putCommand);

  console.log(`Arquivo salvo como processed-${key} no bucket ${DESTINATION_BUCKET}`);

  return { statusCode: 200, body: "Processado com sucesso" };
};
