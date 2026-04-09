import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ApiGatewayService } from './api-gateway.service';
import { ClientProxy } from '@nestjs/microservices';

const ORDER_SERVICE = 'ORDER_SERVICE';

@Controller('/api')
export class ApiGatewayController {
  constructor(
    private readonly apiGatewayService: ApiGatewayService,
    @Inject(ORDER_SERVICE) private readonly client: ClientProxy,
  ) {}

  @Post('order')
  createOrder(@Body() order: any) {
    this.client.emit('order_created', order);
    return { message: 'Order created successfully' };
  }
}
