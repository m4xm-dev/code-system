//* finished

import { ComponentType } from "react"

interface TabBtnType {
    Icon?: ComponentType<{ className: string }>
    text: string
    func: (tabId: string) => void
    activeTab: string
    thisTab: string
    tabId: string
}
const TabBtn = ({ Icon, text, func, activeTab, thisTab, tabId }: TabBtnType) => {

    return (
        <button
            onClick={()=>func(tabId)}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-colors border-b-2 -mb-px ${activeTab === thisTab
                ? "border-cyan-500 text-cyan-500"
                : "border-transparent text-gray-400 hover:text-gray-200"
                }`}
        >
            {Icon && <Icon className='w-4 h-4'/>}
            {text}
        </button>
    )
}

export default TabBtn