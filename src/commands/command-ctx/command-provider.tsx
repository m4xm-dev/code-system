//* in-process

import { ReactNode, useEffect, useState } from "react";
import commandCtxType from "./command-context-type";
import { COMMAND, COMMANDS } from "../../types";
import store from "../../utils/store";
import { createSmartContext } from "../../utils/create-smart-context";

const [Provider, useCommand] = createSmartContext<commandCtxType>();

const CommandProvider = ({ children }: { children: ReactNode }) => {
    const [commands, setCommands] = useState<COMMANDS>([])

    useEffect(() => {
        loadStore()
    }, []);

    const loadStore = async (): Promise<void> => {
        const saved: COMMANDS | undefined = await store.get('commands');
        if (saved) setCommands(saved);
    }

    const update = async (updatedList: COMMANDS): Promise<void> => {
        setCommands(updatedList)
        await store.set('commands', updatedList);
        await store.save();
    }

    const addCommand = async (c: COMMAND): Promise<void> => {
        const updatedList = [...commands, c]

        await update(updatedList);
    }

    const deleteCommand = async (id: string): Promise<void> => {
        const updatedList = commands.filter(c => c.id !== id)

        await update(updatedList)
    }


    const values: commandCtxType = {
        commands,
        addCommand,
        deleteCommand
    }
    return (<Provider value={values}>{children}</Provider>)
}

export default CommandProvider;
export { useCommand }