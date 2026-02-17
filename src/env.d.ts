declare global {
  namespace NodeJS {
    interface ProcessEnv {
      TASKS_FILE_PATH?: string;
    }
  }
}

export {};
