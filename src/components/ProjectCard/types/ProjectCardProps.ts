import type { ProjectType } from "../../../types";

export type ProjectCardProps = {
  project: ProjectType;
  handleOpenModal: (value: ProjectType) => void;
};
