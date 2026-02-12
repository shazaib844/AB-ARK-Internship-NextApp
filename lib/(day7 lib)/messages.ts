import { promises as fs } from "fs";
import path from "path";
import { ContactFormData } from "./validation";

export type Message = ContactFormData & {
  id: string;
  createdAt: string;
};

const filePath = path.join(process.cwd(), "data", "messages.json");

// Read all messages
export async function getMessages(): Promise<Message[]> {
  try {
    const file = await fs.readFile(filePath, "utf-8");
    return JSON.parse(file || "[]");
  } catch (error) {
    return [];
  }
}

// Save a new message
export async function saveMessage(data: ContactFormData): Promise<void> {
  const messages = await getMessages();

  const newMessage: Message = {
    id: crypto.randomUUID(),
    name: data.name,
    email: data.email,
    message: data.message,
    createdAt: new Date().toISOString(),
  };

  messages.push(newMessage);

  await fs.writeFile(filePath, JSON.stringify(messages, null, 2));
}
