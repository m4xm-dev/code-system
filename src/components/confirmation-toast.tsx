//* finished

import { toast } from "react-toastify";

const confirmationToast = (ask: string) => {
    return new Promise(resolve => {
        const toastId = toast(
            <div className="bg-[#161922] flex flex-col">
                <p className="font-semibold text-base text-gray-400 mb-2">{ask}</p>
                <div className="flex justify-around">
                    <button
                        onClick={() => {
                            toast.dismiss(toastId);
                            resolve(true)
                        }}
                        className="p-2 pb-0 text-gray-500 hover:text-green-400 hover:bg-green-400/10 rounded-lg transition-colors"
                    >
                        si
                    </button>
                    <button
                        onClick={() => {
                            toast.dismiss(toastId);
                            resolve(false)
                        }}
                        className="p-2 pb-0 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    >

                        no
                    </button>
                </div>
            </div>,
            { autoClose: false, style: { backgroundColor: '#161922' } }
        )
    })
}

export default confirmationToast;



