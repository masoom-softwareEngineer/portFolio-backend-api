export interface CreateAdminType{
    projectName: string,
    category? : string,
    problem? : {
        title: string,
        solution: string
    }[],
    vercelLink?: string,
    githubLink?: string,
    railwayLink?: string,
    information?: string

}

export interface GrowthSkillType {
  name: string;
  percentage: number;
}

export interface GrowthDataType {
  year: Date;
  status?: "ongoing" | "completed";
  skill: GrowthSkillType[];
  highlights?: string;
  updatedAt?: Date;
}