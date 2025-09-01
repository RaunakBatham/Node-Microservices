# Setup Instructions For A New Project

1. Create a new folder.
    ```bash
    mkdir new_project
    ```
2. Initialize git.
    ```bash
    git init
    ```
3. Initialize npm.
    ```bash
    npm init
    ```
4. Install necessary packages.
    ```bash
    npm install [package_name]
    ```
5. Initialize typescript.
    ```bash
    tsc --init
    ```
    ```json
    "compilerOptions": {
      "target": "es2016",
      "module": "commonjs",
      "resolveJsonModule": true,
      "sourceMap": true,
      "esModuleInterop": true,
      "forceConsistentCasingInFileNames": true,
      "strict": true,
      "skipLibCheck": true
    }
    ```
6. Setup VS Code settings.json and launch.json
    ```json settings.json
    "files.exclude": {
      "**/*node_modules": true,
      "**/*.js.map": true,
      "**/*.js": true
    }
    ```
    ```json launch.json
    "version": "0.2.0",
    "configurations": [
      {
        "type": "node",
        "request": "launch",
        "name": "Launch Program",
        "skipFiles": ["<node_internals>/**"],
        "program": "${workspaceFolder}/main.ts",
        "outFiles": ["${workspaceFolder}/**/*.js"]
      }
    ]
    ```
