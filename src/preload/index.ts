import { contextBridge, ipcRenderer } from 'electron';
import { SELECT_IMAGE_CHANNEL, type SelectedImageFile } from '../main/file-dialog.js';

const electronAPI = {
  selectImage: (): Promise<SelectedImageFile | null> => ipcRenderer.invoke(SELECT_IMAGE_CHANNEL)
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
