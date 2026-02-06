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

export interface getGrowthdataType{
    skill: string[],
    year: number,
    percentage: number
}