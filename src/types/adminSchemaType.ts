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