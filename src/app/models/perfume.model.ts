export type Ocasion = 'dia' | 'noche' | 'versatil';
export type FamiliaOlfativa = 'dulce' | 'amaderado' | 'fresco' | 'oud' | 'especiado' | 'floral' | 'frutal';
export type Genero = 'hombre' | 'mujer' | 'unisex';
export interface Perfume {
    
    id: string,
    nombre: string,
    casa: string,
    precioUsd: number,
    ml: number,
    familia: FamiliaOlfativa,
    ocasion: Ocasion,
    genero: Genero,
    notas: {
        salida: string [];
        corazon: string[];
        fondo: string [];
    };
    imagen: string,
    disponible: boolean,

}
