import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseProvider } from './database.providers.js';
import { ConfigService } from '../config/config.service.js';
import { ConfigModule } from '../config/config.module.js';
import { User } from '../modules/users/entities/user.entity.js';
import { Categoria } from '../modules/categoria/entities/categoria.entity.js';
import { Producto } from '../modules/producto/entities/producto.entity.js';
import { Role } from '../modules/role/entities/role.entity.js';
import { Cliente } from '../modules/cliente/entities/cliente.entity.js';
import { Pedido } from '../modules/pedido/entities/pedido.entity.js';
import { PedidoProducto } from '../modules/pedido/entities/pedidoproducto.entity.js';
import { Persona } from '../modules/persona/entities/persona.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('HOST') || 'localhost',
        port: +config.get('PORT_DB'),
        username: config.get('USERNAME') || 'root',
        password: config.get('PASSWORD') || 'prueba',
        database: config.get('DATABASE'),
        entities: [User, Categoria, Persona, Producto, Role, Cliente, Pedido, PedidoProducto],
      }),
    }),
  ],
  providers: [...databaseProvider, ConfigService],
  exports: [...databaseProvider],
})
export class DatabaseModule {}