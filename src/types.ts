//* functional

export type PROJ = { 
    id: string
    name: string, 
    path: string, 
    languages: string[] 
};
export type PROJS = PROJ[];

export type TEMP_FILE = {
    id: string
    name: string
    language: string
    code: string
}

export type TEMP = { id: string, name: string, files: TEMP_FILE[] }
export type TEMPS = TEMP[];

export type TEXTS = { title: string, sendButton: string}

export type TASK = {
    id: string
    status: boolean
    text: string
}

export type TASKS = TASK[];


export type TASK_LIST = {
    id: string
    name: string
    tasks: TASKS
}



export type COMMAND = {
    id: string
    command: string 
    description: string
}
export type COMMANDS = COMMAND[]