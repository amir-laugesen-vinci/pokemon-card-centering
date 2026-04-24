export type SelectedImageFile = {
  name: string;
  path: string;
  url: string;
};

export type ElectronAPI = {
  selectImage: () => Promise<SelectedImageFile | null>;
};

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export {};
