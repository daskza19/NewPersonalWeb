export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const globUrls = (modules: Record<string, string>) =>
  Object.keys(modules)
    .sort()
    .map((key) => modules[key] as string)
