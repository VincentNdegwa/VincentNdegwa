// The page of one project: projects/invoice-automation.yml is served at /projects/invoice-automation
export const projectPath = (project: { stem: string }) => `/${project.stem}`
