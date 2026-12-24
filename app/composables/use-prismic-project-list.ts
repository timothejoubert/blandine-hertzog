import type { ProjectPageDocument } from '~~/prismicio-types'

/** Projects shared by every list of the site: fetched once per visit, except in a Prismic preview. */
function useProjectList(key: string, isArchived: boolean) {
    const projects = useState<(ProjectPageDocument | null)[]>(key, () => [])

    if (projects.value.some(project => !!project) && !hasActivePreview()) return Promise.resolve(projects)

    const request = usePrismicFetchProjects({}, isArchived)
    // The Prismic module refreshes the data to show a draft over the prerendered page
    watch(request.data, (data) => {
        projects.value = data?.results || []
    })

    return request.then(({ data }) => {
        projects.value = data.value?.results || []
        return projects
    })
}

export const usePrismicMainProjects = () => useProjectList('main_projects', false)

export const usePrismicArchivedProjects = () => useProjectList('archived_projects', true)
