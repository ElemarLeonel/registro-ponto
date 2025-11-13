import { useEffect, useRef } from "react";
import { MaskInput } from "maska";

export default function DocumentMaskInput({
    value,
    onValueChange,
    ...props
}) {

    // useRef serve para pegar referência de um elemento HTML
    const inputRef = useRef("");

    useEffect(() => {
        if(!inputRef.current) return;

        const masks = ["###.###.###-##", "##.###.###/####-##"];

        const maskInstance = new MaskInput(inputRef.current, {
            mask: masks
        });

        return () => maskInstance.destroy();
    }, []);

    const handleInput = () => {
        if(inputRef.current && typeof onValueChange === "function"){
            onValueChange(inputRef.current.value);
        }
    }

    return(
        <div>
            <label className="block text-sm font-medium text-gray-700">CPF/CNPJ</label>
            <input
                type="text"
                ref={inputRef}
                defaultValue={value}
                onInput={handleInput}
                {...props}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm
                placeholder-gray-400 focus:ouline-none focus:ring-primary-500 focus:border-primary-500" />
        </div>
    )

}