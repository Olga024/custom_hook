import { useJsonFetch } from "./useJsonFetch"

export const ExmplError = () => {
    const [data, loading, error] = useJsonFetch(`http://localhost:7070/error`);

    return <div>ERROR::{error}</div>
}