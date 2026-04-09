import { Controller, Inject } from '@nestjs/common';
import { OrderServiceService } from './order-service.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class OrderServiceController {
  constructor(
    private readonly orderServiceService: OrderServiceService,
    @Inject('PAYMENT_CLIENT') private readonly paymentClient: ClientProxy,
    @Inject('NOTIFICATION_CLIENT')
    private readonly notificationClient: ClientProxy,
  ) {}

  @MessagePattern('order_created')
  handleOrderCreated(@Payload() order: any) {
    console.log('[order-service]: Received a new order: ', order);
    this.paymentClient.emit('process_payment', order);
    this.notificationClient.emit('send_notification', order);
  }
}
