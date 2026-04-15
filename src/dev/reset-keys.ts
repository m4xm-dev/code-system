import { v4 as uuidv4 } from 'uuid';


interface Identifiable {
    id: string;
    [key: string]: any;
}

interface ResetProps<T extends Identifiable[]> {
    item: T;
}

const resetKeys = <T extends Identifiable[]>({ item }: ResetProps<T>): T => {

    return {
        ...item, 
        id: uuidv4()
    }

    // return item.map(i => ({
    //     ...i,
    //     id: uuidv4()
    // })) as unknown as T; 
};

export default resetKeys;