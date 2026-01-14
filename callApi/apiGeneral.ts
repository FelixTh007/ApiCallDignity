export const postfetchApi = async<T, R>(URL: string, token: string, body: T): Promise<R> => {
    try {
        const reponse = await fetch(URL,
            {
                method: 'POST',
                headers: {
                    "content-type": 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(body)
            }

        );
        const resultat = await reponse.json() as R;
        return resultat;
    }
    catch (err)
    {
        console.error(err);
        throw null; 
    }
}

export const getfetchApi = async<T> (URL : string) : Promise<T> =>{
    try {
        const reponse = await fetch(URL);
        return await reponse.json() as T;
    }
    catch (err){
        throw null;
    }
}
