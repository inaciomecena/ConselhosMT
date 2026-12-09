import { Module, Global, OnModuleDestroy } from "@nestjs/common";
import { prisma, desconectar } from "./prisma.provider.js";

@Global()
@Module({
  providers: [{ provide: "PRISMA", useValue: prisma }],
  exports: ["PRISMA"],
})
export class DatabaseModule implements OnModuleDestroy {
  async onModuleDestroy() {
    await desconectar();
  }
}
