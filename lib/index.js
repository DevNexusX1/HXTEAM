import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#ff2b2b")(`
██████╗ ███████╗██╗  ██╗
██╔══██╗██╔════╝╚██╗██╔╝
██║  ██║█████╗   ╚███╔╝ 
██║  ██║██╔══╝   ██╔██╗ 
██████╔╝███████╗██╔╝ ██╗
╚═════╝ ╚══════╝╚═╝  ╚═╝
`));
console.log(chalk.hex("#ff2b2b")("Baileys modified by: DevNexusX\n"));
console.log(chalk.gray("Follow t.me/flashaudioFor More Updates"));
console.log(chalk.cyan("DevNexusX-HX\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;
