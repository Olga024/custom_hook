import { useJsonFetch } from "./useJsonFetch"

export const ExmplData = () => {
    const [data, loading, error] = useJsonFetch(`http://localhost:7070/data`);

    return <div>DATA::{data?.status}</div>
}