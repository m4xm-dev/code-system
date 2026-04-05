//* finished

import { createContext } from "react";
import templateCtxType from "./template-context-type";

const TemplateContext = createContext<null | templateCtxType>(null);

export default TemplateContext;