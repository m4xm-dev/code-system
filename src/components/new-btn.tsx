//* finished

import { Plus } from "lucide-react"

const NewBtn = ({ text, func }: { text: string, func: () => void }) => (
    <div className="space-y-4">
        <div className="flex justify-end">
            <button
                onClick={func}
                className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 text-gray-900 rounded-lg hover:bg-cyan-400 transition-colors font-medium"
            >
                <Plus className="w-4 h-4" />
                {text}
            </button>
        </div>
    </div>
)


export default NewBtn