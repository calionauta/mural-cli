import fs from 'fs-extra';
import path from 'path';
import axios from 'axios';

export async function saveToFile(filePath: string, data: any): Promise<void> {
  await fs.ensureDir(path.dirname(filePath));
  await fs.writeJson(filePath, data, { spaces: 2 });
}

export async function downloadFile(url: string, outputPath: string): Promise<void> {
  const response = await axios({
    method: 'GET',
    url: url,
    responseType: 'stream'
  });

  await fs.ensureDir(path.dirname(outputPath));
  
  const writer = fs.createWriteStream(outputPath);
  response.data.pipe(writer);

  return new Promise((resolve, reject) => {
    writer.on('finish', resolve);
    writer.on('error', reject);
  });
}

export async function readJsonFile(filePath: string): Promise<any> {
  return await fs.readJson(filePath);
}

export async function fileExists(filePath: string): Promise<boolean> {
  return await fs.pathExists(filePath);
}
