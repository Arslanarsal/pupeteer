"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.6.0",
    "engineVersion": "75cbdc1eb7150937890ad5465d861175c6624711",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nmodel Lead {\n  id              Int      @id @default(autoincrement())\n  name            String\n  title           String?\n  company         String?\n  location        String?\n  about           String?\n  linkedinUrl     String   @unique @map(\"linkedin_url\")\n  email           String?\n  emailVerified   Boolean  @default(false) @map(\"email_verified\")\n  phone           String?\n  companyWebsite  String?  @map(\"company_website\")\n  industry        String?\n  profilePhotoUrl String?  @map(\"profile_photo_url\")\n  connectionCount String?  @map(\"connection_count\")\n  followerCount   String?  @map(\"follower_count\")\n  experience      Json?\n  education       Json?\n  skills          String[] @default([])\n  websiteUrl      String?  @map(\"website_url\")\n  companySize     String?  @map(\"company_size\")\n  icpTag          String?  @map(\"icp_tag\")\n  scrapedAt       DateTime @default(now()) @map(\"scraped_at\")\n\n  @@map(\"leads\")\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Lead\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"title\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"company\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"location\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"about\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"linkedinUrl\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"linkedin_url\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"emailVerified\",\"kind\":\"scalar\",\"type\":\"Boolean\",\"dbName\":\"email_verified\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"companyWebsite\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"company_website\"},{\"name\":\"industry\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"profilePhotoUrl\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"profile_photo_url\"},{\"name\":\"connectionCount\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"connection_count\"},{\"name\":\"followerCount\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"follower_count\"},{\"name\":\"experience\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"education\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"skills\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"websiteUrl\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"website_url\"},{\"name\":\"companySize\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"company_size\"},{\"name\":\"icpTag\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"icp_tag\"},{\"name\":\"scrapedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"scraped_at\"}],\"dbName\":\"leads\"}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Lead.findUnique\",\"Lead.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Lead.findFirst\",\"Lead.findFirstOrThrow\",\"Lead.findMany\",\"data\",\"Lead.createOne\",\"Lead.createMany\",\"Lead.createManyAndReturn\",\"Lead.updateOne\",\"Lead.updateMany\",\"Lead.updateManyAndReturn\",\"create\",\"update\",\"Lead.upsertOne\",\"Lead.deleteOne\",\"Lead.deleteMany\",\"having\",\"_count\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Lead.groupBy\",\"Lead.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"name\",\"title\",\"company\",\"location\",\"about\",\"linkedinUrl\",\"email\",\"emailVerified\",\"phone\",\"companyWebsite\",\"industry\",\"profilePhotoUrl\",\"connectionCount\",\"followerCount\",\"experience\",\"education\",\"skills\",\"websiteUrl\",\"companySize\",\"icpTag\",\"scrapedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"has\",\"hasEvery\",\"hasSome\",\"string_contains\",\"string_starts_with\",\"string_ends_with\",\"array_starts_with\",\"array_ends_with\",\"array_contains\",\"contains\",\"startsWith\",\"endsWith\",\"set\",\"increment\",\"decrement\",\"multiply\",\"divide\",\"push\"]"),
    graph: "QgsQGRwAAC8AMB0AAAQAEB4AAC8AMB8CAAAAASABADEAISEBADIAISIBADIAISMBADIAISQBADIAISUBAAAAASYBADIAIScgADMAISgBADIAISkBADIAISoBADIAISsBADIAISwBADIAIS0BADIAIS4AADQAIC8AADQAIDAAACAAIDEBADIAITIBADIAITMBADIAITRAADUAIQEAAAABACABAAAAAQAgGRwAAC8AMB0AAAQAEB4AAC8AMB8CADAAISABADEAISEBADIAISIBADIAISMBADIAISQBADIAISUBADEAISYBADIAIScgADMAISgBADIAISkBADIAISoBADIAISsBADIAISwBADIAIS0BADIAIS4AADQAIC8AADQAIDAAACAAIDEBADIAITIBADIAITMBADIAITRAADUAIRAhAAA2ACAiAAA2ACAjAAA2ACAkAAA2ACAmAAA2ACAoAAA2ACApAAA2ACAqAAA2ACArAAA2ACAsAAA2ACAtAAA2ACAuAAA2ACAvAAA2ACAxAAA2ACAyAAA2ACAzAAA2ACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAWHwIAAAABIAEAAAABIQEAAAABIgEAAAABIwEAAAABJAEAAAABJQEAAAABJgEAAAABJyAAAAABKAEAAAABKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAAAABLoAAAAABL4AAAAABMAAAQgAgMQEAAAABMgEAAAABMwEAAAABNEAAAAABAQgAAAkAIBYfAgAAAAEgAQAAAAEhAQAAAAEiAQAAAAEjAQAAAAEkAQAAAAElAQAAAAEmAQAAAAEnIAAAAAEoAQAAAAEpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAAAAEugAAAAAEvgAAAAAEwAABCACAxAQAAAAEyAQAAAAEzAQAAAAE0QAAAAAEBCAAACwAwAQgAAAsAMBYfAgBBACEgAQA8ACEhAQA9ACEiAQA9ACEjAQA9ACEkAQA9ACElAQA8ACEmAQA9ACEnIAA-ACEoAQA9ACEpAQA9ACEqAQA9ACErAQA9ACEsAQA9ACEtAQA9ACEugAAAAAEvgAAAAAEwAAA_ACAxAQA9ACEyAQA9ACEzAQA9ACE0QABAACECAAAAAQAgCAAADgAgFh8CAEEAISABADwAISEBAD0AISIBAD0AISMBAD0AISQBAD0AISUBADwAISYBAD0AIScgAD4AISgBAD0AISkBAD0AISoBAD0AISsBAD0AISwBAD0AIS0BAD0AIS6AAAAAAS-AAAAAATAAAD8AIDEBAD0AITIBAD0AITMBAD0AITRAAEAAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgFRUAADcAIBYAADgAIBcAADsAIBgAADoAIBkAADkAICEAADYAICIAADYAICMAADYAICQAADYAICYAADYAICgAADYAICkAADYAICoAADYAICsAADYAICwAADYAIC0AADYAIC4AADYAIC8AADYAIDEAADYAIDIAADYAIDMAADYAIBkcAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAdACEiAQAdACEjAQAdACEkAQAdACElAQAcACEmAQAdACEnIAAeACEoAQAdACEpAQAdACEqAQAdACErAQAdACEsAQAdACEtAQAdACEuAAAfACAvAAAfACAwAAAgACAxAQAdACEyAQAdACEzAQAdACE0QAAhACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIBkcAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAdACEiAQAdACEjAQAdACEkAQAdACElAQAcACEmAQAdACEnIAAeACEoAQAdACEpAQAdACEqAQAdACErAQAdACEsAQAdACEtAQAdACEuAAAfACAvAAAfACAwAAAgACAxAQAdACEyAQAdACEzAQAdACE0QAAhACENFQAAIwAgFgAALgAgFwAAIwAgGAAAIwAgGQAAIwAgNQIAAAABNgIAAAAENwIAAAAEOAIAAAABOQIAAAABOgIAAAABOwIAAAABPAIALQAhDhUAACMAIBgAACwAIBkAACwAIDUBAAAAATYBAAAABDcBAAAABDgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBACsAIUYBAAAAAUcBAAAAAUgBAAAAAQ4VAAAlACAYAAAqACAZAAAqACA1AQAAAAE2AQAAAAU3AQAAAAU4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQApACFGAQAAAAFHAQAAAAFIAQAAAAEFFQAAIwAgGAAAKAAgGQAAKAAgNSAAAAABPCAAJwAhDxUAACUAIBgAACYAIBkAACYAIDWAAAAAATiAAAAAATmAAAAAATqAAAAAATuAAAAAATyAAAAAAUABAAAAAUEBAAAAAUIBAAAAAUOAAAAAAUSAAAAAAUWAAAAAAQQ1AQAAAAU9AQAAAAE-AQAAAAQ_AQAAAAQLFQAAIwAgGAAAJAAgGQAAJAAgNUAAAAABNkAAAAAEN0AAAAAEOEAAAAABOUAAAAABOkAAAAABO0AAAAABPEAAIgAhCxUAACMAIBgAACQAIBkAACQAIDVAAAAAATZAAAAABDdAAAAABDhAAAAAATlAAAAAATpAAAAAATtAAAAAATxAACIAIQg1AgAAAAE2AgAAAAQ3AgAAAAQ4AgAAAAE5AgAAAAE6AgAAAAE7AgAAAAE8AgAjACEINUAAAAABNkAAAAAEN0AAAAAEOEAAAAABOUAAAAABOkAAAAABO0AAAAABPEAAJAAhCDUCAAAAATYCAAAABTcCAAAABTgCAAAAATkCAAAAAToCAAAAATsCAAAAATwCACUAIQw1gAAAAAE4gAAAAAE5gAAAAAE6gAAAAAE7gAAAAAE8gAAAAAFAAQAAAAFBAQAAAAFCAQAAAAFDgAAAAAFEgAAAAAFFgAAAAAEFFQAAIwAgGAAAKAAgGQAAKAAgNSAAAAABPCAAJwAhAjUgAAAAATwgACgAIQ4VAAAlACAYAAAqACAZAAAqACA1AQAAAAE2AQAAAAU3AQAAAAU4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQApACFGAQAAAAFHAQAAAAFIAQAAAAELNQEAAAABNgEAAAAFNwEAAAAFOAEAAAABOQEAAAABOgEAAAABOwEAAAABPAEAKgAhRgEAAAABRwEAAAABSAEAAAABDhUAACMAIBgAACwAIBkAACwAIDUBAAAAATYBAAAABDcBAAAABDgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBACsAIUYBAAAAAUcBAAAAAUgBAAAAAQs1AQAAAAE2AQAAAAQ3AQAAAAQ4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQAsACFGAQAAAAFHAQAAAAFIAQAAAAENFQAAIwAgFgAALgAgFwAAIwAgGAAAIwAgGQAAIwAgNQIAAAABNgIAAAAENwIAAAAEOAIAAAABOQIAAAABOgIAAAABOwIAAAABPAIALQAhCDUIAAAAATYIAAAABDcIAAAABDgIAAAAATkIAAAAAToIAAAAATsIAAAAATwIAC4AIRkcAAAvADAdAAAEABAeAAAvADAfAgAwACEgAQAxACEhAQAyACEiAQAyACEjAQAyACEkAQAyACElAQAxACEmAQAyACEnIAAzACEoAQAyACEpAQAyACEqAQAyACErAQAyACEsAQAyACEtAQAyACEuAAA0ACAvAAA0ACAwAAAgACAxAQAyACEyAQAyACEzAQAyACE0QAA1ACEINQIAAAABNgIAAAAENwIAAAAEOAIAAAABOQIAAAABOgIAAAABOwIAAAABPAIAIwAhCzUBAAAAATYBAAAABDcBAAAABDgBAAAAATkBAAAAAToBAAAAATsBAAAAATwBACwAIUYBAAAAAUcBAAAAAUgBAAAAAQs1AQAAAAE2AQAAAAU3AQAAAAU4AQAAAAE5AQAAAAE6AQAAAAE7AQAAAAE8AQAqACFGAQAAAAFHAQAAAAFIAQAAAAECNSAAAAABPCAAKAAhDDWAAAAAATiAAAAAATmAAAAAATqAAAAAATuAAAAAATyAAAAAAUABAAAAAUEBAAAAAUIBAAAAAUOAAAAAAUSAAAAAAUWAAAAAAQg1QAAAAAE2QAAAAAQ3QAAAAAQ4QAAAAAE5QAAAAAE6QAAAAAE7QAAAAAE8QAAkACEAAAAAAAABSQEAAAABAUkBAAAAAQFJIAAAAAECSQEAAAAETgEAAAAFAUlAAAAAAQVJAgAAAAFKAgAAAAFLAgAAAAFMAgAAAAFNAgAAAAEBSQEAAAAEAAAAAAUVAAYWAAcXAAgYAAkZAAoAAAAAAAUVAAYWAAcXAAgYAAkZAAoBAgECAwEFBgEGBwEHCAEJCgEKDAILDQMMDwENEQIOEgQREwESFAETFQIaGAUbGQs"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await Promise.resolve().then(() => __importStar(require('node:buffer')));
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await Promise.resolve().then(() => __importStar(require("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"))),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await Promise.resolve().then(() => __importStar(require("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js")));
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map