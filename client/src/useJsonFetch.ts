import { useState } from "react";

export const useJsonFetch = (url: string, opts?: any) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!loading && !data && !error) {
        setLoading(true);
        fetch(url, opts)
            .then((res) => {
                if (!res.ok) {
                    console.log({ res });
                    setError(res.statusText);
                    throw new Error(res.statusText);
                }
                return res.json();
            })
            .then(setData)
            .catch((err) => {
                console.log(err);
            })
            .finally(() => { setLoading(false) });
    }

    return [data, loading, error];

}