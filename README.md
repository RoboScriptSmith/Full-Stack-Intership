# Full-Stack Internship Portfolio (Nov 2022 – Jan 2023)

A module-by-module archive of Node.js backend fundamentals, Express routing, Socket.IO real-time messaging, database CRUD exercises, and a small **Full-Stack Issue & Sprint Tracker** capstone built during my internship.

## Curriculum Modules

| Module | Directory | Topics Covered |
|---|---|---|
| Module 01 | `module-01-node-fundamentals/` | Node CLI, core modules, basic `http`/`https` servers & requests |
| Module 02 | `module-02-functions-and-modules/` | Arrow & anonymous functions, buffers, CommonJS exports & helpers |
| Module 03 | `module-03-npm-and-dependencies/` | `package.json` scripts, local vs global npm dependencies |
| Module 04 | `module-04-file-system/` | Sync/async `fs` CRUD (`readFile`, `writeFile`, `appendFile`, `unlink`) |
| Module 05 | `module-05-buffers/` | Buffer allocation, encoding, concatenation, slicing & manipulation |
| Module 06 | `module-06-streams/` | Readable, writable, duplex streams & `.pipe()` pipelines |
| Module 07 | `module-07-callbacks-and-debugging/` | Error-first callbacks, structured logging (`winston`), async handlers |
| Module 08 | `module-08-events/` | `EventEmitter`, listener binding, custom emitter inheritance |
| Module 09 | `module-09-express-basics/` | Express hello world, routes, EJS partials & Pug templates |
| Module 10 | `module-10-middleware-and-static/` | Static file serving, request timing & centralized error middleware |
| Module 11 | `module-11-realtime-socketio/` | Socket.IO connection events, broadcasting, namespaces & rooms |
| Module 12 | `module-12-databases/` | Env-safe Mongoose & MySQL connections, `SELECT`, `UPDATE`, `DELETE` |
| Capstone | `capstone-issue-tracker/` | Full-stack Node REST API + responsive HTML/CSS/JS Issue Tracker |

## Running Tests & Capstone

```bash
# Run all module & capstone unit/integration tests
npm test

# Start the Full-Stack Capstone Dashboard (http://localhost:3030)
npm run start:capstone
```

---
Release Version: `1.0.0`
