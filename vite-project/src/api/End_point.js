
export const list = (limit = 20, offset = 0) => `/pokemon?limit=${limit}&offset=${offset}`;


export const getPokemon = (nameOrId) => `/pokemon/${nameOrId}`;



