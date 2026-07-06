import { useState } from "react";

export const useProduct = () => {

    const [counter, setCounter] = useState(0);

    const increaseBy = (value: number) => {
        setCounter(prev => Math.max(prev + value, 0));
    }

    // Si el orden no es importante, se puede retornar un objeto con las propiedades
    // Si el orden es importante, se puede retornar un array con las propiedades
    return {
        counter,
        increaseBy
    }
}
