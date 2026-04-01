"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const scraper_service_1 = require("./scraper.service");
const prisma_service_1 = require("./prisma.service");
const email_verify_service_1 = require("./email-verify.service");
const human_behavior_service_1 = require("./human-behavior.service");
const session_manager_service_1 = require("./session-manager.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        controllers: [app_controller_1.AppController],
        providers: [
            scraper_service_1.ScraperService,
            prisma_service_1.PrismaService,
            email_verify_service_1.EmailVerifyService,
            human_behavior_service_1.HumanBehaviorService,
            session_manager_service_1.SessionManagerService,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map