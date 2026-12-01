const baseURL = 'http://127.0.0.1:8000'

export const getURLs = () => {
    let urls = {}

    urls.createCandidate = `${baseURL}/api/candidates/create/`;
    urls.fetchTopJobs = `${baseURL}/api/jobs/top/`;
    return urls;
}