import type { School } from "../data/types";

const schoolNameRecords: Record<School, string> =
{
    "MSU": "Montana State",
    "UM": "Montana"
};

export function schoolNameTernary(school: School): string
{
    return school === "MSU" ? "Montana State" : "Montana"; 
}

export function schoolNameSwitch(school: School): string
{
    switch (school)
    {
        case "MSU":
            return "Montana State";
        case "UM":
            return "Montana";
        default:
            throw new Error(`Unknown school: ${school}`);
    }
}

export function schoolNameLookup(school: School): string
{
    return schoolNameRecords[school];
}