//* finished

import { ComponentType, ReactNode } from "react"
import { PROJS, TEMPS } from "../types"

interface listType {
    Icon: ComponentType<{ className: string }>
    text: string
    list: PROJS | TEMPS
    children: ReactNode
}

const List = ({ Icon, text, list, children }: listType) => (
    <div className="space-y-3">
        {list.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
                <Icon className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{text}</p>
            </div>
        ) : (children)}
    </div>
)


export default List 