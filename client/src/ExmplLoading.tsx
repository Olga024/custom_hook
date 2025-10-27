import { useJsonFetch } from "./useJsonFetch"

export const ExmplLoading = () => {
    const [data, loading, error] = useJsonFetch(`http://localhost:7070/loading`);

    return <div>LOADING::{loading ? '..load..' : data?.status}</div>
}