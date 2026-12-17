// The projects with a homepage cover, in their own order. Shared by the nav panel, the work grid and the footer.
export const useHomeProjects = () => useAsyncData('home-projects', async () => {
  const projects = await queryCollection('projects').all()
  return projects
    .filter(project => project.cover && project.url)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))
})
