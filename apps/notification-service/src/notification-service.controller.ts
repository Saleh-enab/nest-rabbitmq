import { Controller } from '@nestjs/common';
import { NotificationServiceService } from './notification-service.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationServiceController {
  constructor(
    private readonly notificationServiceService: NotificationServiceService,
  ) {}

  @MessagePattern('send_notification')
  handleOrderCreated(@Payload() order: any) {
    console.log(
      '[notification-service]: Received a new order notification: ',
      order,
    );
  }

  @MessagePattern('payment_successful')
  handlePaymentSuccessful(@Payload() order: any) {
    console.log(
      '[notification-service]: Received a payment successful notification: ',
      order,
    );
  }
}
