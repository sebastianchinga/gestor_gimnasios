import { createContext, useRef, useState } from "react";

const ModalContext = createContext();

export const ModalProvider = ({ children }) => {
    const [modal, setModal] = useState(false);
    const modalRef = useRef(null);

    const abrirModal = () => {
        setModal(true);
    }

    const cerrarModal = () => {
        setModal(false);
    }

    return (
        <ModalContext.Provider value={{
            modal,
            modalRef,
            setModal,
            abrirModal,
            cerrarModal
        }}>
            {children}
        </ModalContext.Provider>
    )
}

export default ModalContext