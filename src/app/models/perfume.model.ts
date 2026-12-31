export type Ocasion = 'dia' | 'noche' | 'versatil';
export type FamiliaOlfativa = 'dulce' | 'amaderado' | 'freco' | 'oud' | 'especiado';

export interface Perfume {
    
    id: string,
    nombre: string,
    casa: string,
    precioUsd: number,
    ml: number,
    familia: FamiliaOlfativa,
    ocasion: Ocasion,
    notas: {
        salida: string [];
        corazon: string[];
        fondo: string [];
    };
    imagen: string,
    disponible: boolean,

}
