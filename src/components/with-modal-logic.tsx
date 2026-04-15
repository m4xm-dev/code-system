//* finished

import { ComponentType, Dispatch, SetStateAction, useState } from "react";
import { createPortal } from "react-dom";

export interface ButtonProps {
    text?: string;
    onOpen: () => void;
}

export type ModalProps<T, U extends object = {}> = U & {
    onClose: () => void;
    data: T;
    setData: Dispatch<SetStateAction<T>>;
    onSend: () => void;
};


function withModalLogic<T, U extends object = {}>(
    Button: ComponentType<ButtonProps>,
    Modal: ComponentType<ModalProps<T, U>>
) {
    return ({ buttonText, modalProps, data, send }: { buttonText?: string, modalProps?: U, data: T, send: (data: T) => void }) => {
        const [isOpen, setIsOpen] = useState(false);
        const [currentData, setCurrentData] = useState(data);

        const open = () => {
            setCurrentData(data)
            setIsOpen(true);
        }
        const close = () => {
            setCurrentData(data)
            setIsOpen(false)
        };

        const commit = () => {
            send(currentData)
            setCurrentData(data)
            setIsOpen(false)
        }

        return (
            <>
                <Button text={buttonText} onOpen={open} />

                {isOpen && createPortal(
                    <Modal
                        {...(modalProps) as U}
                        data={currentData}
                        setData={setCurrentData}
                        onSend={commit}
                        onClose={close}
                    />,
                    document.body
                )}
            </>
        );
    };
}

export default withModalLogic