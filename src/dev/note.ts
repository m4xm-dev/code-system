
export const asd = [
    {
        "files": [
            {
                "code": "import { toast } from \"react-toastify\";\n\nconst ConfirmationToast = (ask: string) => {\n    // creamos una promesa que se ejecuta y dependiendo de la respuesta esta se resuelve en true o false (devuelve un estado)\n    return new Promise(resolve => {\n        const toastId = toast(\n            <div>\n                <p>{ask}</p>\n                <button onClick={() => { toast.dismiss(toastId); resolve(true) }}>si</button>\n                <button onClick={() => { toast.dismiss(toastId); resolve(false) }}>no</button>\n            </div>,\n            { autoClose: false }\n        )\n    })\n}\n\nexport default ConfirmationToast;",
                "id": "58a044b1-1621-4258-8cbd-dbc69a0d1706",
                "language": "react.tsx",
                "name": "confirmation-toast.tsx"
            },
            {
                "code": "import { ToastContainer } from 'react-toastify';\nimport ConfirmationToast from './example-toast'; // Ajusta la ruta según tu carpeta\n\nconst Example = () => {\n\tconst handleDelete = async () => {\n\t\tconst confirmed = await ConfirmationToast(\"¿Estás seguro de que quieres borrar este elemento?\");\n\n\t\tif (confirmed) {\n\t\t\tconsole.log('success')\n\t\t} else {\n\t\t\tconsole.log('cancelled')\n\t\t}\n\t};\n\n\treturn (\n\t\t<div>\n\t\t\t<button\n\t\t\t\tonClick={handleDelete}\n\t\t\t>\n\t\t\t\tEliminar Registro\n\t\t\t</button>\n\t\t\t<ToastContainer />\n\t\t</div>\n\t);\n};",
                "id": "94fe3c64-aac5-413c-bfd0-c3fe2f9ef8e2",
                "language": "react.tsx",
                "name": "usage.tsx"
            }
        ],
        "name": "notificacion con confirmacion (react toastify)",
        "id": "fe08ca05-8ba1-429b-97b0-0894244ac9cd"
    },
    {
        "files": [
            {
                "code": "//* base\n\nimport { createContext } from \"react\";\nimport exampleCtxType from \"./example-context-type\";\n\n\nconst ExampleContext = createContext<null | exampleCtxType>(null);\n\nexport default ExampleContext;",
                "id": "20016dd2-c749-4a67-ac93-a48715ea720a",
                "language": "typescript",
                "name": "example-context.ts"
            },
            {
                "code": "//* base\n\ninterface exampleCtxType {\n    test: () =>void;\n}\n\nexport default exampleCtxType;",
                "id": "2140a838-22a4-4d0a-954a-454289211492",
                "language": "typescript",
                "name": "example-context-type.ts"
            },
            {
                "code": "//* base\n\nimport { ReactNode, useEffect, useState } from \"react\";\nimport ExampleContext from \"./example-context\";\nimport exampleCtxType from \"./example-context-type\";\n\nconst ExampleProvider = ({ children }: { children: ReactNode }) => {\n\n    useEffect(() => {\n        test()\n    }, []);\n\n    const test = (): void => {\n        console.log('test')\n    }\n\n    const values: exampleCtxType = {\n        test\n    }\n    return (<ExampleContext.Provider value={values}>{children}</ExampleContext.Provider>)\n}\n\nexport default ExampleProvider;",
                "id": "e980b07c-6d0d-4ee0-8acb-46b5e16b6876",
                "language": "react.tsx",
                "name": "example-provider.tsx"
            },
            {
                "code": "//* finished\n\nimport { useContext } from \"react\";\nimport ExampleContext from \"./example-context\";\n\nfunction useExample() {\n    const ctx = useContext(ExampleContext)\n    if (!ctx) {\n        throw new Error(\"useExample must be used within a ExampleProvider\")\n    }\n    return ctx\n}\n\nexport default useExample;",
                "id": "76677d19-37af-4c32-93c3-c8f2c3eb504d",
                "language": "typescript",
                "name": "use-example.ts"
            }
        ],
        "name": "contexto generico",
        "id": "c398149f-3dac-4ae2-947a-35f9e2087e4f"
    },
    {
        "files": [
            {
                "code": "interface RenderProps {\n    // se toma un parametro como una funcion que toma otra funcion como parametro\n    //la misma devuelve el componente \n    children: (action: () => void) => ReactNode;\n}\n\nconst LogicInjector = ({ children }: RenderProps) => {\n    const property = () => {\n        console.log(\"Ejecutando lógica compartida...\");\n    };\n\n    return children(property)\n};\n\nexport default LogicInjector",
                "id": "1b901cd8-5dd4-4c51-8d96-ca02ebcd4abb",
                "language": "typescript",
                "name": "injector.tsx"
            },
            {
                "code": "import LogicInjector from './injector'; \n\nconst Example = () => {\n\n\treturn (\n\t\t<LogicInjector>\n\t\t\t{action => (\n\t\t\t\t<button onClick={action}>\n\t\t\t\t\tasdasd\n\t\t\t\t</button>\n\t\t\t)}\n\t\t</LogicInjector>\n\t);\n};",
                "id": "42e00863-930d-4e0e-8574-1ecbc2d76387",
                "language": "react.tsx",
                "name": "injected.tsx"
            }
        ],
        "name": "componente basico HOC, inyeccion de logica",
        "id": "54177eed-7e14-4cf2-843a-b711df6770cb"
    },
    {
        "files": [
            {
                "code": "export interface CapsuleProps {\n    prop1: any;\n    prop2: any;\n    func: () => void;\n}\n\n//funcion que retorna e componente con las propiedades inyectadas (el inyector conoce las propiedades que deben ser inyectadas)\nexport function Logic(Component: ComponentType<CapsuleProps>) {\n    return (prop1: any, prop2: any) => {\n\n        const func = () => {\n            console.log(\"funcion desde la logica\");\n        };\n\n        return (\n            <Component\n                prop1={prop1}\n                prop2={prop2}\n                func={func}\n            />\n        );\n    };\n}",
                "id": "420c0435-7299-4d4c-b93f-dd5cd050e96e",
                "language": "react.tsx",
                "name": "logic.tsx"
            },
            {
                "code": "//capsula que recibira la logica\nconst Capsule = ({ prop1, prop2, func }: CapsuleProps) => {\n    return (\n        <button\n            onClick={func}\n        >\n            <p>{prop1}</p><p>{prop2}</p>\n        </button>\n    );\n};",
                "id": "2e960f97-d206-4344-a7c2-1d1a6f009f12",
                "language": "react.tsx",
                "name": "capsule.tsx"
            },
            {
                "code": "//combinacion de los componentes con un prop faltante\n//se puede preparar el componente para colocarle la propiedad luego\nexport const complement = Logic(Capsule);\n\n//o simplemente agregarsela ahora\n\nexport const complement = Logic(Capsule)('prop 1', 'prop 2');",
                "id": "6ae013e3-ecb8-4891-bd64-1d7a4fe0b530",
                "language": "typescript",
                "name": "complement.ts"
            }
        ],
        "name": "HOC inyector de logica con props heredados",
        "id": "7c68d57b-4a29-470c-b2ff-57db0e262a52"
    },
    {
        "files": [
            {
                "code": "import { useEffect } from 'react'\n\nconst MeasureWrap = ({ name, children }: { name: string, children: React.ReactNode }) => {\n    const t0 = performance.now();\n    \n    useEffect(() => {\n        const t1 = performance.now();\n        console.log(`[${name}] tardó: ${(t1 - t0).toFixed(4)}ms`);\n    });\n\n    return (\n        <div className=\"border p-2 mb-4\">\n            {children}\n        </div>\n    );\n};",
                "id": "0540e164-d1ef-4916-be64-2c8c81b7de52",
                "language": "react.tsx",
                "name": "TestWarp.tsx"
            },
            {
                "code": "import MeasureWrap from './mesure-warp'\n\nconst Test = () => {\n    \n    return (\n        <MeasureWrap name=\"Original\"><Code text={code} /></MeasureWrap>\n    );\n};",
                "id": "6328cb11-8cac-4fe8-a7aa-732122d0611a",
                "language": "react.tsx",
                "name": "test.tsx"
            }
        ],
        "name":"warper calculador de montaje de componentes",
        "id": "39059e1d-b1fa-461b-8332-f6baf55723bd"
    },
    {
        "files": [
            {
                "code": "\nconst Example = () => {\n\n\treturn (\n\t\t<div className=\"flex flex-wrap gap-2\">\n\t\t\t<div className='grow basis-52 bg-red-500'>uno 1</div>\n\t\t\t<div className='grow basis-52 bg-red-500'>dos 2</div>\n\t\t\t<div className='grow basis-52 bg-yellow-500'>tres 3</div>\n\t\t\t<div className='grow basis-52 bg-blue-500'>cuatro 4</div>\n\t\t\t<div className='grow basis-52 bg-orange-500'>cinco 5</div>\n\t\t</div>\n\t);\n};\n\nexport default Example",
                "id": "62bc55db-70ff-47ce-a3f9-e047e8829d83",
                "language": "react.tsx",
                "name": "component.tsx"
            }
        ],
        "name":"ordenamiento de items con flex-warp (tailwindcss)",
        "id": "d0e854cb-041b-4e78-835e-4723fa47f0f4"
    },
    {
        "files": [
            {
                "code": "import { useEffect, useRef } from \"react\"\n\ninterface TracePoint {\n    x: number\n    y: number\n}\n\ninterface Particle {\n    vx: number\n    vy: number\n    R: number\n    speed: number\n    q: number\n    D: number\n    force: number\n    f: string\n    trace: TracePoint[]\n}\n\nexport default function HeartCanvas() {\n    const canvasRef = useRef<HTMLCanvasElement>(null)\n\n    useEffect(() => {\n        const canvas = canvasRef.current\n        if (!canvas) return\n\n        const ctx = canvas.getContext(\"2d\")\n        if (!ctx) return\n\n        const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(\n            (navigator.userAgent || \"\").toLowerCase()\n        )\n        const koef = isMobile ? 0.5 : 1\n\n        let width = (canvas.width = koef * window.innerWidth)\n        let height = (canvas.height = koef * window.innerHeight)\n        const rand = Math.random\n\n        ctx.fillStyle = \"rgba(0,0,0,1)\"\n        ctx.fillRect(0, 0, width, height)\n\n        const heartPosition = (rad: number): [number, number] => {\n            return [\n                Math.pow(Math.sin(rad), 3),\n                -(15 * Math.cos(rad) - 5 * Math.cos(2 * rad) - 2 * Math.cos(3 * rad) - Math.cos(4 * rad)),\n            ]\n        }\n\n        const scaleAndTranslate = (\n            pos: [number, number],\n            sx: number,\n            sy: number,\n            dx: number,\n            dy: number\n        ): [number, number] => {\n            return [dx + pos[0] * sx, dy + pos[1] * sy]\n        }\n\n        const handleResize = () => {\n            width = canvas.width = koef * window.innerWidth\n            height = canvas.height = koef * window.innerHeight\n            ctx.fillStyle = \"rgba(0,0,0,1)\"\n            ctx.fillRect(0, 0, width, height)\n        }\n\n        window.addEventListener(\"resize\", handleResize)\n\n        const traceCount = isMobile ? 20 : 50\n        const pointsOrigin: [number, number][] = []\n        const dr = isMobile ? 0.3 : 0.1\n\n        for (let i = 0; i < Math.PI * 2; i += dr) {\n            pointsOrigin.push(scaleAndTranslate(heartPosition(i), 210, 13, 0, 0))\n        }\n        for (let i = 0; i < Math.PI * 2; i += dr) {\n            pointsOrigin.push(scaleAndTranslate(heartPosition(i), 150, 9, 0, 0))\n        }\n        for (let i = 0; i < Math.PI * 2; i += dr) {\n            pointsOrigin.push(scaleAndTranslate(heartPosition(i), 90, 5, 0, 0))\n        }\n\n        const heartPointsCount = pointsOrigin.length\n        const targetPoints: [number, number][] = []\n\n        const pulse = (kx: number, ky: number) => {\n            for (let i = 0; i < pointsOrigin.length; i++) {\n                targetPoints[i] = [\n                    kx * pointsOrigin[i][0] + width / 2,\n                    ky * pointsOrigin[i][1] + height / 2,\n                ]\n            }\n        }\n\n        const particles: Particle[] = []\n\n        for (let i = 0; i < heartPointsCount; i++) {\n            const x = rand() * width\n            const y = rand() * height\n            const trace: TracePoint[] = []\n\n            for (let k = 0; k < traceCount; k++) {\n                trace[k] = { x, y }\n            }\n\n            particles[i] = {\n                vx: 0,\n                vy: 0,\n                R: 2,\n                speed: rand() + 5,\n                q: ~~(rand() * heartPointsCount),\n                D: 2 * (i % 2) - 1,\n                force: 0.2 * rand() + 0.7,\n                f: `hsla(0,${~~(40 * rand() + 100)}%,${~~(60 * rand() + 20)}%,.3)`,\n                trace,\n            }\n        }\n\n        const config = {\n            traceK: 0.4,\n            timeDelta: 0.01,\n        }\n\n        let time = 0\n        let animationId: number\n\n        const loop = () => {\n            const n = -Math.cos(time)\n            pulse((1 + n) * 0.5, (1 + n) * 0.5)\n            time += (Math.sin(time) < 0 ? 9 : n > 0.8 ? 0.2 : 1) * config.timeDelta\n\n            ctx.fillStyle = \"rgba(0,0,0,.1)\"\n            ctx.fillRect(0, 0, width, height)\n\n            for (let i = particles.length; i--;) {\n                const u = particles[i]\n                const q = targetPoints[u.q]\n                const dx = u.trace[0].x - q[0]\n                const dy = u.trace[0].y - q[1]\n                const length = Math.sqrt(dx * dx + dy * dy)\n\n                if (10 > length) {\n                    if (0.95 < rand()) {\n                        u.q = ~~(rand() * heartPointsCount)\n                    } else {\n                        if (0.99 < rand()) {\n                            u.D *= -1\n                        }\n                        u.q += u.D\n                        u.q %= heartPointsCount\n                        if (0 > u.q) {\n                            u.q += heartPointsCount\n                        }\n                    }\n                }\n\n                u.vx += (-dx / length) * u.speed\n                u.vy += (-dy / length) * u.speed\n                u.trace[0].x += u.vx\n                u.trace[0].y += u.vy\n                u.vx *= u.force\n                u.vy *= u.force\n\n                for (let k = 0; k < u.trace.length - 1;) {\n                    const T = u.trace[k]\n                    const N = u.trace[++k]\n                    N.x -= config.traceK * (N.x - T.x)\n                    N.y -= config.traceK * (N.y - T.y)\n                }\n\n                ctx.fillStyle = u.f\n                for (let k = 0; k < u.trace.length; k++) {\n                    ctx.fillRect(u.trace[k].x, u.trace[k].y, 1, 1)\n                }\n            }\n\n            animationId = window.requestAnimationFrame(loop)\n        }\n\n        loop()\n\n        return () => {\n            window.removeEventListener(\"resize\", handleResize)\n            window.cancelAnimationFrame(animationId)\n        }\n    }, [])\n\n    return (\n        <canvas\n            ref={canvasRef}\n            className=\"block w-full h-full\"\n            style={{\n                left: 0,\n                top: 0,\n                width: '100%',\n                height: '100%',\n                backgroundColor: '#00000033'\n            }}\n        />\n    )\n}\n",
                "id": "fb210187-d442-4193-8bcf-7bba05aff482",
                "language": "react.tsx",
                "name": "heart.tsx"
            }
        ],
        "name": "corazon en canvas con react ",
        "id": "34198715-4845-4fe0-bee5-7b080e48b863"
    },
    {
        "files": [
            {
                "code": "import React, { createContext, useContext, useState, ReactNode } from 'react';\n\n// Esta función genérica <T> abstrae todo el \"ruido\"\nexport function createSmartContext<T>() {\n  const Context = createContext<T | undefined>(undefined);\n\n  const useSmartContext = () => {\n    const context = useContext(Context);\n    if (!context) {\n      throw new Error(\"useSmartContext debe usarse dentro de su Provider correspondiente\");\n    }\n    return context;\n  };\n\n  return [Context.Provider, useSmartContext] as const;\n}",
                "id": "2b46256d-5541-43df-a132-82b39870ba6d",
                "language": "typescript",
                "name": "create-smart-context.ts"
            },
            {
                "code": "interface ExampleContextType {\n}\n\nconst [TestProvider, useTasks] = createSmartContext<ExampleContextType>();\n\nexport const ExampleProvider = ({ children }: { children: ReactNode }) => {\n\n  return (\n    <TestProvider value={{}}>\n      {children}\n    </TestProvider>\n  );\n};\n\nexport { useExample };",
                "id": "dc67dfae-992c-49c7-8d61-0ce9be9ade65",
                "language": "react.tsx",
                "name": "example-context.tsx"
            }
        ],
        "name": "reductor de contextos repetitivos",
        "id": "567578d6-3912-4069-b2de-c8110e4c5d42"
    }
]
