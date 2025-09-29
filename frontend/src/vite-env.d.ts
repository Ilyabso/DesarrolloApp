interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // aquí puedes agregar más: readonly VITE_OTRA: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
