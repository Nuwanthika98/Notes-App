import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { NotesModule } from './notes/notes.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [ ConfigModule.forRoot({isGlobal:true}),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService)=>({
        uri: config.get<string>('MONGO_URI'),
      }),
    }),
    UsersModule, 
    AuthModule, 
    NotesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
