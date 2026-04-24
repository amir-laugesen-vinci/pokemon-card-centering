import { dialog, ipcMain } from 'electron';
import { readFile } from 'node:fs/promises';
import { basename, extname } from 'node:path';

export type SelectedImageFile = {
  name: string;
  path: string;
  url: string;
};

export const SELECT_IMAGE_CHANNEL = 'dialog:select-image';

function getImageMimeType(filePath: string): string {
  const extension = extname(filePath).toLowerCase();

  if (extension === '.jpg' || extension === '.jpeg') {
    return 'image/jpeg';
  }

  return 'image/png';
}

export function registerFileDialogHandlers(): void {
  ipcMain.handle(SELECT_IMAGE_CHANNEL, async (): Promise<SelectedImageFile | null> => {
    const result = await dialog.showOpenDialog({
      title: 'Select a card scan',
      properties: ['openFile'],
      filters: [
        {
          name: 'Images',
          extensions: ['png', 'jpg', 'jpeg']
        }
      ]
    });

    if (result.canceled || result.filePaths.length === 0) {
      return null;
    }

    const filePath = result.filePaths[0];
    const imageBuffer = await readFile(filePath);
    const mimeType = getImageMimeType(filePath);

    return {
      name: basename(filePath),
      path: filePath,
      url: `data:${mimeType};base64,${imageBuffer.toString('base64')}`
    };
  });
}
