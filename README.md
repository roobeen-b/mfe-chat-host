# Host app for running remote mfe-chat app with Module Federation

A host application built with React, Vite, and Module Federation, dynamically consuming remote modules at runtime.

## Getting Started

1. Clone & Install
   ```shell
   git clone https://github.com/roobeen-b/mfe-chat-host
   cd mfe-chat-host
   npm install
   ```
2. Run Dev Server
   ```shell
   npm run dev
   ```
   Ensure remote apps are running and their remoteEntry.js files are accessible.

## Federation Configuration

```js
federation({
      name: "host-app",
      remotes: {
        inquiryPage: {
          type: "module",
          name: "inquiryPage",
          entry: "http://localhost:3001/remoteEntry.js",
          shareScope: "default",
        },
        inquiryDetailPage: {
          type: "module",
          name: "inquiryDetailPage",
          entry: "http://localhost:3001/remoteEntry.js",
          shareScope: "default",
        },
        socketProvider: {
          type: "module",
          name: "socketProvider",
          entry: "http://localhost:3001/remoteEntry.js",
          shareScope: "default",
        },
      },
      shared: {
        react: {
          requiredVersion: "^19.1.1",
          singleton: true,
        },
        "react-dom": {
          requiredVersion: "^19.1.1",
          singleton: true,
        },
        "react-router": {
          requiredVersion: "^7.8.0",
          singleton: true,
        },
        "@reduxjs/toolkit": {
          requiredVersion: "^2.8.2",
          singleton: true,
        },
        "react-redux": {
          requiredVersion: "^9.2.0",
          singleton: true,
        },
        "@emotion/react": {
          singleton: true,
          requiredVersion: "^11.14.0",
        },
      },
    }),
```

| Property  | Description                                                                  |
| :-------- | :--------------------------------------------------------------------------- |
| name      | Unique identifier for the host module                                        |
| remotes   | Remote apps and their entry URLs                                             |
| shared    | Dependencies to deduplicate across host and remotes                          |
| singleton | Ensures only one instance of shared lib (critical for context/state sharing) |

## Consumed Remote Modules

| Remote Name       | Module Path         | Description                |
| :---------------- | :------------------ | :------------------------- |
| inquiryPage       | ./InquiryPage       | Inquiry listing page       |
| inquiryDetailPage | ./InquiryDetailPage | Detailed inquiry view      |
| socketProvider    | ./SocketProvider    | WebSocket context provider |

## References

- [Solving micro-frontend challenges with Module Federation - LogRocket](https://blog.logrocket.com/solving-micro-frontend-challenges-module-federation/)
- [Micro-frontend with Vite + React - DEV](https://dev.to/kevin-uehara/micro-frontend-with-module-federations-part-1-vite-33nd)
