import { ConfigService } from '../config/config.service.js';
import { DataSource } from 'typeorm';
import { User } from '../modules/users/entities/user.entity.js';
import { Categoria } from '../modules/categoria/entities/categoria.entity.js';
import { Producto } from '../modules/producto/entities/producto.entity.js';
import { Role } from '../modules/role/entities/role.entity.js';
import { Cliente } from '../modules/cliente/entities/cliente.entity.js';
import { Pedido } from '../modules/pedido/entities/pedido.entity.js';
import { PedidoProducto } from '../modules/pedido/entities/pedidoproducto.entity.js';
import { Persona } from '../modules/persona/entities/persona.entity.js';

export const databaseProvider = [
  {
    provide: 'DATABASE_CONNECTION_POSTGRES',
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: config.get('HOST') || 'localhost',
        port: +config.get('PORT_DB'),
        username: config.get('USERNAME') || 'root',
        password: config.get('PASSWORD') || 'prueba',
        database: config.get('DATABASE'),
        entities: [User, Categoria, Persona, Producto, Role, Cliente, Pedido, PedidoProducto],
      });

      return dataSource.initialize();
    },
  },
];