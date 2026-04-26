export type ProjectType = {
  id: number,
  name: string,
  sumary: string,
  description: string,
  color: string,
  platform: string,
  repository?: string,
  apk?: string,
  tags: string[],
  images?: string[],
};
