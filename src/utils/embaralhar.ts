export default function embaralhar<T>(array: T[]): T[] {
    let indice: number = array.length;
    let valorTemporario: any;
    let indiceAleatorio: number;

    while (indice !== 0) {
        indiceAleatorio = Math.floor(Math.random() * indice);
        indice -= 1;
        valorTemporario = array[indice];
        array[indice] = array[indiceAleatorio];
        array[indiceAleatorio] = valorTemporario;
    }

    return array;
}