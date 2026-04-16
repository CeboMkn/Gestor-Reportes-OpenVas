import Image from "next/image"
import marca_agua from "@/public/icono_test.png"

export const MarcaAgua = () => {
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <Image
                src={marca_agua}
                alt="Marca de agua"
                width={400}
                height={400}
                className="opacity-4"
            />
        </div>
    )
}
