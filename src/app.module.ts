import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './config/database/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { LanguagesModule } from './modules/languages/languages.module';
import { PartsOfSpeechModule } from './modules/parts-of-speech/parts-of-speech.module';
import { PropertyCategoriesModule } from './modules/property-categories/property-categories.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { DictionariesModule } from './modules/dictionaries/dictionaries.module';
import { WordsModule } from './modules/words/words.module';
import { MeaningsModule } from './modules/meanings/meanings.module';
import { ExamplesModule } from './modules/examples/examples.module';
import { PronunciationCategoriesModule } from './modules/pronunciation-categories/pronunciation-categories.module';
import { PronunciationsModule } from './modules/pronunciations/pronunciations.module';
import { AuthModule } from './modules/auth/auth.module';
import { RolePermissionsModule } from './modules/role-permissions/role-permissions.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    LanguagesModule,
    PartsOfSpeechModule,
    PropertyCategoriesModule,
    PropertiesModule,
    DictionariesModule,
    WordsModule,
    MeaningsModule,
    ExamplesModule,
    PronunciationCategoriesModule,
    PronunciationsModule,
    RolePermissionsModule,
  ],
})
export class AppModule { }
