import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FireabseService } from './fireabse/fireabse.service';
import { FirebaseController } from './firebase/firebase.controller';
import { FirebaseModule } from './firebase/firebase.module';
import { FirebaseModule } from './firebase/firebase.module';
import { FirebaseService } from './firebase/firebase.service';
import { FirebaseController } from './firebase/firebase.controller';

@Module({
  imports: [FirebaseModule],
  controllers: [AppController, FirebaseController],
  providers: [AppService, FireabseService, FirebaseService],
})
export class AppModule {}
