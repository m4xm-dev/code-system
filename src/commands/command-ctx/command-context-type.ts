//* in-process

import { COMMAND, COMMANDS } from "../../types";

interface commandCtxType {
    commands: COMMANDS
    addCommand: (c: COMMAND) => Promise<void>
    deleteCommand: (id: string) => Promise<void>
}

export default commandCtxType;