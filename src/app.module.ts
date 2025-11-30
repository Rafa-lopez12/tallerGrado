import { AuthModule } from './auth/auth.module';

import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { PasajeroModule } from './pasajero/pasajero.module';
import { ConductorModule } from './conductor/conductor.module';
import { ViajeModule } from './viaje/viaje.module';
import { ReservaModule } from './reserva/reserva.module';
import { PagoModule } from './pago/pago.module';
import { VehiculoModule } from './vehiculo/vehiculo.module';
import { DocumentoconductorModule } from './documentoconductor/documentoconductor.module';
import { HistorialviajeModule } from './historialviaje/historialviaje.module';
import { CalificacionconductorModule } from './calificacionconductor/calificacionconductor.module';
import { CalificacionpasajeroModule } from './calificacionpasajero/calificacionpasajero.module';
import { NotificacionModule } from './notificacion/notificacion.module';
import { ConversacionModule } from './conversacion/conversacion.module';
import { ParticipanteconversacionModule } from './participanteconversacion/participanteconversacion.module';
import { MensajeModule } from './mensaje/mensaje.module';
import { ReporteModule } from './reporte/reporte.module';
import { PrediccionrutaModule } from './prediccionruta/prediccionruta.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeOrmConfig,
    }),
    TypeOrmModule.forFeature([
      // Entidades principales
      require('./entities/usuario.entity').Usuario,
      require('./entities/pasajero.entity').Pasajero,
      require('./entities/conductor.entity').Conductor,
      require('./entities/estadoverificacion.entity').EstadoVerificacion,
      require('./entities/documentoconductor.entity').DocumentoConductor,
      require('./entities/vehiculo.entity').Vehiculo,
      require('./entities/tipoviaje.entity').TipoViaje,
      require('./entities/estadoviaje.entity').EstadoViaje,
      require('./entities/viaje.entity').Viaje,
      require('./entities/estadoreserva.entity').EstadoReserva,
      require('./entities/motivocancelacion.entity').MotivoCancelacion,
      require('./entities/reserva.entity').Reserva,
      require('./entities/metodopago.entity').MetodoPago,
      require('./entities/estadopago.entity').EstadoPago,
      require('./entities/pago.entity').Pago,
      require('./entities/puntoparada.entity').PuntoParada,
      require('./entities/historialviaje.entity').HistorialViaje,
      require('./entities/calificacionconductor.entity').CalificacionConductor,
      require('./entities/calificacionpasajero.entity').CalificacionPasajero,
      require('./entities/tiponotificacion.entity').TipoNotificacion,
      require('./entities/notificacion.entity').Notificacion,
      require('./entities/conversacion.entity').Conversacion,
      require('./entities/participanteconversacion.entity').ParticipanteConversacion,
      require('./entities/mensaje.entity').Mensaje,
      require('./entities/tiporeporte.entity').TipoReporte,
      require('./entities/reporte.entity').Reporte,
      require('./entities/prediccionruta.entity').PrediccionRuta,
    ]),
    UsuarioModule,
    PasajeroModule,
    ConductorModule,
    ViajeModule,
    ReservaModule,
    PagoModule,
    VehiculoModule,
    DocumentoconductorModule,
    HistorialviajeModule,
    CalificacionconductorModule,
    CalificacionpasajeroModule,
    NotificacionModule,
    ConversacionModule,
    ParticipanteconversacionModule,
    MensajeModule,
    ReporteModule,
    PrediccionrutaModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
