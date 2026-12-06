export type RepositorySortKey =
    | 'createdAt'
    | 'lastActivityAt'
    | 'name'
    | 'owner'
    | 'pushedAt'
    | 'stargazerCount'
    | 'updatedAt'
    | 'url';

export interface RepositoriesOutput {
    repositories: Repository[];
    contributions?: Repository[];
}

export interface Repository {
    createdAt: Date;
    description?: string;
    languages: string[];
    lastActivityAt: Date;
    lastContributedAt?: Date;
    name: string;
    owner: string;
    pushedAt?: Date;
    stargazerCount: number;
    topics: string[];
    updatedAt: Date;
    url: string;
}
