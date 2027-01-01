/** Endereço de um arquivo da pasta public/, também quando o site roda em uma subpasta. */
export const arquivo = (caminho: string) => import.meta.env.BASE_URL + caminho
