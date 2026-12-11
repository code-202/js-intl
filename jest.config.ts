import { defineConfig } from 'jest'

export default defineConfig({
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                useESM: true,
                // Cette option est cruciale pour éviter les conflits de modules
                tsconfig: {
                    module: 'ESNext',
                    moduleResolution: 'NodeNext',
                    esModuleInterop: true,
                    allowSyntheticDefaultImports: true
                }
            }
        ],
    },
    testMatch: [
        '**/test/**/*.test.ts'
    ],
    preset: 'ts-jest/presets/default-esm',
    extensionsToTreatAsEsm: ['.ts', '.tsx'],
    moduleNameMapper: {
        // Les imports relatifs de src/ utilisent l'extension .js (NodeNext) ; Jest doit résoudre vers le .ts
        '^(\\.{1,2}/.*)\\.js$': '$1',
    },
    testEnvironment: 'node',
});
