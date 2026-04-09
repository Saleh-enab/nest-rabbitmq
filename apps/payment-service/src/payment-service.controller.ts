import { Controller, Inject } from '@nestjs/common';
import { PaymentServiceService } from './payment-service.service';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class PaymentServiceController {
  constructor(
    private readonly paymentServiceService: PaymentServiceService,
    @Inject('NOTIFICATION_CLIENT')
    private readonly notificationClient: ClientProxy,
  ) {}

  @MessagePattern('process_payment')
  handleProcessPayment(@Payload() order: any) {
    console.log('[payment-service]: Processing payment for order: ', order);

    this.notificationClient.emit('payment_successful', order);
  }
}
