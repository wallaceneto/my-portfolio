export type ProjectType = {
  id: number,
  name: string,
  sumary: string,
  description: string,
  color: string,
  platform: string,
  tags: string[],
  repository?: string,
  apk?: string,
  playstore?: string,
  site?: string,
  images?: string[],
};
