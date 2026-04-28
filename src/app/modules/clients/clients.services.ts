import { db } from "../../common/db/index.js";
import { clientsTable } from "../../common/db/schema/clients.js";
import ImageKitClient from "../../common/imagekit/index.js";
import { generateFileName } from "../../common/utils/file-upload.js";
import { getClientId, getClientSecret, hashUsingGivenSalt } from "../../common/utils/jwt.js";
import type { TRegisterClientPayload } from "./dto/RegisterClient.dto.js";

export const registerClient = async (userId: string, data: TRegisterClientPayload, file: Express.Multer.File) => {
  const { displayName, description, homepageUrl, redirectUri } = data;

  const clientId = getClientId();
  const { clientSecret: planTextClientSecret, salt } = getClientSecret();

  const hashedSecret = hashUsingGivenSalt(planTextClientSecret, salt);

  // File Upload
  let uploadedIconUrl = "";
  try {
    const uploadResponse = await ImageKitClient.files.upload({
      file: file.buffer.toString("base64"),
      fileName: generateFileName(file),
      folder: "/app-icons"
    });

    uploadedIconUrl = uploadResponse.url ?? "";
  } catch (error) {
    uploadedIconUrl = "";
  }

  const [client] = await db.insert(clientsTable).values({
    displayName,
    description,
    homepageUrl,
    redirectUri,
    clientId,
    clientSecret: hashedSecret,
    clientSalt: salt,
    iconUrl: uploadedIconUrl,
    ownerId: userId,
  }).returning({
    id: clientsTable.id,
  });

  return {
    id: client.id,
    displayName,
    clientId,
    clientSecret: planTextClientSecret,
  };
};