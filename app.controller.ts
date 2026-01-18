import { Controller,Post,Body } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import{TransferService} from 'src/transfer/transfer.service';

@Controller('Ewallet')//une route end-point
export class AppController {
  constructor(
    private readonly userService: UserService,
    private readonly transferService: TransferService
  ) {}
 

  
  @Post('signup')
  signup(@Body() user:any){
    return this.userService.register(user);
  }

  @Post('transfer')
  transfer(@Body() body) {
    return this.transferService.transfer(
        body.numCompte,
        body.id,
        body.amount,
        body.cardIdExp,
    );
  }



}


