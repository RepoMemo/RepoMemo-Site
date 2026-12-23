import releaseData from "./release.json";

export const repo = releaseData.repo;
export const github = `https://github.com/${repo}`;
/** A file of the main repository, on GitHub. */
export const doc = (path: string) => `${github}/blob/main/${path}`;
